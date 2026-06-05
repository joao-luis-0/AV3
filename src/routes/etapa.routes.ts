import { Router } from "express";
import { listarEtapas, criarEtapa, atualizarStatusEtapa, deletarEtapa } from "../controllers/etapa.controller";
import { authMiddleware, apenasAdmin } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", listarEtapas);
router.post("/", criarEtapa);
router.patch("/:id/status", atualizarStatusEtapa);
router.delete("/:id", apenasAdmin, deletarEtapa);

export default router;
