import express from "express";
import dotenv from "dotenv";
import connectdb from "./config/db.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3002;
connectdb();
app.get("/", (req, res) => {
  res.send("Hello from backend");
});
app.listen(PORT, () => {
  console.log("server started");
});
