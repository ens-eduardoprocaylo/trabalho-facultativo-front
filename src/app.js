const express = require("express");
const app = express();
const cors = require("cors");

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use("/passageiros", require("./routes/passageiroRoutes"));
app.use("/motoristas", require("./routes/motoristaRoutes"));
app.use("/veiculos", require("./routes/veiculoRoutes"));
app.use("/corridas", require("./routes/corridaRoutes"));
app.use("/pagamentos", require("./routes/pagamentoRoutes"));
app.use("/avaliacoes", require("./routes/avaliacaoRoutes"));

module.exports = app;
