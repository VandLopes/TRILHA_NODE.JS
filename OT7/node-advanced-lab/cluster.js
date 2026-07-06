const cluster = require("cluster");
const os = require("os");
const logger = require("./services/logger");

if (cluster.isPrimary) {
  const totalWorkers = os.cpus().length;
  logger.info(`Cluster iniciando com ${totalWorkers} workers`);

  for (let index = 0; index < totalWorkers; index += 1) {
    cluster.fork();
  }

  cluster.on("fork", (worker) => {
    console.log(`Worker iniciado - PID ${worker.process.pid}`);
    logger.info(`Worker iniciado - PID ${worker.process.pid}`);
  });

  cluster.on("exit", (worker, code, signal) => {
    console.log(
      `Worker finalizado - PID ${worker.process.pid}. Código: ${code}. Sinal: ${signal}`,
    );
    logger.warn(`Worker finalizado - PID ${worker.process.pid}`);
    const newWorker = cluster.fork();
    console.log(`Novo worker criado - PID ${newWorker.process.pid}`);
    logger.info(`Novo worker criado - PID ${newWorker.process.pid}`);
  });
} else {
  const { startServer } = require("./server");
  const port = Number(process.env.PORT || 3000) + cluster.worker.id;
  startServer(port);
}
