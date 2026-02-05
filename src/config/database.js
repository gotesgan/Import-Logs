import mongoose from "mongoose";

const dbUrl = process.env.MONGODB_URL;

export const connectDatabase = async () => {
  try {
    await mongoose.connect(dbUrl);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};
