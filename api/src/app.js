const express = require("express");
const morgan = require("morgan");
const routes = require("./routes");
const { errorHandler } = require("./middlewares/errorHandler");
const { httpLogger } = require("./middlewares/logger");
const cors = require("cors");

const app = express();

app.use(httpLogger);

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);

app.use(express.json({ limit: "5mb" }));

app.use(morgan("combined"));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/api/v1", routes);

app.use(errorHandler);

module.exports = { app };
