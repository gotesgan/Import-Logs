// models/importLog.js
import mongoose from "mongoose";

const ImportLogSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },
    totalJob: {
      type: Number,
      default: 0,
    },
    new: {
      type: Number,
      default: 0,
    },
    updated: {
      type: Number,
      default: 0,
    },
    faild: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["running", "completed"],
      default: "running",
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    finishedAt: {
      type: Date,
    },
  },
  { timestamps: true },
);

export const ImportLog = mongoose.model("ImportLog", ImportLogSchema);
