import React from "react";

const WorkoutDetails = ({ workouts }) => {
  console.log(workouts);
  //   const { title, reps, weight } = workouts;
  return (
    <div className="flex-3">
      {workouts.map((w) => (
        <p key={w._id} className="p-3">
          {w.title}
        </p>
      ))}
    </div>
  );
};

export default WorkoutDetails;
