import { connectRabbitMQ } from "../shared/rabbitmq";

const QUEUE_NAME = "task_queue";

async function startWorker() {
  const { channel } = await connectRabbitMQ();
  await channel.assertQueue(QUEUE_NAME, { durable: true });
  
  // Prefetch 1 message at a time
  channel.prefetch(3);

  console.log(`[*] Waiting for messages in ${QUEUE_NAME}. To exit press CTRL+C`);

  channel.consume(QUEUE_NAME, (msg) => {
    if (msg !== null) {
      const content = msg.content.toString();
      console.log(`[x] Received '${content}'`);

      // Simulate execution time
      const executionTime = Math.floor(Math.random() * 3000) + 1000;
      setTimeout(() => {
        console.log(`[x] Done executing task: ${content}`);
        channel.ack(msg);
      }, executionTime);
    }
  }, {
      noAck: false 
  });
}

startWorker();
