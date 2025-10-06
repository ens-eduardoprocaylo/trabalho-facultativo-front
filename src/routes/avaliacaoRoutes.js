const express = require("express");
const router = express.Router();
const avaliacaoController = require("../controllers/avaliacaoController");

router.get("/", avaliacaoController.listar);
router.get("/:id", avaliacaoController.buscarPorId);
router.post("/", avaliacaoController.criar);
router.put("/:id", avaliacaoController.atualizar);
router.delete("/:id", avaliacaoController.deletar);

module.exports = router;
