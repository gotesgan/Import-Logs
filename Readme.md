# Never wrote an md file before so forgive me for any mistakes

According to the requirements, there were three things that needed to be done:

- Fetch jobs
- Push jobs into a queue
- Push that data into the database

---

## Folder Structure

```
src/
├── client
│   ├── public
│   └── src
│       ├── assets
│       ├── components
│       ├── App.jsx
│       └── main.jsx
│
├── config
│   ├── database.js
│   ├── feeds.js
│   └── redis.js
│
├── models
│   ├── Job.js
│   └── status.js
│
├── server
│   ├── controller
│   ├── routes
│   └── index.js
│
├── services
│   ├── cronService.js
│   ├── jobFetcher.js
│   └── queueService.js
│
├── workers
│   └── jobWorker.js
│
├── .env
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Configuration

We start by configuring environment variables:

- `MONGODB_URL`
- `PORT`
- `REDIS_URL`
- `ATTEMPTS`
- `CONCURRENCY`
- `DELAY`

This was a requirement and was pretty straightforward, so I installed the required dependencies such as Express, Tailwind, Vite, Cron, and BullMQ.

---

## Job Fetching and Processing

The first thing we did was fetch the feed using Axios. The data was in XML format, so we used **fast-xml-parser** to convert it into JSON.

One issue I faced was that if there were multiple items, the data came as an array, but if there was only one item, it came as an object. To handle this, I normalized the data using:

```
const jobs = Array.isArray(items) ? items : items ? [items] : [];
```

Once we were sure about the number of jobs, we created the first import log entry using:

```
const importLog = await ImportLog.create({
  url: feedUrl,
  totalJob: jobs.length,
});
```

After that, the jobs were pushed into the queue one by one.

Once inside the queue, worker instances were started and processed the jobs as per the requirements. BullMQ has a built-in retry mechanism which keeps the dead-letter queue in check, so we did not have to manage retries manually.

We configured the delay and retry attempts and also defined how much parallel processing should be done using `CONCURRENCY`.

Once this was completed, I created a simple Express MVC system to fetch the data and used basic Tailwind to display it in a table.

---

## How to Run

- From the project root, run:

```
npm run dev
```

- In the client folder, make sure to install dependencies and run the frontend.

**Note:** Do not forget to add the `.env` file before running the project.
