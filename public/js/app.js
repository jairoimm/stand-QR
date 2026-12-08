import { obtenerStand, guardarStand, resetearStand } from "./db.js";
import {
  mostrarVista,
  mostrarMensajeCarga,
  mostrarDatosRedireccion,
  prepararFormularioEdicion
} from "./ui.js";

const params = new URLSearchParams(window.location.search);
const standId = params.get('id');

let datosActuales = null;
let timerRedireccion = null;

async function iniciar() {
  if (!standId) {
    mostrarMensajeCarga("Stand sin identificador. Escanea un código QR o chip NFC válido.");
    return;
  }

  try {
    datosActuales = await obtenerStand(standId);

    if (datosActuales && datosActuales.activo) {
      mostrarDatosRedireccion(datosActuales.nombreNegocio);
      
      // Espera 2 segundos antes de redirigir para dar opción a tocar "Editar"
      timerRedireccion = setTimeout(() => {
        window.location.replace(datosActuales.urlResena);
      }, 2000);
    } else {
      mostrarVista('vista-formulario');
    }
  } catch (error) {
    console.error("Error al consultar Firebase:", error);
    mostrarMensajeCarga("Error de conexión. Revisa la configuración de Firebase.");
  }
}

// Botón Guardar / Activar
document.getElementById('btn-guardar').addEventListener('click', async () => {
  const nombreNegocio = document.getElementById('input-nombre').value.trim();
  const urlResena = document.getElementById('input-url').value.trim();
  const pin = document.getElementById('input-pin').value.trim();

  if (!nombreNegocio || !urlResena || !pin) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  if (!urlResena.startsWith("http://") && !urlResena.startsWith("https://")) {
    alert("El enlace debe comenzar con https://");
    return;
  }

  const btn = document.getElementById('btn-guardar');
  btn.textContent = "Guardando...";
  btn.disabled = true;

  try {
    await guardarStand(standId, { nombreNegocio, urlResena, pin });
    alert("¡Stand configurado correctamente!");
    window.location.reload();
  } catch (error) {
    console.error("Error al guardar:", error);
    alert("No se pudo guardar. Revisa los permisos de Firestore.");
    btn.textContent = "Guardar y Activar Stand";
    btn.disabled = false;
  }
});

// Botón Editar -> Detiene la redirección y muestra el campo PIN
document.getElementById('btn-modo-editar').addEventListener('click', () => {
  clearTimeout(timerRedireccion);
  document.getElementById('input-verificar-pin').value = "";
  mostrarVista('vista-pin');
});

// Botón Confirmar PIN
document.getElementById('btn-verificar').addEventListener('click', () => {
  const pinIngresado = document.getElementById('input-verificar-pin').value.trim();
  
  if (datosActuales && pinIngresado === datosActuales.pin) {
    prepararFormularioEdicion(datosActuales);
  } else {
    alert("PIN incorrecto.");
  }
});

// Botón Cancelar en vista PIN
document.getElementById('btn-cancelar-pin').addEventListener('click', () => {
  window.location.reload();
});

// Botón Restablecer -> Deja el stand en blanco para reutilizarlo
document.getElementById('btn-resetear').addEventListener('click', async () => {
  const confirmar = confirm("¿Seguro que deseas borrar la configuración y dejar este stand en blanco?");
  if (!confirmar) return;

  const btn = document.getElementById('btn-resetear');
  btn.textContent = "Restableciendo...";
  btn.disabled = true;

  try {
    await resetearStand(standId);
    alert("Stand restablecido. Ya está listo para configurarse de nuevo.");
    window.location.reload();
  } catch (error) {
    console.error("Error al restablecer:", error);
    alert("No se pudo restablecer el stand.");
    btn.textContent = "Restablecer stand (Dejar en blanco)";
    btn.disabled = false;
  }
});




iniciar();
