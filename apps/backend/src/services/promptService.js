function splitPromptIntoScenes(prompt, totalDuration) {
  const sceneCount = Math.min(6, Math.max(2, Math.ceil(totalDuration / 15)));
  const sceneDuration = Math.floor(totalDuration / sceneCount);
  return Array.from({ length: sceneCount }).map((_, idx) => ({
    prompt: `Scene ${idx + 1}: ${prompt} (focus on visual progression part ${idx + 1})`,
    durationSeconds: sceneDuration
  }));
}

module.exports = { splitPromptIntoScenes };
