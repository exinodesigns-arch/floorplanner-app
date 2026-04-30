const mongoose = require('mongoose');

const sceneSchema = new mongoose.Schema({
  prompt: String,
  clipUrl: String,
  durationSeconds: Number,
  status: { type: String, default: 'pending' }
});

const videoJobSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    prompt: { type: String, required: true },
    imageUrl: String,
    durationSeconds: { type: Number, max: 90, required: true },
    aspectRatio: { type: String, enum: ['9:16', '16:9', '1:1'], required: true },
    style: { type: String, enum: ['cinematic', 'ad', 'vlog', 'realistic'], required: true },
    scenes: [sceneSchema],
    finalVideoUrl: String,
    status: { type: String, enum: ['queued', 'processing', 'completed', 'failed'], default: 'queued' },
    progress: { type: Number, default: 0 },
    error: String,
    sourceRecordingUrl: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('VideoJob', videoJobSchema);
