import React, { useEffect, useState } from "react";
import WorkoutDetails from "../components/WorkoutDetails";
import WorkoutForm from "../components/WorkoutForm";
import { useWorkoutContext } from "../context/workoutContext";

const Home = () => {
  // const [workouts, setWorkouts] = useState([]);
  const { workouts, dispatch } = useWorkoutContext();

  useEffect(() => {
    const fetchWorkouts = async () => {
      const res = await fetch("http://localhost:3000");
      const data = await res.json();
      // console.log(data);
      // setWorkouts(data);
      if (res.ok) dispatch({ type: "FETCH", payload: data });
    };

    fetchWorkouts();
  }, []);
  console.log(workouts);
  return (
    <div className="flex p-4">
      <WorkoutDetails workouts={workouts} />
      <WorkoutForm />
    </div>
  );
};

export default Home;
