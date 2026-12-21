import mongoose from "mongoose";

export const connectTestDB = async () => {
  const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
  await mongoose.connect(mongoUri, {
    dbName: "SmartDocTesting",
    serverSelectionTimeoutMS: 10000,
  });
  console.log("Connected to Test Database");
};

export const clearTestDB = async () => {
  await mongoose.connection.db.dropDatabase();
  console.log("Test Database cleared");
};

export const closeTestDB = async () => {
  await mongoose.disconnect();
  console.log("Disconnected from Test Database");
};
