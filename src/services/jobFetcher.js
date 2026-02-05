// services/fetchAndQueueJobs.js
import axios from "axios";
import { XMLParser } from "fast-xml-parser";
import { jobFeeds } from "../config/feeds.js";
import { jobQueue } from "./queueService.js";
import { ImportLog } from "../models/status.js";

const parser = new XMLParser();

export const fetchAndQueueJobs = async () => {
  console.log("Fetching jobs from RSS feeds...");

  for (const feedUrl of jobFeeds) {
    try {
      const response = await axios.get(feedUrl);
      const json = parser.parse(response.data);
      const items = json?.rss?.channel?.item;

      const jobs = Array.isArray(items) ? items : items ? [items] : [];

      // create ONE import log per feed run
      const importLog = await ImportLog.create({
        url: feedUrl,
        totalJob: jobs.length,
      });

      for (const job of jobs) {
        job.url = feedUrl;
        job.importLogId = importLog._id;

        await jobQueue.add("job-queue", job);
      }

      console.log(`Added ${jobs.length} jobs from ${feedUrl}`);
    } catch (error) {
      console.error(`Error fetching from ${feedUrl}:`, error.message);
    }
  }

  console.log("Job fetching completed");
};
