import express from "express";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());

// Basic health/root route.
app.get("/", (req, res) => {
  res.status(200).json({ status: "ok" });
});

import importLogRoute from "./routes/importlog.route.js";
app.use("/api/v1/log", importLogRoute);
// Alias for plural form.
app.use("/api/v1/logs", importLogRoute);
app.get("/", (req, res) => {
  res.send("Welcome to Job Scraper API");
});
export default app;
