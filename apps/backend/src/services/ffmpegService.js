const path = require('path');

function buildConcatCommand(clipsFile, outputFile) {
  return `ffmpeg -y -f concat -safe 0 -i ${clipsFile} -vf \"fade=t=in:st=0:d=1,fade=t=out:st=9:d=1\" -af \"afade=t=in:ss=0:d=2\" -c:v libx264 -c:a aac ${outputFile}`;
}

function addCaptionsCommand(inputFile, captionsFile, outputFile) {
  return `ffmpeg -y -i ${inputFile} -vf subtitles=${captionsFile} ${outputFile}`;
}

function buildStorageKey(jobId) {
  return path.join('videos', `${jobId}.mp4`);
}

module.exports = { buildConcatCommand, addCaptionsCommand, buildStorageKey };
