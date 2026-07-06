const { fetchUsers } = require("../services/apiService");
const logger = require("../services/logger");
const {
  getSystemInfo: getSystemInfoFromChild,
} = require("../child/systemInfo");
const { Worker } = require("worker_threads");
const path = require("path");

async function getUsers(req, res) {
  try {
    logger.info("Controller: recebida solicitação de usuários");
    const users = await fetchUsers();
    res.json(users);
  } catch (error) {
    logger.error(`Erro ao buscar usuários: ${error.message}`);
    res.status(500).json({ error: "Falha ao carregar usuários" });
  }
}

function runWorkerTask(req, res) {
  const startTime = Date.now();
  logger.info("Worker iniciado");

  const worker = new Worker(
    path.join(__dirname, "..", "workers", "heavyTask.js"),
  );

  worker.postMessage({ limit: 180000 });

  worker.on("message", (message) => {
    const duration = Date.now() - startTime;
    logger.info(`Worker finalizado em ${duration}ms`);
    res.json({
      message: "Tarefa concluída com worker thread",
      primeCount: message.primeCount,
      durationMs: duration,
      result: message.result,
    });
  });

  worker.on("error", (error) => {
    logger.error(`Erro no worker: ${error.message}`);
    res.status(500).json({ error: "Falha na execução do worker" });
  });
}

async function getSystemInfo(req, res) {
  try {
    logger.info("Executando child process para coletar informações do sistema");
    const output = await getSystemInfoFromChild();
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8" /><title>Informações do Sistema</title><style>body{font-family:Arial,sans-serif;padding:24px;background:#111;color:#f5f5f5;}pre{background:#1f1f1f;padding:16px;border-radius:8px;overflow:auto;}</style></head><body><h1>Informações do Sistema</h1><pre>${output}</pre></body></html>`;
    res.type("html").send(html);
  } catch (error) {
    logger.error(`Erro no child process: ${error.message}`);
    res.status(500).send("<h1>Erro ao obter informações do sistema</h1>");
  }
}

module.exports = { getUsers, runWorkerTask, getSystemInfo };
