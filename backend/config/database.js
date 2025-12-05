const mongoose = require("mongoose");

const connectToDb = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/shop");
    console.log(" MongoDB connected successfully!");
  } catch (err) {
    console.error(" MongoDB connection error:");
  }
};

module.exports = connectToDb;
