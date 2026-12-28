const express = require('express');
const ticketController = require('../controllers/ticketController');
const { authenticateToken, authorizeRoles } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { ticketSchema } = require('../validators/schemas');

const router = express.Router();

router.get('/', authenticateToken, ticketController.getAll);
router.post('/', authenticateToken, validate(ticketSchema), ticketController.create);
router.patch('/:id', authenticateToken, authorizeRoles('admin'), ticketController.update);

module.exports = router;