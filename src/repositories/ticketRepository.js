const db = require('../config/db');

const findAllTickets = async () => {
  const { rows } = await db.query(
    `SELECT t.*, r.room_number, u.name AS tenant_name
     FROM tickets t
     JOIN rooms r ON t.room_id = r.id
     JOIN users u ON t.tenant_id = u.id
     ORDER BY t.created_at DESC`
  );
  return rows;
};

const findTicketsByTenant = async (tenantId) => {
  const { rows } = await db.query(
    `SELECT t.*, r.room_number
     FROM tickets t
     JOIN rooms r ON t.room_id = r.id
     WHERE t.tenant_id = $1
     ORDER BY t.created_at DESC`,
    [tenantId]
  );
  return rows;
};

const createTicket = async ({ room_id, tenant_id, title, description, priority }) => {
  const { rows } = await db.query(
    `INSERT INTO tickets (room_id, tenant_id, title, description, priority)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [room_id, tenant_id, title, description, priority || 'medium']
  );
  return rows[0];
};

const updateTicketStatus = async (id, { status, admin_response }) => {
  const { rows } = await db.query(
    `UPDATE tickets
     SET status = COALESCE($1, status),
         admin_response = COALESCE($2, admin_response),
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $3
     RETURNING *`,
    [status || null, admin_response || null, id]
  );
  return rows[0] || null;
};

module.exports = { findAllTickets, findTicketsByTenant, createTicket, updateTicketStatus };