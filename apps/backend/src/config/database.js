const mongoose = require("mongoose");
const { mongoUri } = require("./env");

async function connectMongo() {
  await mongoose.connect(mongoUri);
  console.log("[mongo] connected");
}

module.exports = { connectMongo };
