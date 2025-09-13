const express = require('express');
const router = express.Router();
const virementController = require('../controllers/virementController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, virementController.getAll);
router.post('/', authMiddleware, virementController.create);
router.put('/:id', authMiddleware, virementController.update);
router.delete('/:id', authMiddleware, virementController.delete);

module.exports = router;
