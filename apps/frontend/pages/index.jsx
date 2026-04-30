import { useState } from 'react';
import PromptForm from '../components/PromptForm';
import CreditBalance from '../components/CreditBalance';
import ProgressPanel from '../components/ProgressPanel';
import Recorder from '../components/Recorder';

export default function Home() {
  const [job, setJob] = useState(null);
  return (
    <main style={{ padding: 24, fontFamily: 'Inter, sans-serif' }}>
      <h1>FlowForge AI Video Studio</h1>
      <CreditBalance />
      <Recorder />
      <PromptForm onStarted={setJob} />
      <ProgressPanel job={job} />
    </main>
  );
}
