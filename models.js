const mongoose = require("mongoose");

const dateSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  }
}, { timestamps: true });

// 👇 yahi variable export hoga
const DateModel = mongoose.model("Date", dateSchema);

module.exports = DateModel;

