const ticketRepository = require('../repositories/ticketRepository');

const getTickets = (user) => {
  if (user.role === 'admin') return ticketRepository.findAllTickets();
  return ticketRepository.findTicketsByTenant(user.id);
};

const createTicket = (user, data) => {
  return ticketRepository.createTicket({ ...data, tenant_id: user.id });
};

const updateTicket = async (id, data) => {
  const ticket = await ticketRepository.updateTicketStatus(id, data);
  if (!ticket) {
    const err = new Error('Ticket not found');
    err.statusCode = 404;
    throw err;
  }
  return ticket;
};

module.exports = { getTickets, createTicket, updateTicket };