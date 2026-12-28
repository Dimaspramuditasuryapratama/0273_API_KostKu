const roomRepository = require('../repositories/roomRepository');

const getAllRooms = () => roomRepository.findAllRooms();

const getRoomById = async (id) => {
  const room = await roomRepository.findRoomById(id);
  if (!room) {
    const err = new Error('Room not found');
    err.statusCode = 404;
    throw err;
  }
  return room;
};

const createRoom = (data) => roomRepository.createRoom(data);

const updateRoom = async (id, data) => {
  const existing = await roomRepository.findRoomById(id);
  if (!existing) {
    const err = new Error('Room not found');
    err.statusCode = 404;
    throw err;
  }
  const tenantId = data.tenant_id !== undefined ? data.tenant_id : existing.tenant_id;
  return roomRepository.updateRoom(id, { ...data, tenant_id: tenantId });
};

const deleteRoom = async (id) => {
  const deleted = await roomRepository.deleteRoom(id);
  if (!deleted) {
    const err = new Error('Room not found');
    err.statusCode = 404;
    throw err;
  }
};

module.exports = { getAllRooms, getRoomById, createRoom, updateRoom, deleteRoom };