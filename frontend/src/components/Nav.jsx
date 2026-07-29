import React from "react";
import { Link } from "react-router-dom";
import { useUserContext } from "../context/userContext";
const Nav = () => {
  const { user, dispatch } = useUserContext();
  console.log(typeof user);
  return (
    <div className="p-4 bg-gray-300 flex justify-between ">
      <p>Workouts</p>
      {user ? (
        <div className="">
          <p>{user?.email}</p>
          <Link
            onClick={() => {
              dispatch({ type: "SIGNOUT" });
              localStorage.removeItem("user");
            }}
            to={"/signin"}
          >
            Logout
          </Link>
        </div>
      ) : (
        <div className="flex gap-4">
          <Link to={"/signup"}>signup</Link>
          <Link to={"/signin"}>signin</Link>
        </div>
      )}
    </div>
  );
};

export default Nav;
