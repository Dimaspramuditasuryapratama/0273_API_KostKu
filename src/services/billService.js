const billRepository = require('../repositories/billRepository');

const getBills = (user) => {
  if (user.role === 'admin') return billRepository.findAllBills();
  return billRepository.findBillsByTenant(user.id);
};

const createBill = (data) => billRepository.createBill(data);

const confirmPayment = async (id, user, paymentNote) => {
  const bill = await billRepository.findBillById(id);
  if (!bill) {
    const err = new Error('Bill not found');
    err.statusCode = 404;
    throw err;
  }
  if (user.role !== 'admin' && bill.tenant_id !== user.id) {
    const err = new Error('Forbidden: cannot modify another tenant bill');
    err.statusCode = 403;
    throw err;
  }
  return billRepository.updateBillStatus(id, {
    status: 'pending_verification',
    payment_note: paymentNote,
  });
};

const verifyPayment = async (id) => {
  const bill = await billRepository.findBillById(id);
  if (!bill) {
    const err = new Error('Bill not found');
    err.statusCode = 404;
    throw err;
  }
  return billRepository.updateBillStatus(id, {
    status: 'paid',
    paid_at: new Date(),
  });
};

module.exports = { getBills, createBill, confirmPayment, verifyPayment };