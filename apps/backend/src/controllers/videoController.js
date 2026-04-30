const Joi = require('joi');
const VideoJob = require('../models/VideoJob');
const User = require('../models/User');
const CreditTransaction = require('../models/CreditTransaction');
const { splitPromptIntoScenes } = require('../services/promptService');
const { videoQueue } = require('../queues/videoQueue');
const { creditsPerSecond } = require('../config/env');

const generateSchema = Joi.object({
  prompt: Joi.string().min(8).required(),
  imageUrl: Joi.string().uri().allow('', null),
  durationSeconds: Joi.number().integer().min(1).max(90).required(),
  aspectRatio: Joi.string().valid('9:16', '16:9', '1:1').required(),
  style: Joi.string().valid('cinematic', 'ad', 'vlog', 'realistic').required(),
  sourceRecordingUrl: Joi.string().uri().allow('', null)
});

async function generateVideo(req, res) {
  const { error, value } = generateSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const user = await User.findById(req.user.id);
  const requiredCredits = value.durationSeconds * creditsPerSecond;
  if (!user || user.flowCredits < requiredCredits) {
    return res.status(402).json({ error: 'Insufficient Flow Credits' });
  }

  const scenes = splitPromptIntoScenes(value.prompt, value.durationSeconds);
  user.flowCredits -= requiredCredits;
  await user.save();

  const videoJob = await VideoJob.create({ userId: user._id, ...value, scenes });
  await CreditTransaction.create({ userId: user._id, jobId: videoJob._id, type: 'debit', amount: requiredCredits, reason: 'Video generation', balanceAfter: user.flowCredits });

  await videoQueue.add('generate-video', { jobId: videoJob._id }, { attempts: 3 });
  return res.status(202).json({ jobId: videoJob._id, status: videoJob.status });
}

async function videoStatus(req, res) {
  const job = await VideoJob.findById(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  return res.json(job);
}

async function deductCredits(req, res) {
  const { amount, reason } = req.body;
  const user = await User.findById(req.user.id);
  if (!user || user.flowCredits < amount) return res.status(400).json({ error: 'Insufficient credits' });
  user.flowCredits -= amount;
  await user.save();
  await CreditTransaction.create({ userId: user._id, type: 'debit', amount, reason, balanceAfter: user.flowCredits });
  res.json({ flowCredits: user.flowCredits });
}

async function userCredits(req, res) {
  const user = await User.findById(req.user.id);
  const history = await CreditTransaction.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(20);
  res.json({ flowCredits: user?.flowCredits ?? 0, history });
}

module.exports = { generateVideo, videoStatus, deductCredits, userCredits };
