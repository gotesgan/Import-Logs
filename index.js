import "dotenv/config";
import { connectDatabase } from "./src/config/database.js";
import { fetchAndQueueJobs } from "./src/services/jobFetcher.js";
import { startJobWorker } from "./src/workers/jobWorker.js";
import { startCronJob } from "./src/services/cronService.js";
import app from "./src/server/index.js";

const main = async () => {
  try {
    console.log("Starting Job Scraper Application...\n");

    await connectDatabase();
    const port = process.env.PORT || 8080;

    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    });

    startJobWorker();

    await fetchAndQueueJobs();

    startCronJob();

    console.log("Worker is processing");
    console.log("Cron job will fetch new jobs every hour");
  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
};

main();
