const express = require("express");
const router = express.Router();
const corridaController = require("../controllers/corridaController");

router.get("/", corridaController.listar);
router.get("/:id", corridaController.buscarPorId);
router.post("/", corridaController.criar);
router.put("/:id", corridaController.atualizar);
router.delete("/:id", corridaController.deletar);

module.exports = router;
