const pool = require('../config/db');
// Validation commune : les erreurs métier HTTP seront traduites par Doha.
function fail(code, message) { throw Object.assign(new Error(message), { code }); }
function id(value, name) {
  if (!Number.isInteger(value) || value < 1 || value > 4294967295) fail('VALIDATION', name + ' invalide');
  return value;
}
function str(value, name, max) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) fail('VALIDATION', name + ' invalide');
  return value.trim();
}
function slug(value, name) {
  value = str(value, name, 64);
  if (!/^[a-zA-Z0-9_-]+$/.test(value)) fail('VALIDATION', name + ' invalide');
  return value;
}
function uint(value, name, min = 0) {
  if (!Number.isInteger(value) || value < min || value > 4294967295) fail('VALIDATION', name + ' invalide');
  return value;
}
async function transaction(work) {
  const conn = await pool.getConnection();
  try { await conn.beginTransaction(); const result = await work(conn); await conn.commit(); return result; }
  catch (e) { try { await conn.rollback(); } catch (_) { /* conserver l'erreur initiale */ } throw e; }
  finally { conn.release(); }
}
// parentId doit provenir de l'identité authentifiée, jamais du corps de la requête.
async function requireOwner(conn, childId, parentId, lock = false) {
  id(childId, 'childId'); id(parentId, 'parentId');
  const sql = lock ? 'SELECT id FROM children WHERE id=? AND parent_id=? FOR UPDATE' : 'SELECT id FROM children WHERE id=? AND parent_id=?';
  const [rows] = await conn.execute(sql, [childId, parentId]);
  if (!rows.length) fail('NOT_FOUND', 'Profil enfant introuvable');
}
module.exports = { fail, id, str, slug, uint, transaction, requireOwner };
