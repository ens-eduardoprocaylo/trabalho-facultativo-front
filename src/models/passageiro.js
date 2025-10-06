const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Passageiro = sequelize.define("Passageiro", {
  id_passageiro: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome_completo: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  telefone: DataTypes.STRING(20),
  senha_hash: { type: DataTypes.STRING(255), allowNull: false },
  data_nascimento: DataTypes.DATEONLY,
  genero: DataTypes.STRING(20),
  data_cadastro: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  status: { type: DataTypes.STRING(20), defaultValue: "ativo" },
}, {
  tableName: "Passageiro",
  timestamps: false,
});

module.exports = Passageiro;