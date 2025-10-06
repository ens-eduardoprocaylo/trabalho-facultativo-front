const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Corrida = require("./corrida");

const Pagamento = sequelize.define("Pagamento", {
  id_pagamento: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_corrida: {
    type: DataTypes.INTEGER,
    unique: true,
    allowNull: false,
    references: { model: Corrida, key: "id_corrida" },
    onDelete: "CASCADE",
  },
  metodo_pagamento: DataTypes.STRING(20),
  valor_pago: DataTypes.DECIMAL(10, 2),
  status_pagamento: { type: DataTypes.STRING(20), defaultValue: "pendente" },
  data_pagamento: DataTypes.DATE,
  codigo_autorizacao: DataTypes.STRING(100),
}, {
  tableName: "Pagamento",
  timestamps: false,
});

Corrida.hasOne(Pagamento, { foreignKey: "id_corrida" });
Pagamento.belongsTo(Corrida, { foreignKey: "id_corrida" });

module.exports = Pagamento;
