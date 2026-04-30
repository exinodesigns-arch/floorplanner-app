export default function ProgressPanel({ job }) {
  if (!job) return null;
  return <section><h3>Generation Status</h3><progress value={job.progress || 5} max='100' /><p>{job.status || 'queued'}</p><video controls width='420' src={job.finalVideoUrl} /></section>;
}
