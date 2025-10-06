const axios = require("axios");

async function calcularDistancia(origem, destino) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origem)}&destinations=${encodeURIComponent(destino)}&mode=driving&language=pt-BR&key=${apiKey}`;

  const response = await axios.get(url);

  if (response.data.status !== "OK") {
    throw new Error("Erro ao consultar Google Maps");
  }

  const data = response.data.rows[0].elements[0];

  const distancia_km = data.distance.value / 1000;
  const duracao_minutos = data.duration.value / 60;
  const valor_estimado = 5 + distancia_km * 2;

  return { distancia_km, duracao_minutos, valor_estimado };
}

module.exports = { calcularDistancia };
