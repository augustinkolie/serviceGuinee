const express = require('express');
const router = express.Router();
const { createService, getServices } = require('../controllers/service.controller');
const { protect, authorize } = require('../middleware/authMiddleware');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.get('/', getServices);
router.post('/', protect, authorize('PROVIDER', 'ADMIN'), upload.array('images', 5), createService);

module.exports = router;
