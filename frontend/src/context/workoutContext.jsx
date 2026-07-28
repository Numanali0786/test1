import { createContext, useReducer, useContext } from "react";

export const WorkoutContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "FETCH":
      return { workouts: action.payload };
    case "ADD":
      return { workouts: [action.payload, ...state.workouts] };
  }
};

export const WorkoutContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, {
    workouts: [],
  });

  return (
    <WorkoutContext.Provider value={{ ...state, dispatch }}>
      {children}
    </WorkoutContext.Provider>
  );
};

export const useWorkoutContext = () => useContext(WorkoutContext);
