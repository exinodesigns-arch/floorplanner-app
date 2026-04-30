const express = require('express');
const multer = require('multer');
const { auth } = require('../middleware/auth');

const router = express.Router();
const upload = multer({ dest: 'tmp/' });

router.post('/upload', auth, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'File is required' });
  res.status(201).json({ fileUrl: `https://cdn.example.com/uploads/${req.file.filename}` });
});

module.exports = router;
