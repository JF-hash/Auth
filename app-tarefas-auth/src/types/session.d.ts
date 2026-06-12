import "express-session";
import "express-session";
import { Role } from "./role";

declare module "express-session" {
  interface SessionData {
    userId: number;
    userName: string;
    flash: string | null;
  }
}

declare module "express-session" {
  interface SessionData {
    user?: {
      id: number;
      nome: string;
      role: Role;
    };
  }
}