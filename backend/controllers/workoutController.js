import { Workout } from "../schema/workoutSchema.js";

export const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({});
    res.status(200).json(workouts);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};
export const addWorkout = async (req, res) => {
  let { title, reps, weight } = req.body;
  if (!title || !reps || !weight) {
    return res.status(400).json({ error: "please fill all fields!" });
  }
  try {
    const workouts = await Workout.create({ title, reps, weight });
    res.status(200).json(workouts);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};
export const updateWorkout = async (req, res) => {
  const { id: _id } = req.params;
  console.log(_id);
  try {
    const workouts = await Workout.findByIdAndUpdate(
      _id,
      { ...req.body },
      { returnDocument: "after" },
    );
    res.status(200).json(workouts);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};
export const deleteWorkout = async (req, res) => {
  const { id } = req.params;
  try {
    const workouts = await Workout.findByIdAndDelete(id);
    res.status(200).json(workouts);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};
