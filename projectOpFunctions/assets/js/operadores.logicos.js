/**
 * Operadopres Lógicos
 */

let x = 6
let y = 3;

document.getElementById("demo").innerHTML =
    "x es mayor que 5 Y y es menor que 10: " + (x > 5 && y < 10) + "<br>" +
    "x es menor que 5 O y es menor que 10: " + (x < 5 || y < 10) + "<br>" +
    "NO es cierto que x sea menor que 5: " + !(x < 5);
    