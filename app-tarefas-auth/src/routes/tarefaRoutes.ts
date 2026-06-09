import { Router, Request, Response, NextFunction } from "express";
import * as TarefaModel from "../models/tarefaModel";

export const tarefaRoutes = Router();

const checarAutenticacao = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session.userId) {
    req.session.flash = "Acesso negado. Por favor, faça login primeiro.";
    return res.redirect("/login");
  }
  next();
};

tarefaRoutes.get("/tarefas", checarAutenticacao, async (req: Request, res: Response) => {
  const userId = req.session.userId!;
  const nome = req.session.userName!;
  const flash = req.session.flash || null;
  req.session.flash = null; 

  const tarefas = await TarefaModel.listarPorUsuario(userId);
  res.render("tarefas", { nome, tarefas, flash });
});

tarefaRoutes.post("/tarefas", checarAutenticacao, async (req: Request, res: Response) => {
  const userId = req.session.userId!;
  const { texto } = req.body;

  if (!texto || texto.trim() === "") {
    req.session.flash = "O texto da tarefa não pode estar vazio.";
    return res.redirect("/tarefas");
  }

  await TarefaModel.adicionar(userId, texto);
  req.session.flash = "Tarefa adicionada!";
  res.redirect("/tarefas");
});

tarefaRoutes.post("/tarefas/:id/concluir", checarAutenticacao, async (req: Request<{ id: string }>, res: Response) => {
  const userId = req.session.userId!;
  const idTarefa = parseInt(req.params.id, 10);

  await TarefaModel.concluir(idTarefa, userId);
  res.redirect("/tarefas");
});

tarefaRoutes.post("/tarefas/:id/remover", checarAutenticacao, async (req: Request<{ id: string }>, res: Response) => {
  const userId = req.session.userId!;
  const idTarefa = parseInt(req.params.id, 10);

  await TarefaModel.remover(idTarefa, userId);
  req.session.flash = "Tarefa removida.";
  res.redirect("/tarefas");
});