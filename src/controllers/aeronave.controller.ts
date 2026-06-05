import { Request, Response } from "express";
import prisma from "../config/prisma";

export async function listarAeronaves(req: Request, res: Response): Promise<void> {
  const q = req.query.q as string | undefined;

  const aeronaves = await prisma.aeronave.findMany({
    where: q ? { modelo: { contains: q } } : undefined,
    include: { pecas: true, etapas: true, testes: true },
    orderBy: { createdAt: "desc" },
  });

  res.json(aeronaves);
}

export async function buscarAeronave(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  const aeronave = await prisma.aeronave.findUnique({
    where: { id },
    include: { pecas: true, etapas: true, testes: true },
  });

  if (!aeronave) {
    res.status(404).json({ erro: "Aeronave não encontrada." });
    return;
  }

  res.json(aeronave);
}

export async function criarAeronave(req: Request, res: Response): Promise<void> {
  const { codigo, modelo, tipo, capacidade, alcance } = req.body;

  if (!codigo || !modelo || !tipo || !capacidade || !alcance) {
    res.status(400).json({ erro: "Todos os campos são obrigatórios." });
    return;
  }

  const existe = await prisma.aeronave.findUnique({ where: { codigo } });
  if (existe) {
    res.status(409).json({ erro: "Já existe uma aeronave com esse código." });
    return;
  }

  const aeronave = await prisma.aeronave.create({
    data: { codigo, modelo, tipo, capacidade: Number(capacidade), alcance: Number(alcance) },
  });

  res.status(201).json(aeronave);
}

export async function atualizarAeronave(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  const { modelo, tipo, capacidade, alcance } = req.body;

  const aeronave = await prisma.aeronave.update({
    where: { id },
    data: { modelo, tipo, capacidade: Number(capacidade), alcance: Number(alcance) },
  });

  res.json(aeronave);
}

export async function deletarAeronave(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  await prisma.aeronave.delete({ where: { id } });

  res.status(204).send();
}

export async function gerarRelatorio(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  const aeronave = await prisma.aeronave.findUnique({
    where: { id },
    include: { pecas: true, etapas: true, testes: true },
  });

  if (!aeronave) {
    res.status(404).json({ erro: "Aeronave não encontrada." });
    return;
  }

  let conteudo = "=== RELATÓRIO FINAL ===\n\n";
  conteudo += `Código: ${aeronave.codigo}\n`;
  conteudo += `Modelo: ${aeronave.modelo}\n`;
  conteudo += `Tipo: ${aeronave.tipo}\n`;
  conteudo += `Capacidade: ${aeronave.capacidade}\n`;
  conteudo += `Alcance: ${aeronave.alcance} km\n\n`;

  conteudo += "Peças:\n";
  aeronave.pecas.forEach((p: { nome: string; status: string }, i: number) => {
    conteudo += `${i + 1}. ${p.nome} - ${p.status}\n`;
  });

  conteudo += "\nEtapas:\n";
  aeronave.etapas.forEach((e: { nome: string; status: string }, i: number) => {
    conteudo += `${i + 1}. ${e.nome} - ${e.status}\n`;
  });

  conteudo += "\nTestes:\n";
  aeronave.testes.forEach((t: { tipo: string; resultado: string }, i: number) => {
    conteudo += `${i + 1}. ${t.tipo} - ${t.resultado}\n`;
  });

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="relatorio_${aeronave.codigo}.txt"`);
  res.send(conteudo);
}
