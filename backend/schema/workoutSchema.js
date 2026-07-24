import mongoose from "mongoose";

const Workout = new mongoose.Schema(
  {
    title: String,
    weight: Number,
    reps: Number,
  },
  {
    timestamps: true,
  },
);

export const workout = mongoose.model("workout", Workout);
