import { Workout } from "../schema/workoutSchema.js";

export const getWorkouts = async (req, res) => {
  const workouts = await Workout.find({});
  res.status(200).json(workouts);
};
