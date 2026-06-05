import { Request, Response } from "express";
import prisma from "../config/prisma";

export async function listarEtapas(req: Request, res: Response): Promise<void> {
  const aeronaveId = req.query.aeronaveId ? Number(req.query.aeronaveId) : undefined;

  const etapas = await prisma.etapa.findMany({
    where: aeronaveId ? { aeronaveId } : undefined,
    include: { aeronave: { select: { modelo: true, codigo: true } } },
    orderBy: { ordem: "asc" },
  });

  res.json(etapas);
}

export async function criarEtapa(req: Request, res: Response): Promise<void> {
  const { nome, prazo, aeronaveId } = req.body;

  if (!nome || !aeronaveId) {
    res.status(400).json({ erro: "Nome e aeronave são obrigatórios." });
    return;
  }

  // Calcula a próxima ordem automaticamente
  const ultima = await prisma.etapa.findFirst({
    where: { aeronaveId: Number(aeronaveId) },
    orderBy: { ordem: "desc" },
  });

  const ordem = ultima ? ultima.ordem + 1 : 1;

  const etapa = await prisma.etapa.create({
    data: {
      nome,
      prazo: Number(prazo) || 7,
      ordem,
      status: "PENDENTE",
      aeronaveId: Number(aeronaveId),
    },
  });

  res.status(201).json(etapa);
}

export async function atualizarStatusEtapa(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const { status } = req.body;

  // Valida ordem sequencial
  const etapa = await prisma.etapa.findUnique({ where: { id } });

  if (!etapa) {
    res.status(404).json({ erro: "Etapa não encontrada." });
    return;
  }

  if (status === "ANDAMENTO" || status === "CONCLUIDA") {
    if (etapa.ordem > 1) {
      const anterior = await prisma.etapa.findFirst({
        where: { aeronaveId: etapa.aeronaveId, ordem: etapa.ordem - 1 },
      });

      if (anterior && anterior.status !== "CONCLUIDA") {
        res.status(400).json({ erro: "Finalize a etapa anterior primeiro!" });
        return;
      }
    }
  }

  const atualizada = await prisma.etapa.update({
    where: { id },
    data: { status },
  });

  res.json(atualizada);
}

export async function deletarEtapa(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  await prisma.etapa.delete({ where: { id } });
  res.status(204).send();
}
