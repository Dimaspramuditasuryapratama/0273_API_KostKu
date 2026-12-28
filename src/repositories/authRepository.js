const db = require('../config/db');

const findUserByEmail = async (email) => {
  const { rows } = await db.query(
    'SELECT id, name, email, password, phone, role, created_at FROM users WHERE email = $1',
    [email]
  );
  return rows[0] || null;
};

const createUser = async ({ name, email, password, phone }) => {
  const { rows } = await db.query(
    `INSERT INTO users (name, email, password, phone, role)
     VALUES ($1, $2, $3, $4, 'tenant')
     RETURNING id, name, email, phone, role, created_at`,
    [name, email, password, phone || null]
  );
  return rows[0];
};

const saveRefreshToken = async ({ userId, token, expiresAt }) => {
  await db.query(
    'INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)',
    [userId, token, expiresAt]
  );
};

const findRefreshToken = async (token) => {
  const { rows } = await db.query(
    'SELECT * FROM refresh_tokens WHERE token = $1 AND revoked = FALSE',
    [token]
  );
  return rows[0] || null;
};

const revokeRefreshToken = async (token) => {
  await db.query('UPDATE refresh_tokens SET revoked = TRUE WHERE token = $1', [token]);
};

module.exports = {
  findUserByEmail,
  createUser,
  saveRefreshToken,
  findRefreshToken,
  revokeRefreshToken,
};
