const { Passageiro } = require("../models");

module.exports = {
  async listar(req, res) {
    try {
      const passageiros = await Passageiro.findAll();
      res.json(passageiros);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar passageiros" });
    }
  },

  async buscarPorId(req, res) {
    try {
      const passageiro = await Passageiro.findByPk(req.params.id);
      if (!passageiro) return res.status(404).json({ error: "Passageiro não encontrado" });
      res.json(passageiro);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar passageiro" });
    }
  },

  async criar(req, res) {
    try {
      const passageiro = await Passageiro.create(req.body);
      res.status(201).json(passageiro);
    } catch (error) {
      res.status(400).json({ error: "Erro ao criar passageiro" });
    }
  },

  async atualizar(req, res) {
    try {
      const passageiro = await Passageiro.findByPk(req.params.id);
      if (!passageiro) return res.status(404).json({ error: "Passageiro não encontrado" });

      await passageiro.update(req.body);
      res.json(passageiro);
    } catch (error) {
      res.status(400).json({ error: "Erro ao atualizar passageiro" });
    }
  },

  async deletar(req, res) {
    try {
      const passageiro = await Passageiro.findByPk(req.params.id);
      if (!passageiro) return res.status(404).json({ error: "Passageiro não encontrado" });

      await passageiro.destroy();
      res.json({ message: "Passageiro deletado com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar passageiro" });
    }
  }
};
