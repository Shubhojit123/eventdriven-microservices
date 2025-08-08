const express = require("express");
const router = express.Router();
const {searchRide} = require("../controller/findRide");

router.get("/find",searchRide);


module.exports = router;