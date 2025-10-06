const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Motorista = sequelize.define("Motorista", {
  id_motorista: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome_completo: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  telefone: DataTypes.STRING(20),
  senha_hash: { type: DataTypes.STRING(255), allowNull: false },
  cnh_numero: { type: DataTypes.STRING(20), allowNull: false, unique: true },
  cnh_validade: { type: DataTypes.DATE, allowNull: false },
  data_nascimento: DataTypes.DATEONLY,
  genero: DataTypes.STRING(20),
  data_cadastro: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  status: { type: DataTypes.STRING(30), defaultValue: "aguardando_aprovacao" },
}, {
  tableName: "Motorista",
  timestamps: false,
});

module.exports = Motorista;