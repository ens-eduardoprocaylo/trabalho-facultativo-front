const { Motorista } = require("../models");

module.exports = {
  async listar(req, res) {
    try {
      const motoristas = await Motorista.findAll();
      res.json(motoristas);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar motoristas" });
    }
  },

  async buscarPorId(req, res) {
    try {
      const motorista = await Motorista.findByPk(req.params.id);
      if (!motorista) return res.status(404).json({ error: "Motorista não encontrado" });
      res.json(motorista);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar motorista" });
    }
  },

  async criar(req, res) {
    try {
      const motorista = await Motorista.create(req.body);
      res.status(201).json(motorista);
    } catch (error) {
      res.status(400).json({ error: "Erro ao criar motorista" });
    }
  },

  async atualizar(req, res) {
    try {
      const motorista = await Motorista.findByPk(req.params.id);
      if (!motorista) return res.status(404).json({ error: "Motorista não encontrado" });

      await motorista.update(req.body);
      res.json(motorista);
    } catch (error) {
      res.status(400).json({ error: "Erro ao atualizar motorista" });
    }
  },

  async deletar(req, res) {
    try {
      const motorista = await Motorista.findByPk(req.params.id);
      if (!motorista) return res.status(404).json({ error: "Motorista não encontrado" });

      await motorista.destroy();
      res.json({ message: "Motorista deletado com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar motorista" });
    }
  }
};
