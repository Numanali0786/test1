import express from "express";
import { Workout } from "../schema/workoutSchema.js";
import {
  getWorkouts,
  addWorkout,
  updateWorkout,
  deleteWorkout,
} from "../controllers/workoutController.js";

const workoutRouter = express.Router();

workoutRouter.get("/", getWorkouts);
workoutRouter.post("/", addWorkout);
workoutRouter.put("/:id", updateWorkout);
workoutRouter.delete("/:id", deleteWorkout);

export default workoutRouter;
