const pool = require('../config/db');
const { id, str, fail } = require('./helpers');
function normalizeEmail(email) {
  email = str(email, 'email', 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('VALIDATION','Email invalide');
  return email;
}
// Réservé à l'authentification : contient le hash, ne jamais renvoyer au navigateur.
async function findParentByEmail(email) {
  const [rows] = await pool.execute('SELECT id,name,email,password_hash AS passwordHash,created_at AS createdAt FROM parents WHERE email=?', [normalizeEmail(email)]);
  return rows[0] || null;
}
async function findParentById(parentId) {
  const [rows] = await pool.execute('SELECT id,name,email,created_at AS createdAt FROM parents WHERE id=?', [id(parentId,'parentId')]);
  return rows[0] || null;
}
// Doha fournit un hash déjà calculé. Le modèle n'accepte pas de champ password.
async function createParent({ name, email, passwordHash }) {
  name = str(name,'name',80);
  email = normalizeEmail(email); passwordHash = str(passwordHash,'passwordHash',255);
  try {
    const [r] = await pool.execute('INSERT INTO parents(name,email,password_hash) VALUES (?,?,?)',[name,email,passwordHash]);
    return findParentById(r.insertId);
  } catch (e) { if (e.code === 'ER_DUP_ENTRY') fail('DUPLICATE','Email déjà utilisé'); throw e; }
}
module.exports = { findParentByEmail, findParentById, createParent };
