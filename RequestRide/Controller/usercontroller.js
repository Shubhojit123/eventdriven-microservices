const { publishQueue } = require("../RabbitMq/rabbit");

exports.requestRide = async (req, res) => {
  try {
    const { username, pickup, destination } = req.body;
    const userData = { username, pickup, destination };
    const payload = JSON.stringify(userData);
    await publishQueue("rideDetails", "ride-Details", payload);
    return res.status(200).json({message:"Successfully send...."});
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Data not send" });
  }
};
