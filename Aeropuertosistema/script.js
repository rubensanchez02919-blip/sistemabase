let vuelos = [
    { numero: "AR1234", origen: "Neuquén", destino: "Buenos Aires", precio: 85000 },
    { numero: "FO5678", origen: "Neuquén", destino: "Córdoba", precio: 62000 }
];

let vueloSeleccionado;

function seleccionarVuelo(posicion) {
    vueloSeleccionado = vuelos[posicion];
    document.getElementById("vueloElegido").textContent =
        "Vuelo: " + vueloSeleccionado.numero;
    document.getElementById("precioElegido").textContent =
        "Precio: $" + vueloSeleccionado.precio;
    document.getElementById("formulario").classList.remove("oculto");
}

function comprar() {
    let nombre = document.getElementById("nombre").value;
    let dni = document.getElementById("dni").value;
    alert("Compra realizada");
}