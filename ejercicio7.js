function calcularDescuento() {

    let precio = parseFloat(document.getElementById("precio").value);

    let descuento = parseFloat(document.getElementById("descuento").value);

    let montoDescuento = precio * (descuento / 100);

    let precioFinal = precio - montoDescuento;

    document.getElementById("resultado").innerHTML =
        "Precio final: S/ " + precioFinal.toFixed(2);

}