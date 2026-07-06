const logger = require("../services/logger");

function configureSocket(io) {
  io.on("connection", (socket) => {
    logger.info(`Novo cliente conectado ao chat: ${socket.id}`);

    socket.on("chat message", (payload) => {
      const message = {
        name: payload.name,
        message: payload.message,
        hour: new Date().toLocaleTimeString("pt-BR"),
      };

      logger.info(`Chat: ${message.name} - ${message.message}`);
      io.emit("chat message", message);
    });

    socket.on("disconnect", () => {
      logger.info(`Cliente desconectado do chat: ${socket.id}`);
    });
  });
}

module.exports = { configureSocket };
