const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri === "your_mongodb_connection_string") {
    throw new Error(
      "MONGO_URI is missing or still set to the placeholder value. Please add your MongoDB Atlas connection string in backend/.env."
    );
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: "CampusLostFoundDB",
    });
    console.log(
      `MongoDB Connected: ${conn.connection.host} (DB: ${conn.connection.name})`
    );
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;