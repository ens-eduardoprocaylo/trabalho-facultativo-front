// --- Mapa + autocomplete + rota + integração API ---
let map, directionsService, directionsRenderer, acOrigem, acDestino;

function initMap(){
  const center = { lat: -11.856, lng: -55.508 }; // Sinop

  map = new google.maps.Map(document.getElementById("map"), {
    center, zoom: 13, mapTypeControl: false
  });

  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer({ map });

  const inputOrigem  = document.getElementById("origem");
  const inputDestino = document.getElementById("destino");

  const opt = { componentRestrictions: { country: "br" }, fields: ["geometry","name","formatted_address"] };
  acOrigem  = new google.maps.places.Autocomplete(inputOrigem, opt);
  acDestino = new google.maps.places.Autocomplete(inputDestino, opt);

  document.getElementById("form-viagem").addEventListener("submit", onSubmit);
}

async function onSubmit(e){
  e.preventDefault();
  const origem  = document.getElementById("origem").value.trim();
  const destino = document.getElementById("destino").value.trim();
  if(!origem || !destino){ alert("Informe origem e destino."); return; }

  // desenhar rota
  directionsService.route({
    origin: origem,
    destination: destino,
    travelMode: google.maps.TravelMode.DRIVING
  }, (result, status) => {
    if(status === "OK"){ directionsRenderer.setDirections(result); }
  });

  // criar corrida no backend (exemplo: passageiro id 1)
  try{
    const resp = await fetch("/api/corridas", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ id_passageiro: 1, origem, destino })
    });
    const data = await resp.json();

    if(resp.ok){
      const box = document.getElementById("info");
      box.style.display = "block";
      box.innerHTML = `
        <p><strong>Distância:</strong> ${Number(data.distancia_km).toFixed(2)} km</p>
        <p><strong>Tempo estimado:</strong> ${data.duracao_minutos} min</p>
        <p><strong>Valor estimado:</strong> R$ ${Number(data.valor_estimado).toFixed(2)}</p>
        <p><em>Corrida #${data.id_corrida} criada com status "${data.status}".</em></p>
      `;
    }else{
      alert(data.erro || "Falha ao criar corrida.");
    }
  }catch(err){
    console.error(err);
    alert("Erro de conexão com a API.");
  }
}

// inicializa
if (window.google && window.google.maps) {
  initMap();
} else {
  // em alguns navegadores, o script Maps pode chegar depois:
  window.addEventListener("load", () => {
    if (window.google && window.google.maps) initMap();
  });
}
