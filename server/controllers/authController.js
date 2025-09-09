import User from "../models/User.js";
import jwt from "jsonwebtoken";

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }

    // create a token
    const token = signToken(user._id);
    // send it to the cookie
    res.cookie("token", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000, //7d in millieseconds
      httpOnly: true, //prevent XSS attack
      sameSite: "strict", //prevent CSRF
      secure: process.env.NODE_ENV === "production", //https in production
    });

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("error in login controller", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const logout = async (req, res) => {
    res.clearCookie("token");
  res.status(200).json({ success: true, message: "logout successfully" });
};

export const signup = async (req, res) => {
  const { email, password } = req.body;
  try {
    if ((!email, !password)) {
      return res
        .status(404)
        .json({ success: false, message: "All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must have at least 6 characters",
      });
    }

    const alreadyExist = await User.findOne({ email });
    if (alreadyExist)
      return res
        .status(400)
        .json({ success: false, message: "The user already exists" });

    const newUser = await User.create({
      email,
      password,
    });

    const token = signToken(newUser._id);
    res.cookie("token", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000, //7d in millieseconds
      httpOnly: true, //prevent XSS attack
      sameSite: "strict", //prevent CSRF
      secure: process.env.NODE_ENV === "production", //https in production
    });

    res.status(201).json({
      success: true,
      user: newUser,
      message: "User created successfully",
    });
  } catch (error) {
    console.log("error in sign up controller", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
