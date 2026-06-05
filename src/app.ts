import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";

import authRoutes from "./routes/auth.routes";
import aeronaveRoutes from "./routes/aeronave.routes";
import pecaRoutes from "./routes/peca.routes";
import etapaRoutes from "./routes/etapa.routes";
import testeRoutes from "./routes/teste.routes";
import metricsRoutes from "./routes/metrics.routes";
import { metricsMiddleware } from "./middlewares/metrics.middleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de métricas — registra todas as requisições
app.use(metricsMiddleware);

// Servir front-end
app.use(express.static(path.join(__dirname, "../public")));

// Rotas da API
app.use("/api/auth", authRoutes);
app.use("/api/aeronaves", aeronaveRoutes);
app.use("/api/pecas", pecaRoutes);
app.use("/api/etapas", etapaRoutes);
app.use("/api/testes", testeRoutes);
app.use("/api/metrics", metricsRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Rotas do front-end
app.get("/dashboard", (_req, res) => {
  res.sendFile(path.join(__dirname, "../public/dashboard.html"));
});
app.get("/pecas", (_req, res) => {
  res.sendFile(path.join(__dirname, "../public/pecas.html"));
});
app.get("/etapas", (_req, res) => {
  res.sendFile(path.join(__dirname, "../public/etapas.html"));
});
app.get("/testes", (_req, res) => {
  res.sendFile(path.join(__dirname, "../public/testes.html"));
});
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "../public/login.html"));
});

export default app;