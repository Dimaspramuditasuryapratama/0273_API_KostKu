const billService = require('../services/billService');

const getAll = async (req, res, next) => {
  try {
    const bills = await billService.getBills(req.user);
    res.status(200).json({ success: true, data: bills });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const bill = await billService.createBill(req.body);
    res.status(201).json({ success: true, message: 'Bill created', data: bill });
  } catch (err) {
    next(err);
  }
};

const confirmPayment = async (req, res, next) => {
  try {
    const bill = await billService.confirmPayment(req.params.id, req.user, req.body.payment_note);
    res.status(200).json({ success: true, message: 'Payment submitted for verification', data: bill });
  } catch (err) {
    next(err);
  }
};

const verifyPayment = async (req, res, next) => {
  try {
    const bill = await billService.verifyPayment(req.params.id);
    res.status(200).json({ success: true, message: 'Payment verified and marked as paid', data: bill });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, create, confirmPayment, verifyPayment };
