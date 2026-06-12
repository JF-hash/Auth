import { Request, Response, NextFunction } from "express";
import { Role } from "../types/role";

export function requireRole(role: Role) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.session.user) {
      return res.redirect("/login");
    }

    if (req.session.user.role !== role) {
      return res.status(403).send("Acesso negado");
    }

    next();
  };
}
