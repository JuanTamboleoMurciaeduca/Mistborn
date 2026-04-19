const botonModo = document.getElementById("modoBtn");
const botonInfo = document.getElementById("mostrarInfo");
const extraInfo = document.getElementById("infoExtra");
const formulario = document.getElementById("formularioOpinion");
const respuestaForm = document.getElementById("respuestaForm");

if (botonModo) {
    botonModo.addEventListener("click", function () {
        document.body.classList.toggle("oscuro");
        botonModo.textContent = document.body.classList.contains("oscuro") ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
    });
}

if (botonInfo && extraInfo) {
    botonInfo.addEventListener("click", function () {
        extraInfo.classList.toggle("oculto");
        botonInfo.textContent = extraInfo.classList.contains("oculto") ? "Mostrar más razones" : "Ocultar razones";
    });
}

if (formulario && respuestaForm) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nombre = document.getElementById("nombre").value;
        const personaje = document.getElementById("personaje").value;
        const motivo = document.getElementById("motivo").value;
        const mensaje = document.getElementById("mensaje").value;
        respuestaForm.innerHTML = "<p>Gracias, " + nombre + ". Tu personaje elegido es " + personaje + " y lo que más te interesa es " + motivo + ".</p><p>Tu mensaje: " + mensaje + "</p>";
    });
}
