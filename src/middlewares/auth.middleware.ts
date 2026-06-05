import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  usuario?: {
    id: number;
    usuario: string;
    nivelPermissao: string;
  };
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ erro: "Token não fornecido." });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      id: number;
      usuario: string;
      nivelPermissao: string;
    };
    req.usuario = decoded;
    next();
  } catch {
    res.status(401).json({ erro: "Token inválido ou expirado." });
  }
}

export function apenasAdmin(req: AuthRequest, res: Response, next: NextFunction): void {
  if (req.usuario?.nivelPermissao === "ADMINISTRADOR") {
    next();
  } else {
    res.status(403).json({ erro: "Acesso restrito a administradores." });
  }
}

export function semOperador(req: AuthRequest, res: Response, next: NextFunction): void {
  if (req.usuario?.nivelPermissao !== "OPERADOR") {
    next();
  } else {
    res.status(403).json({ erro: "Operadores não têm permissão para esta ação." });
  }
}
