// workers/jobWorker.js
import { Worker } from "bullmq";
import { redisConnection } from "../config/redis.js";
import { Job } from "../models/Job.js";
import { ImportLog } from "../models/status.js";
const attempts = Number(process.env.ATTEMPTS) || 3;
const delay = Number(process.env.DELAY) || 2000;
const concurrency = Number(process.env.CONCURRENCY) || 10;

export const startJobWorker = () => {
  const worker = new Worker(
    "job-queue",
    async (job) => {
      const { id, title, link, description, pubDate, url, importLogId } =
        job.data;

      try {
        const result = await Job.updateOne(
          { jobId: id },
          {
            $set: {
              title,
              link,
              description,
              pubDate: new Date(pubDate),
              feedUrl: url,
            },
            $setOnInsert: {
              jobId: id,
            },
          },
          { upsert: true },
        );

        if (result.upsertedCount === 1) {
          await ImportLog.updateOne({ _id: importLogId }, { $inc: { new: 1 } });
        } else {
          await ImportLog.updateOne(
            { _id: importLogId },
            { $inc: { updated: 1 } },
          );
        }
      } catch (error) {
        await ImportLog.updateOne({ _id: importLogId }, { $inc: { faild: 1 } });
        throw error;
      }
    },
    {
      connection: redisConnection,
      attempts: attempts,
      backoff: {
        type: "exponential",
        delay: delay,
      },
      concurrency: concurrency,
    },
  );

  worker.on("completed", (job) => {
    console.log(`Job ${job.id} completed`);
  });

  worker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed:`, err.message);
  });

  console.log("Job worker started");

  return worker;
};
