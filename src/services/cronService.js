// services/cronService.js
import cron from "node-cron";
import { fetchAndQueueJobs } from "./jobFetcher.js";

export const startCronJob = () => {
  // Run every hour at minute 0
  // Cron format: minute hour day month weekday
  // '0 * * * *' means: at minute 0 of every hour
  const cronJob = cron.schedule("0 * * * *", async () => {
    console.log(
      `[${new Date().toISOString()}] Cron job triggered - Fetching jobs...`,
    );
    try {
      await fetchAndQueueJobs();
      console.log(
        `[${new Date().toISOString()}] Cron job completed successfully`,
      );
    } catch (error) {
      console.error(
        `[${new Date().toISOString()}] Cron job failed:`,
        error.message,
      );
    }
  });

  console.log("Cron job scheduled - Will run every hour");

  return cronJob;
};
