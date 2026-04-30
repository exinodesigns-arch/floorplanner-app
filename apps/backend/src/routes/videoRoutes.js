const express = require('express');
const { auth } = require('../middleware/auth');
const { generateVideo, videoStatus, deductCredits, userCredits } = require('../controllers/videoController');

const router = express.Router();
router.post('/generate-video', auth, generateVideo);
router.get('/video-status/:id', auth, videoStatus);
router.post('/deduct-credits', auth, deductCredits);
router.get('/user-credits', auth, userCredits);

module.exports = router;
