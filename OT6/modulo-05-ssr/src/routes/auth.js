const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const pool = require("../db");
const { randomBytes } = require("crypto");

function gerarTokenCSRF(req) {
  if (!req.session.csrfToken) {
    req.session.csrfToken = randomBytes(32).toString("hex");
  }
  return req.session.csrfToken;
}

router.get("/login", (req, res) => {
  res.render("login", {
    title: "Login",
    error: null,
    csrfToken: gerarTokenCSRF(req),
  });
});

router.post("/login", async (req, res) => {
  const { email, password, csrfToken } = req.body;

  if (!csrfToken || csrfToken !== req.session.csrfToken) {
    return res.status(403).render("login", {
      title: "Login",
      error: "Token CSRF inválido.",
      csrfToken: gerarTokenCSRF(req),
    });
  }

  try {
    const [rows] = await pool.execute(
      "SELECT id, nome, email, role FROM modulo05.usuarios WHERE email = ? AND senha = ? LIMIT 1",
      [email, password],
    );

    if (rows.length === 0) {
      return res.status(401).render("login", {
        title: "Login",
        error: "Credenciais inválidas.",
        csrfToken: gerarTokenCSRF(req),
      });
    }

    const user = rows[0];
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || "segredo",
      { expiresIn: "1h" },
    );

    req.session.user = { id: user.id, nome: user.nome, role: user.role };
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    res.redirect("/dashboard");
  } catch (error) {
    res.status(500).render("error", { title: "Erro", message: error.message });
  }
});

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("token");
    res.redirect("/auth/login");
  });
});

module.exports = router;
