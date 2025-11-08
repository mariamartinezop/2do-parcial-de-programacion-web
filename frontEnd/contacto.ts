interface DatosFormulario {
  nombre: string;
  email: string;
  asunto: string;
  mensaje: string;
  fecha: string;
}

// Elementos del DOM
const formulario = document.getElementById('formularioContacto') as HTMLFormElement;
const inputNombre = document.getElementById('nombre') as HTMLInputElement;
const inputEmail = document.getElementById('email') as HTMLInputElement;
const inputAsunto = document.getElementById('asunto') as HTMLInputElement;
const inputMensaje = document.getElementById('mensaje') as HTMLTextAreaElement;
const errorNombre = document.getElementById('errorNombre') as HTMLSpanElement;
const errorEmail = document.getElementById('errorEmail') as HTMLSpanElement;
const mensajeExito = document.getElementById('mensajeExito') as HTMLDivElement;
const btnEnviar = document.getElementById('btnEnviar') as HTMLButtonElement;

// Función: Validar email
function validarEmail(email: string): boolean {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regexEmail.test(email);
}

// Función: Validar nombre
function validarNombre(nombre: string): boolean {
  return nombre.trim().length > 0;
}

// Función: Limpiar errores
function limpiarErrores(): void {
  errorNombre.style.display = 'none';
  errorEmail.style.display = 'none';
  mensajeExito.style.display = 'none';
}

// Función: Guardar datos en LocalStorage
function guardarDatos(datos: DatosFormulario): void {
  const datosGuardados = localStorage.getItem('contactos');
  const contactos: DatosFormulario[] = datosGuardados ? JSON.parse(datosGuardados) : [];
  
  contactos.push(datos);
  localStorage.setItem('contactos', JSON.stringify(contactos));
  
  console.log('✅ Datos guardados:', datos);
  console.log('📋 Total de contactos guardados:', contactos.length);
  console.log('Para ver todos los datos: JSON.parse(localStorage.getItem("contactos"))');
}

// Evento: Enviar formulario
formulario.addEventListener('submit', (e: Event) => {
  e.preventDefault();
  limpiarErrores();

  const nombre = inputNombre.value;
  const email = inputEmail.value;
  const asunto = inputAsunto.value;
  const mensaje = inputMensaje.value;
  
  let esValido = true;

  // Validación: Nombre
  if (!validarNombre(nombre)) {
    errorNombre.style.display = 'block';
    esValido = false;
  }

  // Validación: Email
  if (!validarEmail(email)) {
    errorEmail.style.display = 'block';
    esValido = false;
  }

  // Si todo es válido, guardar
  if (esValido) {
    const datos: DatosFormulario = {
      nombre,
      email,
      asunto,
      mensaje,
      fecha: new Date().toLocaleString('es-AR')
    };

    guardarDatos(datos);
    
    // Mostrar mensaje de éxito
    mensajeExito.style.display = 'block';
    formulario.reset();

    // Ocultar mensaje después de 4 segundos
    setTimeout(() => {
      mensajeExito.style.display = 'none';
    }, 4000);
  }
});

// Mensaje informativo en consola
console.log('📧 Sistema de contacto cargado');
console.log('Para ver los datos guardados, abrí la consola y ejecutá:');
console.log('JSON.parse(localStorage.getItem("contactos"))');