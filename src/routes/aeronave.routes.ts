import { Router } from "express";
import {
  listarAeronaves,
  buscarAeronave,
  criarAeronave,
  atualizarAeronave,
  deletarAeronave,
  gerarRelatorio,
} from "../controllers/aeronave.controller";
import { authMiddleware, semOperador, apenasAdmin } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", listarAeronaves);
router.get("/:id", buscarAeronave);
router.get("/:id/relatorio", semOperador, gerarRelatorio);
router.post("/", semOperador, criarAeronave);
router.put("/:id", semOperador, atualizarAeronave);
router.delete("/:id", apenasAdmin, deletarAeronave);

export default router;
