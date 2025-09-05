import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import jsonServer from "json-server";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// custom middleware (slot generation)
const slotGen =
  (await import(path.join(__dirname, "slot-gen.js"))).default ??
  (await import(path.join(__dirname, "slot-gen.js"))).default;
server.use((req, res, next) => slotGen(req, res, next));

// routes rewriter
const routes = JSON.parse(
  fs.readFileSync(path.join(__dirname, "routes.json"), "utf-8")
);
server.use(jsonServer.rewriter(routes));

// mount router
server.use(router);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`JSON Server is running on http://localhost:${PORT}`);
});
