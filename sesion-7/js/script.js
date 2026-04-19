const botonInfo = document.getElementById("mostrarInfo");
const extraInfo = document.getElementById("infoExtra");
const formulario = document.getElementById("formularioOpinion");
const respuestaForm = document.getElementById("respuestaForm");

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
        respuestaForm.innerHTML = "<p>Gracias, " + nombre + ". Tu personaje elegido es " + personaje + " y lo que más te interesa es " + motivo + ".</p>";
    });
}
