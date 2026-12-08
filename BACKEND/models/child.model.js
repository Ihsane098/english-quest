const pool = require('../config/db');
const { id, str, fail, transaction, requireOwner } = require('./helpers');
const fields = 'id,parent_id AS parentId,nickname,school_year AS schoolYear,avatar,helper_language AS helperLanguage,created_at AS createdAt';
function profile({ nickname, schoolYear, avatar='lumi', helperLanguage='fr' }) {
  nickname = str(nickname,'nickname',60); avatar = str(avatar,'avatar',80);
  if (![4,5,6].includes(schoolYear)) fail('VALIDATION','Année scolaire invalide');
  if (!['fr','ar','es','en'].includes(helperLanguage)) fail('VALIDATION','Langue invalide');
  return [nickname,schoolYear,avatar,helperLanguage];
}
async function findChildByIdAndParent(childId,parentId) {
  const [rows] = await pool.execute(`SELECT ${fields} FROM children WHERE id=? AND parent_id=?`,[id(childId,'childId'),id(parentId,'parentId')]);
  return rows[0] || null;
}
async function listChildrenByParent(parentId) {
  const [rows] = await pool.execute(`SELECT ${fields} FROM children WHERE parent_id=? ORDER BY id`,[id(parentId,'parentId')]);
  return rows;
}
// Création atomique du profil et de ses statistiques initiales.
async function createChild({ parentId, ...data }) {
  const values = profile(data); id(parentId,'parentId');
  return transaction(async conn => {
    const [r] = await conn.execute('INSERT INTO children(parent_id,nickname,school_year,avatar,helper_language) VALUES (?,?,?,?,?)',[parentId,...values]);
    await conn.execute('INSERT INTO child_stats(child_id) VALUES (?)',[r.insertId]);
    const [[row]] = await conn.execute(`SELECT ${fields} FROM children WHERE id=? AND parent_id=?`,[r.insertId,parentId]);
    return row;
  });
}
// Modification partielle : ne permet jamais de modifier parent_id.
async function updateChild({ childId,parentId,...patch }) {
  return transaction(async conn => {
    await requireOwner(conn,childId,parentId,true);
    const [[old]] = await conn.execute(`SELECT ${fields} FROM children WHERE id=? AND parent_id=?`,[childId,parentId]);
    const values = profile({...old,...patch});
    await conn.execute('UPDATE children SET nickname=?,school_year=?,avatar=?,helper_language=? WHERE id=? AND parent_id=?',[...values,childId,parentId]);
    const [[row]] = await conn.execute(`SELECT ${fields} FROM children WHERE id=? AND parent_id=?`,[childId,parentId]);
    return row;
  });
}
module.exports = { createChild,findChildByIdAndParent,listChildrenByParent,updateChild };
