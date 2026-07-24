import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import workoutRouter from "./routes/workoutRoute.js";

const app = express();
app.use(express.json());

app.use(workoutRouter);

mongoose.connect(process.env.CONNECTION_URL).then(() => {
  app.listen(process.env.PORT, () => console.log("at 3000"));
});
