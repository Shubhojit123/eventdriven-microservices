const { consumeQueue } = require("../RabbitMq/rabbit");
const User = require("../config/User");

exports.searchRide = async () => {
  try {
    consumeQueue("ride-q", async (data) => {
      
      try {
        const userData = new User({
          username: data.username,
          captainname: "Shubhojit",
          pickup: data.pickup,
          destination: data.destination
        });

        const saved = await userData.save();
        console.log("Ride saved to DB:", saved);
      } catch (dbErr) {
        console.error(" Error saving to DB:", dbErr);
      }
    });

    console.log("Listening to queue 'ride-q'...");
  } catch (err) {
    console.error("Error in searchRide setup:", err);
  }
};
