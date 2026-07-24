import mongoose from "mongoose";

const WorkoutSchema = new mongoose.Schema(
  {
    title: String,
    weight: Number,
    reps: Number,
  },
  {
    timestamps: true,
  },
);

export const Workout = mongoose.model("workout", WorkoutSchema);
