/**
 * Operadores Relacionales
 */

let x = 5;

document.getElementById("demo").innerHTML =
    "x es igual a 5: " + (x == 5) + "<br>" +
    "x es estrictamente igual a 5: " + (x === 5) + "<br>" +
    "x es diferente de 8: " + (x != 8) + "<br>" +
    "x es estrictamente diferente de '5': " + (x !== '5') + "<br>" +
    "x es mayor que 3: " + (x > 3) + "<br>" +
    "x es menor que 10: " + (x < 10) + "<br>" +
    "x es mayor o igual a 5: " + (x >= 5) + "<br>" +
    "x es menor o igual a 4: " + (x <= 4);
    