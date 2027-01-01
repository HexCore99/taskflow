import type { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";
import { CreateUserInputType, UpdateUserInputType } from "./user.validation";
//what is namespace import

export const getAllUsers = () => {
  return userRepository.findAll();
};

export const getUserById = (id: number) => {
  return userRepository.findById(id);
};

export const createUser = async (payload: CreateUserInputType) => {
  const existing = await userRepository.findByemail(payload.email);
  if (existing) {
    return {
      ok: false as const,
      error: "Email already in use",
    };
  }
  const user = await userRepository.create(payload);
  return {
    ok: true as const,
    data: user,
  };
};

export const updateUser = async (id: number, payload: UpdateUserInputType) => {
  // user exists ?
  const existing = await userRepository.findById(id);
  if (!existing) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "Users not found",
    };
  }

  // if an user tries to change email, but email can be already in use
  if (payload.email !== undefined) {
    const emailOwner = await userRepository.findByemail(payload.email);
    if (emailOwner) {
      return {
        ok: false as const,
        reason: "EMAIL_TAKEN" as const,
        error: "Email already in use",
      };
    }
  }

  const updated = await userRepository.update(id, payload);

  // Why check again? Somehow user can be deleted before performing this update operation.
  if (!updated) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "User not found",
    };
  }
  console.log(`why nothing ${updated}`);
  return {
    ok: true as const,
    data: updated,
  };
};

export const deleteUser = async (id: number) => {
  const existing = await userRepository.findById(id);
  if (!existing) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "Users not found",
    };
  }
  return userRepository.remove(id);
};
