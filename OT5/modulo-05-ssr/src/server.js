const express = require("express");
const path = require("path");
const layouts = require("express-ejs-layouts");
require("dotenv").config();

const pool = require("./db");
const pagesRoutes = require("./routes/pages");
const usuariosRoutes = require("./routes/usuarios");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(layouts);
app.set("layout", "layouts/main");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/static", express.static(path.join(__dirname, "public")));

app.use(async (req, res, next) => {
  try {
    const [usuariosMenu] = await pool.query(
      "SELECT id, nome FROM usuarios ORDER BY id DESC LIMIT 5",
    );
    res.locals.menuUsuarios = usuariosMenu;
    res.locals.empresa = "Sistema de Agendamento";
    next();
  } catch (error) {
    res.locals.menuUsuarios = [];
    res.locals.empresa = "Sistema de Agendamento";
    next();
  }
});

app.use("/", pagesRoutes);
app.use("/usuarios", usuariosRoutes);

async function initializeDatabase() {
  try {
    await pool.query("CREATE DATABASE IF NOT EXISTS modulo05");
    await pool.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("Tabela usuarios pronta para uso.");
  } catch (error) {
    console.error("Erro ao preparar o banco de dados:", error.message);
  }
}

initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
});
