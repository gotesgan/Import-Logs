# Job Scraper Application

A Node.js application that scrapes job listings from RSS feeds, queues them using BullMQ, and stores them in MongoDB.

## Project Structure

```
/Users/shantanugote/Developer/job/assiment/
├── src/
│   ├── config/
│   │   ├── database.js      # MongoDB configuration
│   │   ├── redis.js         # Redis/BullMQ configuration
│   │   └── feeds.js         # Job feed URLs
│   ├── models/
│   │   └── Job.js           # Mongoose Job model
│   ├── services/
│   │   ├── jobFetcher.js    # Job fetching logic
│   │   └── queueService.js  # Queue management
│   └── workers/
│       └── jobWorker.js     # BullMQ worker
├── index.js                 # Application entry point
├── package.json
└── README.md
```

## Features

- 📡 Fetches job listings from multiple RSS feeds
- 🔄 Uses BullMQ for reliable job queue processing
- 💾 Stores jobs in MongoDB with duplicate prevention
- 🎯 Organized, maintainable code structure
- ✅ Error handling and logging

## Prerequisites

- Node.js (v14 or higher)
- MongoDB running locally on port 27017
- Redis (cloud or local instance)

## Installation

```bash
npm install
```

## Configuration

Update the following configuration files as needed:

- **Database**: `src/config/database.js` - MongoDB connection URL
- **Redis**: `src/config/redis.js` - Redis connection URL
- **Feeds**: `src/config/feeds.js` - Add or remove RSS feed URLs

## Running the Application

```bash
node index.js
```

The application will:

1. Connect to MongoDB
2. Start the BullMQ worker
3. Fetch jobs from RSS feeds
4. Process and save jobs to the database

## How It Works

1. **Job Fetcher** (`src/services/jobFetcher.js`) fetches jobs from configured RSS feeds
2. **Queue Service** (`src/services/queueService.js`) manages the BullMQ queue
3. **Job Worker** (`src/workers/jobWorker.js`) processes queued jobs and saves them to MongoDB
4. **Job Model** (`src/models/Job.js`) defines the MongoDB schema for jobs

## Adding New Feeds

Edit `src/config/feeds.js` and add new RSS feed URLs to the `jobFeeds` array.

## License

ISC
