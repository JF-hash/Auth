import { readFile, writeFile } from "fs/promises";
import bcrypt from "bcrypt";
import { Role } from "../types/role";

export interface User {
  id: number;
  nome: string;
  email: string;
  senha: string;
  role: Role;
}

const ARQUIVO = "dados/usuarios.json";
const SALT_ROUNDS = 10;

export async function carregar(): Promise<User[]> {
  try {
    const dados = await readFile(ARQUIVO, "utf-8");
    return JSON.parse(dados);
  } catch {
    await writeFile(ARQUIVO, "[]");
    return [];
  }
}

async function salvar(users: User[]): Promise<void> {
  await writeFile(ARQUIVO, JSON.stringify(users, null, 2));
}

export async function buscarPorEmail(
  email: string
): Promise<User | undefined> {
  const users = await carregar();

  return users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
}

export async function buscarPorId(
  id: number
): Promise<User | undefined> {
  const users = await carregar();

  return users.find((u) => u.id === id);
}

export async function listarUsuarios(): Promise<User[]> {
  return await carregar();
}

export async function registrar(
  nome: string,
  email: string,
  senhaTexto: string
): Promise<User> {
  const users = await carregar();

  const jaExiste = users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );

  if (jaExiste) {
    throw new Error("Este e-mail já está cadastrado.");
  }

  const hashSenha = await bcrypt.hash(
    senhaTexto,
    SALT_ROUNDS
  );

  const novoUsuario: User = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
    senha: hashSenha,
    role: users.length === 0 ? Role.ADMIN : Role.USER,
  };
  users.push(novoUsuario);
  await salvar(users);

  return novoUsuario;
}

export async function login(
  email: string,
  senhaTexto: string
): Promise<User | null> {
  const usuario = await buscarPorEmail(email);

  if (!usuario) {
    return null;
  }

  const senhaValida = await bcrypt.compare(
    senhaTexto,
    usuario.senha
  );

  if (!senhaValida) {
    return null;
  }

  return usuario;
}