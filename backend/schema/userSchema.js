import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";

const UserSchema = mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

UserSchema.statics.signup = async function (email, password) {
  console.log(email, password);
  try {
    if (!email || !password) {
      throw Error("Enter both email and password!");
    }

    if (!validator.isEmail(email)) {
      throw Error("Invalid email format!");
    }

    if (!validator.isStrongPassword(password)) {
      throw Error("Weak password!");
    }

    const user = await this.findOne({ email });
    console.log(user);
    if (user) {
      throw Error("User already exist, try another email!");
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const newUser = await this.create({ email, password: hash });

    return newUser;
  } catch (error) {
    console.log(error);
    throw Error(error);
  }
};

UserSchema.statics.signin = async function (email, password) {
  console.log("hiiiiiiii", email, password);
  try {
    if (!email || !password) {
      throw Error("Enter both email and password!");
    }

    const user = await this.findOne({ email });
    if (!user) {
      throw Error("Email is not registered!");
    }

    const isPassCorrect = await bcrypt.compare(password, user.password);
    if (!isPassCorrect) {
      throw Error("incorrect password!");
    }

    return user;
  } catch (error) {
    console.log(error);
    throw Error(error);
  }
};

export const User = mongoose.model("user", UserSchema);
