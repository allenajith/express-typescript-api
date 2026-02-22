import { Request, Response } from "express";
import { getAllUsers } from "../services/user.service";

export function getUsers(req: Request, res: Response) {
  const users = getAllUsers();
  res.status(200).json(users);
}   