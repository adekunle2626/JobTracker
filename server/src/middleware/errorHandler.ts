import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import multer from "multer";
import { MAX_FILE } from "./upload";

const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  // 1. Mongoose validation errors
  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      message: err.message,
    });
  }

  // 2. Mongoose cast errors
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      message: "Invalid value or data type",
    });
  }

  // 3. Duplicate key errors (e.g. email already exists)
  const error = err as {
    code?: number | string;
  };

  if (error.code === 11000) {
    return res.status(409).json({
      message: "A record with this value already exists",
    });
  }

  // 4. multer refused an upload: a file too big, too many files, or the wrong field name
  // 4. Multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        message: "File size cannot exceed 5MB",
      });
    }

    if (err.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        message: `Only ${MAX_FILE} file is allowed`,
      });
    }

    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).json({
        message: "Unexpected file field",
      });
    }

    return res.status(400).json({
      message: err.message,
    });
  }

  // 5. File type errors from your fileFilter
  if (err.message === "Only PDF, DOC, and DOCX files are allowed.") {
    return res.status(400).json({
      message: err.message,
    });
  }

  // 5. Unexpected errors
  console.error(err);

  return res.status(500).json({
    message: "An unexpected server error occurred",
  });
};;

export default errorHandler;
