const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { port } = require('./config/env');
const { connectDb } = require('./config/db');
const videoRoutes = require('./routes/videoRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
require('./workers/videoWorker');

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 120 }));

app.get('/health', (_, res) => res.json({ ok: true }));
app.use('/', videoRoutes);
app.use('/', uploadRoutes);

connectDb().then(() => app.listen(port, () => console.log(`Backend on ${port}`)));
