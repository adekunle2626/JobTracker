import { Request, Response } from "express";
import { env } from "../config/env";
import jwt from "jsonwebtoken";
import User from "../models/User";

export const refreshTokenController = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({
      message: "Refresh token is required",
    });
  }

  const refreshTokenSecret = env.refreshTokenSecret;

  //  if an invalid or expired refresh token was provided
  let payload: { userId: string }; //(type declaration): its essentially defining the structure of payload(a variable that has a property userId)
  try {
    payload = jwt.verify(refreshToken, refreshTokenSecret) as {
      userId: string;
    };
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Invalid or expired Refresh Token" });
  }

  const user = await User.findById(payload.userId);

  if (!user) {
    return res.status(401).json({ message: "Invalid refresh token" });
  }

  const newAccessToken = jwt.sign({ userId: user._id }, env.accessTokenSecret, {
    expiresIn: env.accessTokenExpiresIn as jwt.SignOptions["expiresIn"],
  });

  return res.status(200).json({
    accessToken: newAccessToken,
  });
};
