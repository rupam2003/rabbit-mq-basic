import client from "amqplib";

const RABBITMQ_URL = "amqp://user:password@localhost:5672";

export async function connectRabbitMQ() {
  try {
    const connection = await client.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    console.log("Connected to RabbitMQ");
    return { connection, channel };
  } catch (error) {
    console.error("Failed to connect to RabbitMQ", error);
    process.exit(1);
  }
}
