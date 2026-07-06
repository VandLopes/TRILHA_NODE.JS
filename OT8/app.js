const express = require("express");
const dotenv = require("dotenv");
const swaggerUi = require("swagger-ui-express");
const usuarioRoutes = require("./routes/usuarioRoutes");
const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/errorHandler");
const swaggerDocument = require("./swagger.json");

dotenv.config();

const app = express();
app.use(express.json());
app.use(logger);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/api", usuarioRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
