import { Request, Response, NextFunction } from "express";

interface MetricaRequisicao {
  rota: string;
  metodo: string;
  latencia: number;
  tempoProcessamento: number;
  tempoResposta: number;
  timestamp: string;
  statusCode: number;
}

// Armazena as métricas em memória
export const metricas: MetricaRequisicao[] = [];

export function metricsMiddleware(req: Request, res: Response, next: NextFunction): void {
  // Momento que o cliente enviou a requisição (início do tempo de resposta)
  const inicioResposta = Date.now();

  // Simula latência de rede (tempo até chegar no servidor)
  // Em ambiente local é ~0ms, então simulamos com base no tempo de parsing
  const inicioProcessamento = process.hrtime.bigint();

  res.on("finish", () => {
    // Fim do tempo de resposta
    const fimResposta = Date.now();

    // Tempo de processamento em ms (alta precisão)
    const fimProcessamento = process.hrtime.bigint();
    const tempoProcessamento = Number(fimProcessamento - inicioProcessamento) / 1_000_000;

    // Tempo de resposta total
    const tempoResposta = fimResposta - inicioResposta;

    // Latência = tempo de resposta - tempo de processamento
    const latencia = Math.max(0, tempoResposta - tempoProcessamento);

    // Ignora rotas de métricas e estáticos
    if (req.path.startsWith("/api/metrics") || !req.path.startsWith("/api")) {
      return;
    }

    const metrica: MetricaRequisicao = {
      rota: req.path,
      metodo: req.method,
      latencia: parseFloat(latencia.toFixed(2)),
      tempoProcessamento: parseFloat(tempoProcessamento.toFixed(2)),
      tempoResposta: parseFloat(tempoResposta.toFixed(2)),
      timestamp: new Date().toISOString(),
      statusCode: res.statusCode,
    };

    metricas.push(metrica);
  });

  next();
}