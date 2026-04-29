import 'dotenv/config';
import { Router } from "express";
import express from "express";
import cors from "cors";
import router from "./routes/index.js";
const PORT = 3000;

const app = express();

app.use(express.json());

app.use("/api", router);

app.listen(PORT, () => console.log(`Polyglot is in port: ${PORT}`));
