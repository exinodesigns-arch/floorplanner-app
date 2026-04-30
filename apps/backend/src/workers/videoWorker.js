const { Worker } = require('bullmq');
const { connection } = require('../config/redis');
const VideoJob = require('../models/VideoJob');
const { generateClipWithProvider } = require('../services/videoProviderService');

const worker = new Worker(
  'video-generation',
  async (job) => {
    const videoJob = await VideoJob.findById(job.data.jobId);
    if (!videoJob) return;

    videoJob.status = 'processing';
    await videoJob.save();

    for (let i = 0; i < videoJob.scenes.length; i++) {
      const scene = videoJob.scenes[i];
      scene.clipUrl = await generateClipWithProvider({
        scenePrompt: scene.prompt,
        durationSeconds: scene.durationSeconds,
        style: videoJob.style,
        aspectRatio: videoJob.aspectRatio,
        referenceImageUrl: videoJob.imageUrl
      });
      scene.status = 'completed';
      videoJob.progress = Math.round(((i + 1) / (videoJob.scenes.length + 1)) * 100);
      await videoJob.save();
    }

    videoJob.finalVideoUrl = `https://cdn.example.com/final/${videoJob._id}.mp4`;
    videoJob.progress = 100;
    videoJob.status = 'completed';
    await videoJob.save();
  },
  { connection, attempts: 3, backoff: { type: 'exponential', delay: 3000 } }
);

worker.on('failed', async (job, err) => {
  await VideoJob.findByIdAndUpdate(job.data.jobId, { status: 'failed', error: err.message });
});

module.exports = { worker };
