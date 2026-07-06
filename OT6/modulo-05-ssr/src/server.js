const express = require("express");
const path = require("path");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { randomBytes } = require("crypto");
require("dotenv").config();

const pool = require("./db");
const authRoutes = require("./routes/auth");
const { authenticateToken, authorizeRoles } = require("./middleware/auth");

const app = express();
const PORT = Number(process.env.APP_PORT || 3000);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: "segredo-session",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(
  cors({
    origin: "https://meudominio.com",
    credentials: true,
  }),
);

app.get("/", (req, res) => {
  res.render("home", {
    title: "Login Simulado",
    user: req.session.user || null,
  });
});

app.use("/auth", authRoutes);

app.get(
  "/dashboard",
  authenticateToken,
  authorizeRoles("admin", "editor"),
  (req, res) => {
    res.render("dashboard", {
      title: "Dashboard",
      user: req.user,
    });
  },
);

app.get("/admin", authenticateToken, authorizeRoles("admin"), (req, res) => {
  res.render("admin", {
    title: "Área Admin",
    user: req.user,
  });
});

app.get("/protected", authenticateToken, (req, res) => {
  res.json({ message: "Rota protegida", user: req.user });
});

async function initializeDatabase() {
  try {
    await pool.query("CREATE DATABASE IF NOT EXISTS modulo05");
    await pool.query(`
      CREATE TABLE IF NOT EXISTS modulo05.usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        senha VARCHAR(100) NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'viewer',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const [rows] = await pool.query(
      "SELECT COUNT(*) AS total FROM modulo05.usuarios",
    );
    if (rows[0].total === 0) {
      await pool.query(
        "INSERT INTO modulo05.usuarios (nome, email, senha, role) VALUES (?, ?, ?, ?)",
        ["Admin Demo", "admin@demo.com", "123456", "admin"],
      );
      await pool.query(
        "INSERT INTO modulo05.usuarios (nome, email, senha, role) VALUES (?, ?, ?, ?)",
        ["Editor Demo", "editor@demo.com", "123456", "editor"],
      );
      await pool.query(
        "INSERT INTO modulo05.usuarios (nome, email, senha, role) VALUES (?, ?, ?, ?)",
        ["Viewer Demo", "viewer@demo.com", "123456", "viewer"],
      );
    }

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
