const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const http = require("http");
const { Server } = require("socket.io");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");
const { router } = require("./routes");
const { errorHandler } = require("./middleware/errorHandler");
const { connectMongo } = require("./config/database");
const { port, clientOrigin } = require("./config/env");
const { typeDefs, resolvers } = require("./graphql/schema");
const { registerSocket } = require("./sockets");

async function bootstrap() {
  await connectMongo();

  const app = express();
  const server = http.createServer(app);
  const io = new Server(server, { cors: { origin: clientOrigin, credentials: true } });

  app.use(cors({ origin: clientOrigin, credentials: true }));
  app.use(helmet());
  app.use(morgan("dev"));
  app.use(express.json());

  app.use("/api", router);

  const apollo = new ApolloServer({ typeDefs, resolvers });
  await apollo.start();
  app.use("/graphql", expressMiddleware(apollo));

  registerSocket(io);
  app.use(errorHandler);

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`[server] port ${port} is already in use. Please stop the other process or change PORT in .env.`);
      process.exit(1);
    }
    console.error("[server] unexpected error", err);
    process.exit(1);
  });

  server.listen(port, () => console.log(`[server] listening on ${port}`));
}

bootstrap();
