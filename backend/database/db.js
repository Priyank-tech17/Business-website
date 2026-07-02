const mongoose = require("mongoose");

const db = async () => {
  try {
    console.log("MONGO_URI:", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ Connected to database successfully");
  } catch (err) {
    console.error("❌ Database connection error:", err.message);
  }
};

module.exports = db;
