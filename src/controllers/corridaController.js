const { Corrida } = require("../models");

module.exports = {
  async listar(req, res) {
    try {
      const corridas = await Corrida.findAll();
      res.json(corridas);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar corridas" });
    }
  },

  async buscarPorId(req, res) {
    try {
      const corrida = await Corrida.findByPk(req.params.id);
      if (!corrida) return res.status(404).json({ error: "Corrida não encontrada" });
      res.json(corrida);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar corrida" });
    }
  },

  async criar(req, res) {
    try {
      const corrida = await Corrida.create(req.body);
      res.status(201).json(corrida);
    } catch (error) {
      res.status(400).json({ error: "Erro ao criar corrida" });
    }
  },

  async atualizar(req, res) {
    try {
      const corrida = await Corrida.findByPk(req.params.id);
      if (!corrida) return res.status(404).json({ error: "Corrida não encontrada" });

      await corrida.update(req.body);
      res.json(corrida);
    } catch (error) {
      res.status(400).json({ error: "Erro ao atualizar corrida" });
    }
  },

  async deletar(req, res) {
    try {
      const corrida = await Corrida.findByPk(req.params.id);
      if (!corrida) return res.status(404).json({ error: "Corrida não encontrada" });

      await corrida.destroy();
      res.json({ message: "Corrida deletada com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar corrida" });
    }
  }
};
