const IORedis = require('ioredis');
const { redisUrl } = require('./env');

const connection = new IORedis(redisUrl, { maxRetriesPerRequest: null });
module.exports = { connection };
