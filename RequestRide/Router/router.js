const express = require("express");
const router = express.Router();
const {requestRide} = require("../Controller/usercontroller")

router.post("/ride",requestRide);

module.exports = router; 