const express = require('express');
const router = express.Router();
const controller = require('../controllers/expenseController');


router.get('/', controller.getAll);
router.post('/', controller.create);
router.delete('/:id', controller.delete);
router.get('/summary', controller.summary);


module.exports = router;