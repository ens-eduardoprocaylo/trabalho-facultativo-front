const { Veiculo } = require("../models");

module.exports = {
  async listar(req, res) {
    try {
      const veiculos = await Veiculo.findAll();
      res.json(veiculos);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar veículos" });
    }
  },

  async buscarPorId(req, res) {
    try {
      const veiculo = await Veiculo.findByPk(req.params.id);
      if (!veiculo) return res.status(404).json({ error: "Veículo não encontrado" });
      res.json(veiculo);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar veículo" });
    }
  },

  async criar(req, res) {
    try {
      const veiculo = await Veiculo.create(req.body);
      res.status(201).json(veiculo);
    } catch (error) {
      res.status(400).json({ error: "Erro ao criar veículo" });
    }
  },

  async atualizar(req, res) {
    try {
      const veiculo = await Veiculo.findByPk(req.params.id);
      if (!veiculo) return res.status(404).json({ error: "Veículo não encontrado" });

      await veiculo.update(req.body);
      res.json(veiculo);
    } catch (error) {
      res.status(400).json({ error: "Erro ao atualizar veículo" });
    }
  },

  async deletar(req, res) {
    try {
      const veiculo = await Veiculo.findByPk(req.params.id);
      if (!veiculo) return res.status(404).json({ error: "Veículo não encontrado" });

      await veiculo.destroy();
      res.json({ message: "Veículo deletado com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar veículo" });
    }
  }
};
