let numeros = [4, 7, 10, 13, 16, 21];

let pares = [];

for(let i = 0; i < numeros.length; i++) {

    if(numeros[i] % 2 == 0) {
        pares.push(numeros[i]);
    }

}

document.getElementById("resultado").innerHTML =
    "Números pares: " + pares.join(", ") +
    "<br><br>Cantidad de números pares: " + pares.length;