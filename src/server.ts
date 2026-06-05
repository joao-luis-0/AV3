import app from "./app";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 AeroCode rodando em http://localhost:${PORT}`);
  console.log(`📦 Ambiente: ${process.env.NODE_ENV ?? "development"}`);
  console.log(`🗄️  Banco: MySQL via Prisma ORM\n`);
});