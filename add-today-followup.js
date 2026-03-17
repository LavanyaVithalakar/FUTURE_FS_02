const mongoose = require("mongoose");
require("dotenv").config();

const Followup = require("./models/Followup");

async function addTodayFollowup() {
  await mongoose.connect(process.env.MONGO_URI);

  const today = new Date();
  const followup = await Followup.create({
    followupDate: today,
    notes: "Test followup for today",
  });

  console.log("Created followup:", followup);
  await mongoose.disconnect();
}

addTodayFollowup().catch(console.error);
