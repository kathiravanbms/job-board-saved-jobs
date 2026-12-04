# Job Board — Saved Jobs

A small job board built with Node.js (no packages to install). Students can save jobs they like and come back to them later.

## Features
- Job list with search by title, company, or location
- **Save** button on each job
- **Saved jobs** list on the same page
- **Remove** button to unsave a job
- Saved jobs stay after page reload (stored in `saved.json`)
- Saving the same job twice keeps only one copy
- Unknown job id returns a clear 404 error

## API
- `GET /api/jobs?q=` — list / search jobs
- `POST /api/saved` with `{ "jobId": "..." }` — save a job
- `GET /api/saved` — list saved jobs
- `DELETE /api/saved/:jobId` — remove a saved job

## Run it
Node 20 or newer. No packages to install.
