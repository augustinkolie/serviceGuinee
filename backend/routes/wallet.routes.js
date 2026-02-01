const express = require('express');
const router = express.Router();
const { getWallet, deposit } = require('../controllers/wallet.controller');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getWallet);
router.post('/deposit', deposit);

module.exports = router;
