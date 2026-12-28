const db = require('../config/db');

const findAllRooms = async () => {
  const { rows } = await db.query(
    `SELECT r.*, u.name AS tenant_name, u.email AS tenant_email
     FROM rooms r
     LEFT JOIN users u ON r.tenant_id = u.id
     ORDER BY r.floor ASC, r.room_number ASC`
  );
  return rows;
};

const findRoomById = async (id) => {
  const { rows } = await db.query(
    `SELECT r.*, u.name AS tenant_name, u.email AS tenant_email
     FROM rooms r
     LEFT JOIN users u ON r.tenant_id = u.id
     WHERE r.id = $1`,
    [id]
  );
  return rows[0] || null;
};

const createRoom = async ({ room_number, floor, monthly_price, facilities, status }) => {
  const { rows } = await db.query(
    `INSERT INTO rooms (room_number, floor, monthly_price, facilities, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [room_number, floor || 1, monthly_price, facilities || null, status || 'available']
  );
  return rows[0];
};

const updateRoom = async (id, { room_number, floor, monthly_price, facilities, status, tenant_id }) => {
  const { rows } = await db.query(
    `UPDATE rooms
     SET room_number = COALESCE($1, room_number),
         floor = COALESCE($2, floor),
         monthly_price = COALESCE($3, monthly_price),
         facilities = COALESCE($4, facilities),
         status = COALESCE($5, status),
         tenant_id = $6
     WHERE id = $7
     RETURNING *`,
    [room_number, floor, monthly_price, facilities, status, tenant_id, id]
  );
  return rows[0] || null;
};

const deleteRoom = async (id) => {
  const { rowCount } = await db.query('DELETE FROM rooms WHERE id = $1', [id]);
  return rowCount > 0;
};

module.exports = { findAllRooms, findRoomById, createRoom, updateRoom, deleteRoom };
