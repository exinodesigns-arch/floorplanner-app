async function generateClipWithProvider({ scenePrompt, durationSeconds, style, aspectRatio, referenceImageUrl }) {
  await new Promise((r) => setTimeout(r, 800));
  return `https://cdn.example.com/clips/${encodeURIComponent(scenePrompt.slice(0, 20))}-${durationSeconds}-${style}-${aspectRatio}.mp4`;
}

module.exports = { generateClipWithProvider };
