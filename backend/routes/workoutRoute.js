import express from "express";
import { Workout } from "../schema/workoutSchema.js";
import { getWorkouts } from "../controllers/workoutController.js";

const workoutRouter = express.Router();

workoutRouter.get("/", getWorkouts);

export default workoutRouter;
