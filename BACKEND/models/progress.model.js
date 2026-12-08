const pool = require('../config/db');
const { id, str, slug, uint, fail, transaction, requireOwner } = require('./helpers');
const statsFields = 's.child_id AS childId,s.english_level AS englishLevel,s.lumi_level AS lumiLevel,s.stars,s.xp,s.gems,s.streak,s.version';
async function getProgress(childId,parentId) {
  await requireOwner(pool,childId,parentId);
  const [rows] = await pool.execute(`SELECT p.activity_id AS activityId,p.score,p.status,p.updated_at AS updatedAt
    FROM progress p JOIN children c ON c.id=p.child_id WHERE c.id=? AND c.parent_id=? ORDER BY p.activity_id`,[childId,parentId]);
  return rows;
}
async function listAttempts(childId,parentId) {
  await requireOwner(pool,childId,parentId);
  const [rows] = await pool.execute(`SELECT a.activity_id AS activityId,a.attempt_key AS attemptKey,a.score,a.status,a.created_at AS createdAt
    FROM attempts a JOIN children c ON c.id=a.child_id WHERE c.id=? AND c.parent_id=? ORDER BY a.id`,[childId,parentId]);
  return rows;
}
async function listActivities() {
  const [rows] = await pool.execute(`SELECT a.id,a.world_id AS worldId,a.title,a.kind,a.question_count AS questionCount
    FROM activities a LEFT JOIN worlds w ON w.id=a.world_id WHERE a.active=TRUE AND (w.id IS NULL OR w.active=TRUE) ORDER BY a.id`);
  return rows;
}
async function getStats(childId,parentId) {
  await requireOwner(pool,childId,parentId);
  const [[row]] = await pool.execute(`SELECT ${statsFields} FROM child_stats s JOIN children c ON c.id=s.child_id WHERE c.id=? AND c.parent_id=?`,[childId,parentId]);
  return row || null;
}
// Contrôle de version : évite qu'une sauvegarde ancienne écrase des XP récents.
async function writeStats(conn,childId,stats) {
  const { englishLevel=null,lumiLevel,stars,xp,gems,streak,expectedVersion } = stats;
  const values = [englishLevel===null ? null : str(englishLevel,'englishLevel',40),uint(lumiLevel,'lumiLevel',1),uint(stars,'stars'),uint(xp,'xp'),uint(gems,'gems'),uint(streak,'streak')];
  const [r] = await conn.execute(`UPDATE child_stats SET english_level=?,lumi_level=?,stars=?,xp=?,gems=?,streak=?,version=version+1
    WHERE child_id=? AND version=?`,[...values,childId,uint(expectedVersion,'expectedVersion')]);
  if (r.affectedRows!==1) fail('CONFLICT','Statistiques modifiées : relire et recalculer');
}
async function saveStats({childId,parentId,...stats}) {
  return transaction(async conn => {
    await requireOwner(conn,childId,parentId,true);
    await writeStats(conn,childId,stats);
    const [[row]] = await conn.execute(`SELECT ${statsFields} FROM child_stats s WHERE s.child_id=?`,[childId]);
    return row;
  });
}
// Mise à jour ciblée après le test de niveau (Grok AI, résultat validé par Doha).
// Incrémente la version pour empêcher un ancien saveStats d'écraser le nouveau niveau.
async function updateEnglishLevel({childId,parentId,englishLevel}) {
  englishLevel = str(englishLevel,'englishLevel',40);
  return transaction(async conn => {
    await requireOwner(conn,childId,parentId,true);
    const [r] = await conn.execute('UPDATE child_stats SET english_level=?,version=version+1 WHERE child_id=?',[englishLevel,childId]);
    if (r.affectedRows!==1) fail('NOT_FOUND','Statistiques enfant introuvables');
    const [[row]] = await conn.execute(`SELECT ${statsFields} FROM child_stats s WHERE s.child_id=?`,[childId]);
    return row;
  });
}
// Sauvegarde atomique : tentative + progression + statistiques/récompenses facultatives.
// Le service décide du score, du statut et des règles de déblocage. Aucun calcul ici.
async function saveProgress({childId,parentId,activityId,attemptKey,score,status,stats,rewardIds=[]}) {
  activityId=slug(activityId,'activityId'); attemptKey=slug(attemptKey,'attemptKey');
  if (typeof score!=='number' || !Number.isFinite(score) || score<0 || score>100) fail('VALIDATION','Score attendu entre 0 et 100');
  score=Math.round(score*100)/100;
  if (!['not_started','in_progress','completed'].includes(status)) fail('VALIDATION','Statut invalide');
  if (!Array.isArray(rewardIds) || rewardIds.length>100) fail('VALIDATION','rewardIds invalide');
  rewardIds=[...new Set(rewardIds.map(r=>slug(r,'rewardId')))];
  return transaction(async conn => {
    await requireOwner(conn,childId,parentId,true);
    const [[previous]] = await conn.execute('SELECT activity_id AS activityId,score,status FROM attempts WHERE child_id=? AND attempt_key=?',[childId,attemptKey]);
    if (previous) {
      if (previous.activityId!==activityId || previous.score!==score || previous.status!==status) fail('CONFLICT','Clé de tentative déjà utilisée');
      return {duplicate:true,attemptKey}; // ne jamais réattribuer XP ou récompenses
    }
    const [[activity]] = await conn.execute(`SELECT a.id FROM activities a LEFT JOIN worlds w ON w.id=a.world_id
      WHERE a.id=? AND a.active=TRUE AND (w.id IS NULL OR w.active=TRUE)`,[activityId]);
    if (!activity) fail('NOT_FOUND','Activité inconnue ou inactive');
    await conn.execute('INSERT INTO attempts(child_id,activity_id,attempt_key,score,status) VALUES (?,?,?,?,?)',[childId,activityId,attemptKey,score,status]);
    await conn.execute(`INSERT INTO progress(child_id,activity_id,score,status) VALUES (?,?,?,?)
      ON DUPLICATE KEY UPDATE score=?,status=?`,[childId,activityId,score,status,score,status]);
    if (stats!==undefined) await writeStats(conn,childId,stats);
    for (const rewardId of rewardIds) {
      await conn.execute('INSERT INTO child_rewards(child_id,reward_id) VALUES (?,?) ON DUPLICATE KEY UPDATE reward_id=child_rewards.reward_id',[childId,rewardId]);
    }
    return {duplicate:false,attemptKey,activityId,score,status};
  });
}
function validDate(value) {
  if (typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<'1000-01-01'||value>'9999-12-31') fail('VALIDATION','Date YYYY-MM-DD requise');
  const d=new Date(value+'T00:00:00Z');
  if (!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==value) fail('VALIDATION','Date invalide');
  return value;
}
// Doha choisit la date locale serveur et calcule ensuite le streak.
async function markPresence({childId,parentId,date}) {
  date=validDate(date);
  return transaction(async conn=>{
    await requireOwner(conn,childId,parentId,true);
    await conn.execute('INSERT INTO daily_presence(child_id,activity_date) VALUES (?,?) ON DUPLICATE KEY UPDATE activity_date=daily_presence.activity_date',[childId,date]);
    return {date};
  });
}
async function listPresence(childId,parentId) {
  await requireOwner(pool,childId,parentId);
  const [rows]=await pool.execute('SELECT d.activity_date AS date FROM daily_presence d JOIN children c ON c.id=d.child_id WHERE c.id=? AND c.parent_id=? ORDER BY d.activity_date DESC',[childId,parentId]);
  return rows.map(r=>r.date);
}
module.exports={getProgress,listAttempts,listActivities,getStats,saveStats,updateEnglishLevel,saveProgress,markPresence,listPresence};
