const express = require("express");
const router = express.Router();
const motoristaController = require("../controllers/motoristaController");

router.get("/", motoristaController.listar);
router.get("/:id", motoristaController.buscarPorId);
router.post("/", motoristaController.criar);
router.put("/:id", motoristaController.atualizar);
router.delete("/:id", motoristaController.deletar);

module.exports = router;
