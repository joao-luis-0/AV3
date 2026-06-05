import { Router, Request, Response } from "express";
import { metricas } from "../middlewares/metrics.middleware";

const router = Router();

// Retorna todas as métricas coletadas
router.get("/", (_req: Request, res: Response) => {
  res.json(metricas);
});

// Limpa as métricas
router.delete("/", (_req: Request, res: Response) => {
  metricas.length = 0;
  res.json({ mensagem: "Métricas limpas." });
});

export default router;