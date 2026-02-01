const express = require('express');
const router = express.Router();
const { sendMessage, getMyMessages } = require('../controllers/message.controller');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', sendMessage);
router.get('/', getMyMessages);

module.exports = router;
