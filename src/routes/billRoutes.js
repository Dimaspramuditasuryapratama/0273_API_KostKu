const express = require('express');
const billController = require('../controllers/billController');
const { authenticateToken, authorizeRoles } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { billSchema } = require('../validators/schemas');

const router = express.Router();

router.get('/', authenticateToken, billController.getAll);
router.post('/', authenticateToken, authorizeRoles('admin'), validate(billSchema), billController.create);
router.patch('/:id/pay', authenticateToken, billController.confirmPayment);
router.patch('/:id/verify', authenticateToken, authorizeRoles('admin'), billController.verifyPayment);

module.exports = router;