import { NextFunction, Request, Response } from "express";
import { success } from "zod/v4-mini";

export const globalErrorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.log(err);
  res.status(303).json({ success: false, message: "Error occured" });
};
