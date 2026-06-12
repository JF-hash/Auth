import { Request, Response, NextFunction } from "express";

export function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (!req.session.userId) {
    req.session.flash = "Você precisa estar logado para acessar esta página.";
    return res.redirect("/login");
  }

  next();
}