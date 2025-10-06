const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Motorista = require("./motorista");

const Veiculo = sequelize.define("Veiculo", {
  id_veiculo: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_motorista: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Motorista, key: "id_motorista" },
    onDelete: "CASCADE",
  },
  placa: { type: DataTypes.STRING(10), unique: true, allowNull: false },
  modelo: DataTypes.STRING(50),
  marca: DataTypes.STRING(50),
  ano: DataTypes.INTEGER,
  cor: DataTypes.STRING(20),
  tipo: DataTypes.STRING(20),
  capacidade_passageiros: { type: DataTypes.INTEGER, defaultValue: 4 },
  status: { type: DataTypes.STRING(30), defaultValue: "ativo" },
}, {
  tableName: "Veiculo",
  timestamps: false,
});

Motorista.hasMany(Veiculo, { foreignKey: "id_motorista" });
Veiculo.belongsTo(Motorista, { foreignKey: "id_motorista" });

module.exports = Veiculo;
