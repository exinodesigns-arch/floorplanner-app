require('dotenv').config();

module.exports = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/flowforge',
  jwtSecret: process.env.JWT_SECRET || 'super-secret',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  s3Bucket: process.env.S3_BUCKET || 'flowforge-videos',
  awsRegion: process.env.AWS_REGION || 'us-east-1',
  creditsPerSecond: Number(process.env.CREDITS_PER_SECOND || 2)
};
