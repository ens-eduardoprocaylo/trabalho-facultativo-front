const { Avaliacao } = require("../models");

module.exports = {
  async listar(req, res) {
    try {
      const avaliacoes = await Avaliacao.findAll();
      res.json(avaliacoes);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar avaliações" });
    }
  },

  async buscarPorId(req, res) {
    try {
      const avaliacao = await Avaliacao.findByPk(req.params.id);
      if (!avaliacao) return res.status(404).json({ error: "Avaliação não encontrada" });
      res.json(avaliacao);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar avaliação" });
    }
  },

  async criar(req, res) {
    try {
      const avaliacao = await Avaliacao.create(req.body);
      res.status(201).json(avaliacao);
    } catch (error) {
      res.status(400).json({ error: "Erro ao criar avaliação" });
    }
  },

  async atualizar(req, res) {
    try {
      const avaliacao = await Avaliacao.findByPk(req.params.id);
      if (!avaliacao) return res.status(404).json({ error: "Avaliação não encontrada" });

      await avaliacao.update(req.body);
      res.json(avaliacao);
    } catch (error) {
      res.status(400).json({ error: "Erro ao atualizar avaliação" });
    }
  },

  async deletar(req, res) {
    try {
      const avaliacao = await Avaliacao.findByPk(req.params.id);
      if (!avaliacao) return res.status(404).json({ error: "Avaliação não encontrada" });

      await avaliacao.destroy();
      res.json({ message: "Avaliação deletada com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar avaliação" });
    }
  }
};
