import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const generateToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET, {
    expiresIn: "1d",
  });
