import React, { useState } from "react";
import { useWorkoutContext } from "../context/workoutContext";
const WorkoutForm = () => {
  const [workout, setWorkout] = useState({
    title: "",
    reps: "",
    weight: "",
  });

  const [error, setError] = useState(false);

  const { workouts, dispatch } = useWorkoutContext();
  console.log(workout);

  const handleChange = (e) => {
    console.log(e.target.name);

    setWorkout({ ...workout, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(workout);
    const res = await fetch("http://localhost:3000", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(workout),
    });
    const data = await res.json();
    if (!res.ok) setError(data);
    if (res.ok) {
      dispatch({ type: "ADD", payload: data });
      setError(null);
    }
  };
  return (
    <form>
      <div className="">
        <label htmlFor="title">Title:</label>
        <br />
        <input
          type="text"
          name="title"
          id="title"
          value={workout.title}
          className="bg-amber-100 b-1"
          onChange={handleChange}
        />
      </div>
      <div className="">
        <label htmlFor="reps">Reps:</label>
        <br />
        <input
          type="number"
          name="reps"
          id="reps"
          className="bg-amber-100 b-1"
          value={workout.reps}
          onChange={handleChange}
        />
      </div>
      <div className="">
        <label htmlFor="weight">Weight:</label>
        <br />
        <input
          type="number"
          name="weight"
          id="weight"
          className="bg-amber-100 b-1"
          value={workout.weight}
          onChange={handleChange}
        />
      </div>
      <p>{error && error.error}</p>

      <button
        onClick={handleSubmit}
        className="mt-5 bg-red-200 p-2 rounded cursor-pointer"
      >
        Add
      </button>
    </form>
  );
};

export default WorkoutForm;
