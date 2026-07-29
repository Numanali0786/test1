import { createContext, useContext, useReducer } from "react";

const UserContext = createContext();
const reducer = (state, action) => {
  switch (action.type) {
    case "SIGNIN":
      return { user: action.payload };

    case "SIGNOUT":
      return { user: null };

    default:
      return state;
  }
};
export const UserContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, {
    user: null,
  });
  return (
    <UserContext.Provider value={{ ...state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => useContext(UserContext);
