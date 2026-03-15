import { createServer } from "node:http";
import { app } from "./app.js";
import { prisma } from "./config/db.js";
import { env } from "./config/env.js";
import { createSocketServer } from "./services/socket.service.js";

const server = createServer(app);
createSocketServer(server);

server.listen(env.port, () => {
  console.log(`Neon Stream API listening on http://localhost:${env.port}`);
});

process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});
