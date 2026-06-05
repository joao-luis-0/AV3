import { Router } from "express";
import { listarPecas, criarPeca, atualizarPeca, deletarPeca } from "../controllers/peca.controller";
import { authMiddleware, apenasAdmin } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", listarPecas);
router.post("/", criarPeca);
router.put("/:id", atualizarPeca);
router.delete("/:id", apenasAdmin, deletarPeca);

export default router;
