import { useRef, useState } from 'react';

export default function Recorder() {
  const mediaRecorder = useRef(null);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);

  async function start() {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    mediaRecorder.current = new MediaRecorder(stream);
    mediaRecorder.current.start();
    setRecording(true);
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    setTimeout(() => {
      mediaRecorder.current?.stop();
      clearInterval(interval);
      setRecording(false);
    }, 90000);
  }

  return <div><button onClick={start} disabled={recording}>{recording ? `Recording... ${seconds}s` : 'Record (max 90s)'}</button></div>;
}
