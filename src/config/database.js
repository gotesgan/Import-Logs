import mongoose from "mongoose";

const dbUrl = "mongodb://admin:admin123@localhost:27017";

export const connectDatabase = async () => {
  try {
    await mongoose.connect(dbUrl);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export { dbUrl };
