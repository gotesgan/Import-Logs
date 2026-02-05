import express from "express";
const app = express();

app.use(express.json());

import importLogRoute from "./routes/importlog.route.js";
app.use("/api/fetch-import-log", importLogRoute);

export default app;
