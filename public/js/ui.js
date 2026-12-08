const VISTAS = ['vista-carga', 'vista-formulario', 'vista-redirigiendo', 'vista-pin'];

export function mostrarVista(idVista) {
  VISTAS.forEach(id => {
    const elemento = document.getElementById(id);
    if (elemento) {
      elemento.classList.toggle('oculto', id !== idVista);
    }
  });
}

export function mostrarMensajeCarga(mensaje) {
  document.getElementById('vista-carga').innerHTML = `<p>${mensaje}</p>`;
}

export function mostrarDatosRedireccion(nombreNegocio) {
  document.getElementById('texto-negocio').textContent = nombreNegocio;
  mostrarVista('vista-redirigiendo');
}

export function prepararFormularioEdicion(datos) {
  document.getElementById('titulo-form').textContent = "Editar Stand";
  document.getElementById('input-nombre').value = datos.nombreNegocio;
  document.getElementById('input-url').value = datos.urlResena;
  document.getElementById('input-pin').value = datos.pin;
  document.getElementById('btn-guardar').textContent = "Guardar Cambios";
  const tieneEnlace = Boolean(datos && datos.urlResena && datos.urlResena.trim() !== "");
  document.getElementById('btn-resetear').classList.toggle('oculto', !tieneEnlace);
  mostrarVista('vista-formulario');
}