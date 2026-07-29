import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import workoutRouter from "./routes/workoutRoute.js";
import cors from "cors";
import userRouter from "./routes/userRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use(workoutRouter);
app.use("/api/user", userRouter);

mongoose.connect(process.env.CONNECTION_URL).then(() => {
  app.listen(process.env.PORT, () => console.log("at 3000"));
});
