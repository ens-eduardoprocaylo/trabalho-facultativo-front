const express = require("express");
const router = express.Router();
const passageiroController = require("../controllers/passageiroController");

router.get("/", passageiroController.listar);
router.get("/:id", passageiroController.buscarPorId);
router.post("/", passageiroController.criar);
router.put("/:id", passageiroController.atualizar);
router.delete("/:id", passageiroController.deletar);

module.exports = router;
