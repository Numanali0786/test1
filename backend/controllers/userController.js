import { User } from "../schema/userSchema.js";
import jwt from "jsonwebtoken";

const signToken = (_id) => {
  return jwt.sign({ _id }, "numanalipipra", { expiresIn: "7d" });
};
export const signupUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.signup(email, password);
    console.log(user);
    const token = signToken(user._id);

    res.status(200).json({ email, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const signinUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.signin(email, password);
    console.log("user", user);
    const token = signToken(user._id);

    res.status(200).json({ email, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
