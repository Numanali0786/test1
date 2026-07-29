import React, { useState } from "react";
import { useUserContext } from "../context/userContext";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { user, dispatch } = useUserContext();
  console.log(user);
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(email, password);
    const res = await fetch("http://localhost:3000/api/user/signup", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const user = await res.json();
    if (res.ok) {
      console.log(user);
      localStorage.setItem("user", JSON.stringify(user));
      dispatch({ type: "SIGNIN", payload: user });
    } else {
      console.log(user);
    }
  };
  return (
    <form>
      <label htmlFor="email">Email:</label>
      <input
        type="text"
        placeholder="email..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <label htmlFor="password">Password:</label>
      <input
        type="text"
        placeholder="password..."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit}>Signup</button>
    </form>
  );
};

export default Signup;
