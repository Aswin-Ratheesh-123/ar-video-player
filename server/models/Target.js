const mongoose = require("mongoose");

const targetSchema = new mongoose.Schema({
  name: String,
  imagePath: String,
  videoPath: String,
  index: Number
});

module.exports = mongoose.model("Target", targetSchema);
