# FlowForge AI Video Workflow Architecture

## Architecture Diagram

```mermaid
flowchart LR
  U[User / Browser] --> FE[Next.js Frontend]
  FE -->|JWT API calls| BE[Express API]
  FE -->|media upload| UP[/POST /upload/]
  BE --> DB[(MongoDB\nUsers, VideoJobs, CreditTransactions)]
  BE --> RQ[Redis + BullMQ Queue]
  RQ --> WK[Video Worker]
  WK --> VP[AI Providers\nVeo/Runway/Pika]
  WK --> S3[(AWS S3 Storage)]
  WK --> FF[FFmpeg Pipeline\nConcat + transitions + captions + music]
  FF --> S3
  FE -->|poll GET /video-status/:id| BE
  FE <-->|final video URL| S3
```

## Folder Structure

```text
apps/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      queues/
      routes/
      services/
      workers/
      server.js
  frontend/
    components/
    pages/
docs/
  system-design.md
```

## Database Schema (MongoDB)

- **User**: email, passwordHash, flowCredits
- **VideoJob**: userId, prompt, imageUrl, durationSeconds, aspectRatio, style, scenes[], finalVideoUrl, status, progress, sourceRecordingUrl
- **CreditTransaction**: userId, jobId, type, amount, reason, balanceAfter

## API Contracts

- `POST /generate-video` enqueue generation job and deduct credits.
- `GET /video-status/:id` retrieve progress, scene state, final video URL.
- `POST /deduct-credits` manual billing/debit endpoint.
- `POST /upload` upload image/recording file.
- `GET /user-credits` get credit balance and usage history.

## FFmpeg Commands

1. Merge clips and add fade transitions/music:

```bash
ffmpeg -y -f concat -safe 0 -i clips.txt -vf "fade=t=in:st=0:d=1,fade=t=out:st=9:d=1" -af "afade=t=in:ss=0:d=2" -c:v libx264 -c:a aac final.mp4
```

2. Burn captions:

```bash
ffmpeg -y -i final.mp4 -vf subtitles=captions.srt final-captioned.mp4
```

## Production Readiness Notes

- JWT auth middleware protects all workflow endpoints.
- Rate limiting set to 120 requests/15 minutes per IP.
- BullMQ retries failed generation jobs with exponential backoff.
- Credits billed as `durationSeconds * creditsPerSecond` (default `2`).
- Scene splitter creates 5-6 scenes for 90-second videos.
