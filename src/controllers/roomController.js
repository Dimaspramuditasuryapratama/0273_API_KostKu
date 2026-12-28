const roomService = require('../services/roomService');

const getAll = async (req, res, next) => {
  try {
    const rooms = await roomService.getAllRooms();
    res.status(200).json({ success: true, data: rooms });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const room = await roomService.getRoomById(req.params.id);
    res.status(200).json({ success: true, data: room });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const room = await roomService.createRoom(req.body);
    res.status(201).json({ success: true, message: 'Room created', data: room });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const room = await roomService.updateRoom(req.params.id, req.body);
    res.status(200).json({ success: true, message: 'Room updated', data: room });
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await roomService.deleteRoom(req.params.id);
    res.status(200).json({ success: true, message: 'Room deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };