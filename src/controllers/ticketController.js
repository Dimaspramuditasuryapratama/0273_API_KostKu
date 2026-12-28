const ticketService = require('../services/ticketService');

const getAll = async (req, res, next) => {
  try {
    const tickets = await ticketService.getTickets(req.user);
    res.status(200).json({ success: true, data: tickets });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const ticket = await ticketService.createTicket(req.user, req.body);
    res.status(201).json({ success: true, message: 'Ticket submitted', data: ticket });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const ticket = await ticketService.updateTicket(req.params.id, req.body);
    res.status(200).json({ success: true, message: 'Ticket updated', data: ticket });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, create, update };
