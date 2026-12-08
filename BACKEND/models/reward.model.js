const pool=require('../config/db');
const {slug,transaction,requireOwner,fail}=require('./helpers');
async function listRewardCatalog(){
 const [rows]=await pool.execute('SELECT id,title,kind FROM rewards ORDER BY id'); return rows;
}
async function listRewards(childId,parentId){
 await requireOwner(pool,childId,parentId);
 const [rows]=await pool.execute(`SELECT r.id,r.title,r.kind,cr.awarded_at AS awardedAt FROM child_rewards cr
 JOIN rewards r ON r.id=cr.reward_id JOIN children c ON c.id=cr.child_id WHERE c.id=? AND c.parent_id=? ORDER BY r.id`,[childId,parentId]);
 return rows;
}
// Une même récompense ne peut être attribuée qu'une fois au même enfant.
async function awardReward({childId,parentId,rewardId}){
 rewardId=slug(rewardId,'rewardId');
 return transaction(async conn=>{
  await requireOwner(conn,childId,parentId,true);
  const [[reward]]=await conn.execute('SELECT id FROM rewards WHERE id=?',[rewardId]);
  if(!reward) fail('NOT_FOUND','Récompense inconnue');
  const [[existing]]=await conn.execute('SELECT reward_id FROM child_rewards WHERE child_id=? AND reward_id=?',[childId,rewardId]);
  if(existing) return {awarded:false,rewardId};
  await conn.execute('INSERT INTO child_rewards(child_id,reward_id) VALUES (?,?)',[childId,rewardId]);
  return {awarded:true,rewardId};
 });
}
module.exports={listRewardCatalog,listRewards,awardReward};
