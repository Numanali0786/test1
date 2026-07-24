import express from "express";
import mongoose from "mongoose";
import "dotenv/config";

const app = express();

app.get("/", (req, res) => {
  res.json({ msg: "hiiiiii" });
});

mongoose.connect(process.env.CONNECTION_URL).then(() => {
  app.listen(process.env.PORT, () => console.log("at 3000"));
});
