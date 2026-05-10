let numero = 7;
let salida = "";

for(let i = 1; i <= 10; i++) {
    salida += numero + " x " + i + " = " + (numero * i) + "<br>";
}

document.getElementById("resultado").innerHTML = salida;