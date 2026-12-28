const db = require('../config/db');

const findAllBills = async () => {
  const { rows } = await db.query(
    `SELECT b.*, r.room_number, u.name AS tenant_name
     FROM bills b
     JOIN rooms r ON b.room_id = r.id
     JOIN users u ON b.tenant_id = u.id
     ORDER BY b.billing_month DESC, b.id DESC`
  );
  return rows;
};

const findBillsByTenant = async (tenantId) => {
  const { rows } = await db.query(
    `SELECT b.*, r.room_number
     FROM bills b
     JOIN rooms r ON b.room_id = r.id
     WHERE b.tenant_id = $1
     ORDER BY b.billing_month DESC`,
    [tenantId]
  );
  return rows;
};

const findBillById = async (id) => {
  const { rows } = await db.query('SELECT * FROM bills WHERE id = $1', [id]);
  return rows[0] || null;
};

const createBill = async ({ room_id, tenant_id, billing_month, amount, due_date }) => {
  const { rows } = await db.query(
    `INSERT INTO bills (room_id, tenant_id, billing_month, amount, due_date)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [room_id, tenant_id, billing_month, amount, due_date]
  );
  return rows[0];
};

const updateBillStatus = async (id, { status, payment_note, paid_at }) => {
  const { rows } = await db.query(
    `UPDATE bills
     SET status = $1,
         payment_note = COALESCE($2, payment_note),
         paid_at = COALESCE($3, paid_at)
     WHERE id = $4
     RETURNING *`,
    [status, payment_note || null, paid_at || null, id]
  );
  return rows[0] || null;
};

module.exports = { findAllBills, findBillsByTenant, findBillById, createBill, updateBillStatus };
