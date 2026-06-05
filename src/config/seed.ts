import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed...");

  const senhaHash = await bcrypt.hash("123", 10);

  await prisma.funcionario.upsert({
    where: { usuario: "admin" },
    update: {},
    create: {
      nome: "Admin",
      telefone: "1111",
      endereco: "Rua A",
      usuario: "admin",
      senha: senhaHash,
      nivelPermissao: "ADMINISTRADOR",
    },
  });

  await prisma.funcionario.upsert({
    where: { usuario: "eng" },
    update: {},
    create: {
      nome: "Eng",
      telefone: "2222",
      endereco: "Rua B",
      usuario: "eng",
      senha: senhaHash,
      nivelPermissao: "ENGENHEIRO",
    },
  });

  await prisma.funcionario.upsert({
    where: { usuario: "op" },
    update: {},
    create: {
      nome: "Op",
      telefone: "3333",
      endereco: "Rua C",
      usuario: "op",
      senha: senhaHash,
      nivelPermissao: "OPERADOR",
    },
  });

  console.log("✅ Funcionários criados");

  const aeronave = await prisma.aeronave.upsert({
    where: { codigo: "A001" },
    update: {},
    create: {
      codigo: "A001",
      modelo: "Embraer 195",
      tipo: "COMERCIAL",
      capacidade: 120,
      alcance: 4500,
    },
  });

  console.log("✅ Aeronave criada");

  const pecasCount = await prisma.peca.count({ where: { aeronaveId: aeronave.id } });
  if (pecasCount === 0) {
    await prisma.peca.createMany({
      data: [
        { nome: "Motor Rolls-Royce AE 3007", tipo: "IMPORTADA", fornecedor: "Rolls-Royce", status: "PRONTA", aeronaveId: aeronave.id },
        { nome: "Trem de Pouso Principal", tipo: "NACIONAL", fornecedor: "Embraer", status: "EM_PRODUCAO", aeronaveId: aeronave.id },
      ],
    });
    console.log("✅ Peças criadas");
  }

  const etapasCount = await prisma.etapa.count({ where: { aeronaveId: aeronave.id } });
  if (etapasCount === 0) {
    await prisma.etapa.createMany({
      data: [
        { nome: "Montagem da Fuselagem", prazo: 30, ordem: 1, aeronaveId: aeronave.id },
        { nome: "Instalação de Sistemas Elétricos", prazo: 15, ordem: 2, aeronaveId: aeronave.id },
        { nome: "Pintura e Acabamento", prazo: 10, ordem: 3, aeronaveId: aeronave.id },
      ],
    });
    console.log("✅ Etapas criadas");
  }

  const testesCount = await prisma.teste.count({ where: { aeronaveId: aeronave.id } });
  if (testesCount === 0) {
    await prisma.teste.createMany({
      data: [
        { tipo: "ELETRICO", resultado: "APROVADO", aeronaveId: aeronave.id },
        { tipo: "HIDRAULICO", resultado: "APROVADO", aeronaveId: aeronave.id },
      ],
    });
    console.log("✅ Testes criados");
  }

  console.log("\n🚀 Seed concluído!");
}

main()
  .catch((e) => { console.error("❌ Erro:", e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
