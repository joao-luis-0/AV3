import { Request, Response } from "express";
import prisma from "../config/prisma";

export async function listarTestes(req: Request, res: Response): Promise<void> {
  const aeronaveId = req.query.aeronaveId ? Number(req.query.aeronaveId) : undefined;

  const testes = await prisma.teste.findMany({
    where: aeronaveId ? { aeronaveId } : undefined,
    include: { aeronave: { select: { modelo: true, codigo: true } } },
    orderBy: { createdAt: "desc" },
  });

  res.json(testes);
}

export async function criarTeste(req: Request, res: Response): Promise<void> {
  const { tipo, resultado, aeronaveId } = req.body;

  if (!tipo || !resultado || !aeronaveId) {
    res.status(400).json({ erro: "Todos os campos são obrigatórios." });
    return;
  }

  const teste = await prisma.teste.create({
    data: { tipo, resultado, aeronaveId: Number(aeronaveId) },
  });

  res.status(201).json(teste);
}

export async function deletarTeste(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  await prisma.teste.delete({ where: { id } });
  res.status(204).send();
}
