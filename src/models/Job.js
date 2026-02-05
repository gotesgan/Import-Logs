// models/Job.js
import mongoose from "mongoose";

const JobSchema = new mongoose.Schema(
  {
    jobId: {
      type: String,
      unique: true,
      required: true,
    },
    title: String,
    link: String,
    description: String,
    pubDate: Date,
    feedUrl: String,
  },
  { timestamps: true }
);

export const Job = mongoose.model("Job", JobSchema);
