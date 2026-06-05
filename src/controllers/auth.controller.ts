import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma";

export async function login(req: Request, res: Response): Promise<void> {
  const { usuario, senha } = req.body;

  if (!usuario || !senha) {
    res.status(400).json({ erro: "Usuário e senha são obrigatórios." });
    return;
  }

  const func = await prisma.funcionario.findUnique({ where: { usuario } });

  if (!func) {
    res.status(401).json({ erro: "Usuário ou senha inválidos." });
    return;
  }

  const senhaValida = await bcrypt.compare(senha, func.senha);

  if (!senhaValida) {
    res.status(401).json({ erro: "Usuário ou senha inválidos." });
    return;
  }

  const token = jwt.sign(
    { id: func.id, usuario: func.usuario, nivelPermissao: func.nivelPermissao },
    process.env.JWT_SECRET as string,
    { expiresIn: "8h" }
  );

  res.json({
    token,
    usuario: {
      id: func.id,
      nome: func.nome,
      usuario: func.usuario,
      nivelPermissao: func.nivelPermissao,
    },
  });
}
