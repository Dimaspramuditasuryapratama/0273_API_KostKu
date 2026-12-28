const express = require('express');
const roomController = require('../controllers/roomController');
const { authenticateToken, authorizeRoles } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { roomSchema } = require('../validators/schemas');

const router = express.Router();

router.get('/', authenticateToken, roomController.getAll);
router.get('/:id', authenticateToken, roomController.getById);
router.post('/', authenticateToken, authorizeRoles('admin'), validate(roomSchema), roomController.create);
router.put('/:id', authenticateToken, authorizeRoles('admin'), roomController.update);
router.delete('/:id', authenticateToken, authorizeRoles('admin'), roomController.remove);

module.exports = router;