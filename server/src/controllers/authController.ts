import { Request, Response } from "express";
import User from "../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import mongoose from "mongoose";
import Application from "../models/Application";

export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body as {
    name: string;
    email: string;
    password: string;
  };

  const normalizedEmail = email.trim().toLowerCase();
  const existingEmail = await User.findOne({ email: normalizedEmail });

  if (existingEmail) {
    return res.status(409).json({ message: "Email already exists" });
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashPassword,
  });

  // access token
  const accessToken = jwt.sign({ userId: user._id }, env.accessTokenSecret, {
    expiresIn: env.accessTokenExpiresIn as jwt.SignOptions["expiresIn"],
  });

  // refresh token
  const refreshToken = jwt.sign({ userId: user._id }, env.refreshTokenSecret, {
    expiresIn: env.refreshTokenExpiresIn as jwt.SignOptions["expiresIn"],
  });

  return res.status(201).json({
    accessToken,
    refreshToken,
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body as {
    email: string;
    password: string;
  };

  const normalizedEmail = email.trim().toLowerCase();
  const aUser = await User.findOne({ email: normalizedEmail });

  if (!aUser) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const pass = await bcrypt.compare(password, aUser.password);
  if (!pass) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  if (!aUser.isActive) {
    return res
      .status(403)
      .json({ message: "Your account has been deactivated" });
  }

  const accessToken = jwt.sign({ userId: aUser._id }, env.accessTokenSecret, {
    expiresIn: env.accessTokenExpiresIn as jwt.SignOptions["expiresIn"],
  });

  const refreshToken = jwt.sign({ userId: aUser._id }, env.refreshTokenSecret, {
    expiresIn: env.refreshTokenExpiresIn as jwt.SignOptions["expiresIn"],
  });

  return res.status(200).json({
    accessToken,
    refreshToken,
    user: {
      id: String(aUser._id),
      name: aUser.name,
      email: aUser.email,
      role: aUser.role,
    },
  });
};

// delete user with their respective applications
export const deleteUser = async (req: Request, res: Response) => {
  const user = req.user!;
  const userId = req.params.id;

  // only a user can delete their account
  if (userId !== user._id.toString()) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    // delete all applications linked to that user
    await Application.deleteMany({ user: userId });

    // delete the user too
    await User.findByIdAndDelete(userId);

    // commit both operations
    await session.commitTransaction();

    return res.status(200).json({
      message: "Account and all associated applications deleted successfully",
    });
  } catch (error) {
    // if an error occured, dont commit, abort transaction
    await session.abortTransaction();
    throw error;
  } finally {
    await session.endSession();
  }
};
