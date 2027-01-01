import type { Request, Response } from "express";
import * as userService from "./user.service";
import { sendResponse } from "../../utils/sendResponse";

/*
Why controller?
- Collect data, and pass it to the service. A middleman for providing required data by the functions
- Return the final result.
*/

export const createUser = async (req: Request, res: Response) => {
  const result = await userService.createUser(req.body);
  if (!result.ok) {
    sendResponse(res, {
      statusCode: 409,
      success: false,
      message: "User creation failed",
      error: result.error,
    });
    return;
  }
  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User created successfully",
    data: result.data || "No data received",
  });
};

export const getAllUsers = async (_req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "user retrieved successfully",
    data: users,
  });
  return;
};
export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await userService.getUserById(id);

  if (!user) {
    sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "User not found",
    });
    return;
  }

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "user retrieved successfully",
    data: user,
  });
  return;
};

export const updateUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = await userService.updateUser(id, req.body);
  if (!result.ok) {
    const statusCode = result.reason === "NOT_FOUND" ? 404 : 409;
    sendResponse(res, {
      statusCode: statusCode,
      success: false,
      message: "Not found",
      error: result.error,
    });
    return;
  }

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "user udpated sucessfully",
    data: result.data,
  });
  return;
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const user = await userService.deleteUser(id);
  if (!user) {
    res.status(404).json({
      success: false,
      message: "User not found",
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "User deleted successfully",
    data: user,
  });
};
