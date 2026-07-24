import { Workout } from "../schema/workoutSchema.js";

export const getWorkouts = async (req, res) => {
  const workouts = await Workout.find({});
  res.status(200).json(workouts);
};
export const addWorkout = async (req, res) => {
  const workouts = await Workout.create({ ...req.body });
  res.status(200).json(workouts);
};
export const updateWorkout = async (req, res) => {
  const { id: _id } = req.params;
  console.log(_id);
  const workouts = await Workout.findByIdAndUpdate(
    _id,
    { ...req.body },
    { returnDocument: "after" },
  );
  res.status(200).json(workouts);
};
export const deleteWorkout = async (req, res) => {
  const { id } = req.params;
  const workouts = await Workout.findByIdAndDelete(id);
  res.status(200).json(workouts);
};
