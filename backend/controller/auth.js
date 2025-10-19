import bcrypt from "bcryptjs";
import express from "express";
import jwt from "jsonwebtoken";
import UserModel from "../schema/user.js";
import nodemailer from "nodemailer";

const app = express();

export const signUp = async (req, res) => {
  try {
    const body = req.body;
    console.log("Signup request:", body);

    const isUser = await UserModel.findOne({ email: body.email });
    if (isUser) {
      return res.status(400).json({
        message: "User already exists",
        status: false,
        data: null,
      });
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const newUser = {
      ...body,
      password: hashedPassword,
    };

    const response = await UserModel.create(newUser);
    console.log("User created successfully:", response);

    res.status(201).json({
      message: "User registered successfully",
      status: true,
      data: response,
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({
      message: "User registration failed",
      status: false,
      error: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.json({
        message: "User not found",
        status: false,
        data: null,
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.json({
        message: "Invalid password",
        status: false,
        data: null,
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        type: user.type,
      },
      process.env.JWT_SECRET || "hackathon123",
      { expiresIn: "24h" }
    );

    const userResponse = {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      type: user.type,
      isEmailVerified: user.isEmailVerified,
    };

    res.json({
      message: "Login successful",
      status: true,
      data: {
        user: userResponse,
        token: token,
      },
    });
  } catch (error) {
    console.log(error.message);
    res.json({
      message: "Login failed",
      status: false,
      data: null,
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = req.user;

    res.json({
      message: "Profile retrieved successfully",
      status: true,
      data: user,
    });
  } catch (error) {
    console.log(error.message);
    res.json({
      message: "Failed to get profile",
      status: false,
      data: null,
    });
  }
};
