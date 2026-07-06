const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const logger = require("./services/logger");
const apiRoutes = require("./routes/api");
const apiController = require("./controllers/apiController");
const { configureSocket } = require("./socket/socket");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Middlewares de entrada para parsear JSON e dados de formulário.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging de todas as requisições para fins didáticos.
app.use((req, res, next) => {
  logger.info(`Requisição recebida: ${req.method} ${req.url}`);
  next();
});

// Servindo arquivos estáticos do frontend.
app.use(express.static(path.join(__dirname, "public")));

// Rotas da API.
app.use("/api", apiRoutes);

// Rotas públicas exigidas pelo projeto.
app.get("/worker", apiController.runWorkerTask);
app.get("/system", apiController.getSystemInfo);

// Páginas principais.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/chat", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "chat.html"));
});

// Configuração do Socket.IO para o chat em tempo real.
configureSocket(io);

// Tratamento de erros global.
app.use((err, req, res, next) => {
  logger.error(`Erro não tratado: ${err.message}`);
  res.status(500).json({ error: "Erro interno do servidor" });
});

function startServer(port = process.env.PORT || 3000) {
  server.listen(port, () => {
    logger.info(`Servidor iniciado na porta ${port}`);
    console.log(`Node Advanced Lab rodando em http://localhost:${port}`);
  });
  return server;
}

if (require.main === module) {
  startServer();
}

module.exports = { app, server, startServer };
