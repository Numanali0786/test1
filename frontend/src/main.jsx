import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { WorkoutContextProvider } from "./context/workoutContext";
import { UserContextProvider } from "./context/userContext.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContextProvider>
      <WorkoutContextProvider>
        <App />
      </WorkoutContextProvider>
    </UserContextProvider>
  </StrictMode>,
);
