// Funciones sencillas para agregar interacción al sitio.

// Muestra un mensaje cuando se envía el formulario de prueba.
const formulario = document.getElementById("form-contacto");

if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        alert("¡Gracias! Completaste el formulario de ejemplo. El mensaje no fue enviado a la escuela.");
        formulario.reset();
    });
}
