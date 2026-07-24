import { Workout } from "../schema/workoutSchema.js";

export const getWorkouts = async (req, res) => {
  const workouts = await Workout.find({});
  res.status(200).json(workouts);
};
export const addWorkout = async (req, res) => {
  console.log(req.body);
  const workouts = await Workout.create({ ...req.body });
  res.status(200).json(workouts);
};
export const updateWorkout = async (req, res) => {
  const workouts = await Workout.find({});
  res.status(200).json(workouts);
};
export const deleteWorkout = async (req, res) => {
  const workouts = await Workout.find({});
  res.status(200).json(workouts);
};
