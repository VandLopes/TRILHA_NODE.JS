const express = require("express");
const router = express.Router();
const pool = require("../db");

function validarUsuario(nome, email) {
  const errors = [];

  if (!nome || nome.trim().length < 2) {
    errors.push("Nome é obrigatório e deve ter pelo menos 2 caracteres.");
  }

  if (!email || !email.includes("@")) {
    errors.push("E-mail inválido.");
  }

  return errors;
}

router.get("/", async (req, res) => {
  try {
    const [usuarios] = await pool.query(
      "SELECT * FROM modulo05.usuarios ORDER BY id DESC",
    );

    res.render("usuarios", {
      title: "Usuários",
      usuarios,
      error: null,
    });
  } catch (err) {
    res.status(500).render("error", {
      title: "Erro",
      message: err.message,
    });
  }
});

router.get("/novo", (req, res) => {
  res.render("usuario-form", {
    title: "Cadastrar usuário",
    values: {},
    errors: [],
  });
});

router.post("/", async (req, res) => {
  const { nome, email, senha } = req.body;
  const errors = validarUsuario(nome, email);

  if (!senha || senha.length < 6) {
    errors.push("A senha deve ter pelo menos 6 caracteres.");
  }

  if (errors.length > 0) {
    return res.status(400).render("usuario-form", {
      title: "Cadastrar usuário",
      values: { nome, email },
      errors,
    });
  }

  try {
    await pool.execute(
      "INSERT INTO modulo05.usuarios (nome, email, senha, role) VALUES (?, ?, ?, ?)",
      [nome.trim(), email.trim(), senha, "viewer"],
    );

    res.redirect("/usuarios");
  } catch (err) {
    res.status(500).render("usuario-form", {
      title: "Cadastrar usuário",
      values: { nome, email },
      errors: [err.message],
    });
  }
});

module.exports = router;
