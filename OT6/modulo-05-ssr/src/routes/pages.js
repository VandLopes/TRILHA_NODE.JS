const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("index", {
    title: "Home",
    empresa: "Sistema de Agendamento",
    message: "Este site foi criado para praticar SSR com Express e EJS.",
  });
});

router.get("/about", (req, res) => {
  res.render("about", {
    title: "Sobre",
    empresa: "Sistema de Agendamento",
    descricao:
      "Este site foi criado para praticar SSR com Express e EJS - about.",
  });
});

module.exports = router;
