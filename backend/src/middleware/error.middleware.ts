import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ZodError } from "zod";
import { ApiError } from "../utils/httpError.js";

export function errorHandler(error: unknown, _request: Request, response: Response, _next: NextFunction) {
  if (error instanceof ZodError) {
    return response.status(StatusCodes.BAD_REQUEST).json({
      message: "Validation failed",
      issues: error.flatten()
    });
  }

  if (error instanceof ApiError) {
    return response.status(error.statusCode).json({ message: error.message });
  }

  console.error(error);
  return response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: "Internal server error" });
}
