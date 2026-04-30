const { Queue } = require('bullmq');
const { connection } = require('../config/redis');

const videoQueue = new Queue('video-generation', { connection });
module.exports = { videoQueue };
