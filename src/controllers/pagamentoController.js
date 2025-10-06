const { Pagamento } = require("../models");

module.exports = {
  async listar(req, res) {
    try {
      const pagamentos = await Pagamento.findAll();
      res.json(pagamentos);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar pagamentos" });
    }
  },

  async buscarPorId(req, res) {
    try {
      const pagamento = await Pagamento.findByPk(req.params.id);
      if (!pagamento) return res.status(404).json({ error: "Pagamento não encontrado" });
      res.json(pagamento);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar pagamento" });
    }
  },

  async criar(req, res) {
    try {
      const pagamento = await Pagamento.create(req.body);
      res.status(201).json(pagamento);
    } catch (error) {
      res.status(400).json({ error: "Erro ao criar pagamento" });
    }
  },

  async atualizar(req, res) {
    try {
      const pagamento = await Pagamento.findByPk(req.params.id);
      if (!pagamento) return res.status(404).json({ error: "Pagamento não encontrado" });

      await pagamento.update(req.body);
      res.json(pagamento);
    } catch (error) {
      res.status(400).json({ error: "Erro ao atualizar pagamento" });
    }
  },

  async deletar(req, res) {
    try {
      const pagamento = await Pagamento.findByPk(req.params.id);
      if (!pagamento) return res.status(404).json({ error: "Pagamento não encontrado" });

      await pagamento.destroy();
      res.json({ message: "Pagamento deletado com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar pagamento" });
    }
  }
};
