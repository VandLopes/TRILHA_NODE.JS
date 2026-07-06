const express = require("express");
const apiController = require("../controllers/apiController");

const router = express.Router();

// Rotas da API com responsabilidade isolada no controller.
router.get("/users", apiController.getUsers);
router.get("/worker", apiController.runWorkerTask);
router.get("/system", apiController.getSystemInfo);

module.exports = router;
