const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Corrida = require("./corrida");

const Avaliacao = sequelize.define("Avaliacao", {
  id_avaliacao: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_corrida: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: Corrida, key: "id_corrida" },
    onDelete: "CASCADE",
  },
  tipo: DataTypes.STRING(50),
  nota: DataTypes.INTEGER,
  comentario: DataTypes.TEXT,
  data_avaliacao: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, {
  tableName: "Avaliacao",
  timestamps: false,
});

Corrida.hasMany(Avaliacao, { foreignKey: "id_corrida" });
Avaliacao.belongsTo(Corrida, { foreignKey: "id_corrida" });

module.exports = Avaliacao;
