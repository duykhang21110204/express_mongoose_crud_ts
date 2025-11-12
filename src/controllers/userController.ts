import { Request, Response } from "express";
import * as userService from "../services/userService";

export const getAll = async (req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  res.render("users/findAllUser", { users });
};

export const create = async (req: Request, res: Response) => {
  await userService.createUser(req.body);
  res.redirect("/users");
};

export const update = async (req: Request, res: Response) => {
  const { id } = req.params;
  await userService.updateUser(id, req.body);
  res.redirect("/users");
};

export const remove = async (req: Request, res: Response) => {
  const { id } = req.params;
  await userService.deleteUser(id);
  res.redirect("/users");
};