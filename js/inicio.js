const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");

const formulario = document.querySelector("#formularioConsumo");
const resultado = document.querySelector("#resultadoRegistro");

// Obtener usuario activo
const usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);

// Verificar sesión
if (!usuario) {
    window.location.href = "index.html";

} else {
    bienvenida.textContent = usuario.nombre;

}

// Cerrar sesión
cerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";

});




formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const datos = new FormData(formulario);
    const mascota = {};

    for (const [campo, valor] of datos.entries()) {
        if (Object.prototype.hasOwnProperty.call(mascota, campo)) {
            if (!Array.isArray(mascota[campo])) {
                mascota[campo] = [mascota[campo]];
            }
            mascota[campo].push(valor);
        } else {
            mascota[campo] = valor;
        }
    }

    localStorage.setItem("mascota", JSON.stringify(mascota));
    mostrarMascota(mascota);
});

function mostrarMascota(mascota) {
    resultado.innerHTML="";

    for (const campo in mascota) {
        const fila = document.createElement("tr");
        const celdaCampo = document.createElement("td");
        const celdaValor = document.createElement("td");

        celdaCampo.textContent = campo;
        celdaValor.textContent = Array.isArray(mascota[campo])
            ? mascota[campo].join(", ")
            : mascota[campo];

        fila.append(celdaCampo, celdaValor);
        resultado.appendChild(fila);
    }
}

const mascotaGuardada = localStorage.getItem("mascota");

if (mascotaGuardada) {
    mostrarMascota(JSON.parse(mascotaGuardada));
}