const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String
  },
  captainname: {
    type: String
  },
  pickup: {
    type: String
  },
  destination: {
    type: String
  }
});

module.exports = mongoose.model("User", userSchema);
