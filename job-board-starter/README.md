# Job board starter

A small job board for an insiderOne work sample. It is made up: the jobs and
companies are not real.

## What I built

The job board now has saved jobs end to end:

- `server.js`: the web server. `GET /api/jobs?q=` lists jobs, `GET /api/saved`
  lists saved jobs, `POST /api/saved` saves a job (unknown job id gets a 404),
  `DELETE /api/saved/:jobId` removes a saved job. `GET /` serves the page.
- `lib/jobs.js`: reading and searching the jobs. Pure functions.
- `lib/saved.js`: saved job ids. Pure add/remove functions, plus file
  load/save.
- `jobs.json`: the jobs.
- `public/`: the page and its script.
- `test/`: tests, using Node's built-in test runner.

## Run it

You need Node 20 or newer. There are no packages to install.

```
npm start      # then open http://localhost:3000
npm test       # runs the tests in test/
```

## How to test

- `npm test` runs the built-in Node test runner (jobs and saved tests).
- Manually: start the server, open the page, click **Save** on a job, check it
  appears under "Saved jobs", click **Remove**, and refresh the page.

## One decision

Saved jobs are stored as a list of job ids in `saved.json`, not as full job
objects. Keeps the save logic simple and lets job data change freely.

## What next

Possible follow-ups: per-user saved lists, or storing full job objects so
saved jobs survive edits to `jobs.json`.
