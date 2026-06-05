import { Router } from "express";
import { listarTestes, criarTeste, deletarTeste } from "../controllers/teste.controller";
import { authMiddleware, apenasAdmin } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", listarTestes);
router.post("/", criarTeste);
router.delete("/:id", apenasAdmin, deletarTeste);

export default router;
