const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Passageiro = require("./passageiro");
const Motorista = require("./motorista");
const Veiculo = require("./veiculo");

const Corrida = sequelize.define("Corrida", {
  id_corrida: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_passageiro: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Passageiro, key: "id_passageiro" },
    onDelete: "CASCADE",
  },
  id_motorista: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Motorista, key: "id_motorista" },
    onDelete: "CASCADE",
  },
  id_veiculo: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Veiculo, key: "id_veiculo" },
    onDelete: "CASCADE",
  },
  data_hora_solicitacao: { type: DataTypes.DATE, allowNull: false },
  data_hora_inicio: DataTypes.DATE,
  data_hora_fim: DataTypes.DATE,
  local_origem: { type: DataTypes.STRING(255), allowNull: false },
  local_destino: { type: DataTypes.STRING(255), allowNull: false },
  distancia_km: DataTypes.DECIMAL(5, 2),
  duracao_minutos: DataTypes.INTEGER,
  status: { type: DataTypes.STRING(30), defaultValue: "solicitada" },
  valor_estimado: DataTypes.DECIMAL(10, 2),
  valor_final: DataTypes.DECIMAL(10, 2),
}, {
  tableName: "Corrida",
  timestamps: false,
});

Passageiro.hasMany(Corrida, { foreignKey: "id_passageiro" });
Motorista.hasMany(Corrida, { foreignKey: "id_motorista" });
Veiculo.hasMany(Corrida, { foreignKey: "id_veiculo" });
Corrida.belongsTo(Passageiro, { foreignKey: "id_passageiro" });
Corrida.belongsTo(Motorista, { foreignKey: "id_motorista" });
Corrida.belongsTo(Veiculo, { foreignKey: "id_veiculo" });

module.exports = Corrida;
