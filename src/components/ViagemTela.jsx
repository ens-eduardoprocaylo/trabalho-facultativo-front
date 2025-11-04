import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import '../assets/ViagemTela.css';
import L from 'leaflet';

const ViagemTela = () => {
  const [loading, setLoading] = useState(false);

  // Coordenadas de exemplo (São Paulo)
  const posicao = [-23.55052, -46.633308];

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Lógica de envio aqui
    setLoading(false);
  };

  return (
    <div className="viagem-container">
      {/* Formulário à esquerda */}
      <div className="form-container">
        <h2>Peça uma viagem</h2>
        <form className="viagem-form" onSubmit={handleSubmit}>
          <label>Local de partida</label>
          <input type="text" placeholder="Onde você está?" />
          <label>Local de destino</label>
          <input type="text" placeholder="Para onde você quer ir?" />
          <label>Embarcar agora</label>
          <input type="time" />
          <button type="submit">Pesquisar</button>
        </form>
      </div>

      {/* Mapa à direita */}
      <div className="map-container">
        <MapContainer
          center={posicao}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://api.mapbox.com/styles/v1/mapbox/light-v11/tiles/{z}/{x}/{y}?access_token=pk.eyJ1Ijoic2hhd2xpbjAyMiIsImEiOiJjbWhoYnZra2UwcDcyMmpweTNrNnJtMTA3In0.M13si7yxGw6tNV9oRmM2YA"
            attribution='&copy; <a href="https://www.mapbox.com/">Mapbox</a> &copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            tileSize={512}
            zoomOffset={-1}
          />
          <Marker position={posicao}>
            <Popup>Você está em São Paulo!</Popup>
          </Marker>
        </MapContainer>
      </div>

      {/* Exibição de carregamento */}
      {loading && <div className="loading">Carregando...</div>}
    </div>
  );
};

export default ViagemTela;
