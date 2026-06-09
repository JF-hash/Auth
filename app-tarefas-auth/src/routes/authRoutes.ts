import { Router, Request, Response } from "express";
import * as UserModel from "../models/userModel";

export const authRoutes = Router();

authRoutes.get("/login", (req: Request, res: Response) => {
  const flash = req.session.flash || null;
  req.session.flash = null; 
  res.render("login", { flash });
});

authRoutes.get("/registro", (req: Request, res: Response) => {
  const flash = req.session.flash || null;
  req.session.flash = null; 
  res.render("registro", { flash });
});

authRoutes.post("/registro", async (req: Request, res: Response) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha || senha.length < 6) {
    req.session.flash = "Dados inválidos. A senha precisa de no mínimo 6 caracteres.";
    return res.redirect("/registro");
  }

  try {
    await UserModel.registrar(nome, email, senha);
    req.session.flash = "Conta criada com sucesso!";
    res.redirect("/login");
  } catch (error: any) {
    req.session.flash = error.message || "Erro ao registrar usuário.";
    res.redirect("/registro");
  }
});

authRoutes.post("/login", async (req: Request, res: Response) => {
  const { email, senha } = req.body;

  try {
    const usuario = await UserModel.login(email, senha);

    if (!usuario) {
      req.session.flash = "E-mail ou senha incorretos.";
      return res.redirect("/login");
    }

    req.session.userId = usuario.id;
    req.session.userName = usuario.nome;
    res.redirect("/tarefas");
  } catch {
    req.session.flash = "Ocorreu um erro ao tentar fazer login.";
    res.redirect("/login");
  }
});

authRoutes.get("/logout", (req: Request, res: Response) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});
