const express = require("express");
const router = require("./router/router");
const app = express();
const { dbConnect } = require("./config/dbConfig");
const { connectMq } = require("./RabbitMq/rabbit");
const { searchRide } = require("./controller/findRide")

app.use(express.json());

app.use("/app", router);

app.listen(3001, async() => {
  console.log("Captain Server 3001");
  dbConnect();
  await connectMq();
  searchRide()
});


