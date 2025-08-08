const amqp = require("amqplib")
let connection;
let channel;

const exchange = "rideDetails";
const routingKey = "ride-Details";

exports.connectMq = async () => {
  try {
    connection = await amqp.connect("amqp://localhost");
    channel = await connection.createChannel();
    await channel.assertExchange(exchange, "direct", { durable: false });
    await channel.assertQueue("ride-q", { durable: false });
    await channel.bindQueue("ride-q", exchange, routingKey);
    console.log("RabbitMQ Connected");
  } catch (error) {
    console.error("MQ connection failed:", error);
  }
};

exports.publishQueue = async (exchange, routingKey, data) => {
  try {
    channel.publish(exchange, routingKey, Buffer.from(data));
    console.log("Published:", data);
  } catch (error) {
    console.error("Publish failed:", error);
  }
};

exports.consumeQueue = async (queueName, callback) => {
  try {
    channel.assertQueue(queueName,{ durable: false });
    channel.consume(queueName, (message) => {
      const data = JSON.parse(message.content.toString());
      console.log(data);
      callback(data);
    });
  } catch (error) {
    console.error("Consume failed:", error);
  }
};
