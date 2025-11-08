// Elementos del DOM
var formulario = document.getElementById('formularioContacto');
var inputNombre = document.getElementById('nombre');
var inputEmail = document.getElementById('email');
var inputAsunto = document.getElementById('asunto');
var inputMensaje = document.getElementById('mensaje');
var errorNombre = document.getElementById('errorNombre');
var errorEmail = document.getElementById('errorEmail');
var mensajeExito = document.getElementById('mensajeExito');
var btnEnviar = document.getElementById('btnEnviar');

// Función: Validar email
function validarEmail(email) {
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(email);
}

// Función: Validar nombre
function validarNombre(nombre) {
    return nombre.trim().length > 0;
}

// Función: Limpiar errores
function limpiarErrores() {
    errorNombre.style.display = 'none';
    errorEmail.style.display = 'none';
    mensajeExito.style.display = 'none';
}

// Función: Guardar datos en LocalStorage
function guardarDatos(datos) {
    var datosGuardados = localStorage.getItem('contactos');
    var contactos = datosGuardados ? JSON.parse(datosGuardados) : [];
    
    contactos.push(datos);
    localStorage.setItem('contactos', JSON.stringify(contactos));
    
    console.log('✅ Datos guardados:', datos);
    console.log('📋 Total de contactos guardados:', contactos.length);
    console.log('Para ver todos los datos: JSON.parse(localStorage.getItem("contactos"))');
}

// Evento: Enviar formulario
formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    limpiarErrores();

    var nombre = inputNombre.value;
    var email = inputEmail.value;
    var asunto = inputAsunto.value;
    var mensaje = inputMensaje.value;
    
    var esValido = true;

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
        var datos = {
            nombre: nombre,
            email: email,
            asunto: asunto,
            mensaje: mensaje,
            fecha: new Date().toLocaleString('es-AR')
        };

        guardarDatos(datos);
        
        // Mostrar mensaje de éxito
        mensajeExito.style.display = 'block';
        formulario.reset();

        // Ocultar mensaje después de 4 segundos
        setTimeout(function() {
            mensajeExito.style.display = 'none';
        }, 4000);
    }
});

// Mensaje informativo en consola
console.log('📧 Sistema de contacto cargado');
console.log('Para ver los datos guardados, abrí la consola y ejecutá:');
console.log('JSON.parse(localStorage.getItem("contactos"))');