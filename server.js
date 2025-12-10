import express, { json } from "express";
import cors from "cors";
import dotenv from "dotenv";
import Mongoose from "./utility/database.js";
import router from "./router/router.js";
dotenv.config();

const PORT = process.env.PORT || 5500;

const app = express();

app.use(json());

app.use(cors({ origin: "*" }));

app.use("/api", router);

Mongoose();

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});
