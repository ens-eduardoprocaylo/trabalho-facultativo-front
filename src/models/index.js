const sequelize = require("../config/database");

const Passageiro = require("./passageiro");
const Motorista = require("./motorista");
const Veiculo = require("./veiculo");
const Corrida = require("./corrida");
const Pagamento = require("./pagamento");
const Avaliacao = require("./avaliacao");

// Relacionamentos
Motorista.hasMany(Veiculo, { foreignKey: "id_motorista" });
Veiculo.belongsTo(Motorista, { foreignKey: "id_motorista" });

Passageiro.hasMany(Corrida, { foreignKey: "id_passageiro" });
Motorista.hasMany(Corrida, { foreignKey: "id_motorista" });
Veiculo.hasMany(Corrida, { foreignKey: "id_veiculo" });
Corrida.belongsTo(Passageiro, { foreignKey: "id_passageiro" });
Corrida.belongsTo(Motorista, { foreignKey: "id_motorista" });
Corrida.belongsTo(Veiculo, { foreignKey: "id_veiculo" });

Corrida.hasOne(Pagamento, { foreignKey: "id_corrida" });
Pagamento.belongsTo(Corrida, { foreignKey: "id_corrida" });

Corrida.hasMany(Avaliacao, { foreignKey: "id_corrida" });
Avaliacao.belongsTo(Corrida, { foreignKey: "id_corrida" });

module.exports = {
  sequelize,
  Passageiro,
  Motorista,
  Veiculo,
  Corrida,
  Pagamento,
  Avaliacao,
};
