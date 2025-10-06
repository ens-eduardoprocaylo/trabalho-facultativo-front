const express = require("express");
const router = express.Router();
const pagamentoController = require("../controllers/pagamentoController");

router.get("/", pagamentoController.listar);
router.get("/:id", pagamentoController.buscarPorId);
router.post("/", pagamentoController.criar);
router.put("/:id", pagamentoController.atualizar);
router.delete("/:id", pagamentoController.deletar);

module.exports = router;
