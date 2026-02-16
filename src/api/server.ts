import { connectRabbitMQ } from "../shared/rabbitmq";

const QUEUE_NAME = "task_queue";

async function startServer() {
  const { channel } = await connectRabbitMQ();
  await channel.assertQueue(QUEUE_NAME, { durable: true });
  console.log(`API Server listening`);
  let count = 1;
  while(true){
    channel.sendToQueue(QUEUE_NAME, Buffer.from("Hello World"+count));
    count++;
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

}



const server = Bun.serve({
  // `routes` requires Bun v1.2.3+
  routes: {
    // Static routes
    "/api/status": new Response("OK"),

  },

  // (optional) fallback for unmatched routes:
  // Required if Bun's version < 1.2.3
  fetch(req) {
    return new Response("Not Found", { status: 404 });
  },
});

console.log(`Server running at ${server.url}`);
startServer();
