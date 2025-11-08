let tiempoOferta = 9;
let intervaloOferta = null;

function iniciarOferta() {

  if (intervaloOferta) return;
  
  // Restablecer valores iniciales
  tiempoOferta = 9;
  document.getElementById('ofertaTimer').textContent = tiempoOferta;
  document.getElementById('ofertaMessage').textContent = 'Promoción activa — Aproveche esta oportunidad exclusiva';
  document.getElementById('ofertaProgress').style.width = '100%';
  
  // Temporizador con setInterval (cuenta regresiva)
  intervaloOferta = setInterval(function() {
    // Conteo Descendente
    if (tiempoOferta > 0) {
      tiempoOferta--;
      document.getElementById('ofertaTimer').textContent = tiempoOferta;
      
      // Actualizar barra de progreso
      const porcentaje = (tiempoOferta / 9) * 100;
      document.getElementById('ofertaProgress').style.width = porcentaje + '%';
      
    } else {
  
      document.getElementById('ofertaTimer').textContent = '0';
      document.getElementById('ofertaMessage').textContent = 'Promoción finalizada — Vuelva pronto para nuevas ofertas';
      document.getElementById('ofertaProgress').style.width = '0%';
      
      // Detener el intervalo
      clearInterval(intervaloOferta);
      intervaloOferta = null;
      
    
      tiempoOferta = 9;
    }
  }, 1000); 
}

// Función para Detener
function detenerOferta() {
  if (intervaloOferta) {
    clearInterval(intervaloOferta);
    intervaloOferta = null;
    tiempoOferta = 9;
    
    // Restablecer interfaz
    document.getElementById('ofertaTimer').textContent = '9';
    document.getElementById('ofertaMessage').textContent = 'Promoción pausada';
    document.getElementById('ofertaProgress').style.width = '100%';
  }
}