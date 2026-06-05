import { Request, Response } from "express";
import prisma from "../config/prisma";

export async function listarPecas(req: Request, res: Response): Promise<void> {
  const aeronaveId = req.query.aeronaveId ? Number(req.query.aeronaveId) : undefined;

  const pecas = await prisma.peca.findMany({
    where: aeronaveId ? { aeronaveId } : undefined,
    include: { aeronave: { select: { modelo: true, codigo: true } } },
    orderBy: { createdAt: "desc" },
  });

  res.json(pecas);
}

export async function criarPeca(req: Request, res: Response): Promise<void> {
  const { nome, tipo, fornecedor, status, aeronaveId } = req.body;

  if (!nome || !tipo || !fornecedor || !status || !aeronaveId) {
    res.status(400).json({ erro: "Todos os campos são obrigatórios." });
    return;
  }

  const peca = await prisma.peca.create({
    data: { nome, tipo, fornecedor, status, aeronaveId: Number(aeronaveId) },
  });

  res.status(201).json(peca);
}

export async function atualizarPeca(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const { nome, tipo, fornecedor, status } = req.body;

  const peca = await prisma.peca.update({
    where: { id },
    data: { nome, tipo, fornecedor, status },
  });

  res.json(peca);
}

export async function deletarPeca(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  await prisma.peca.delete({ where: { id } });
  res.status(204).send();
}
