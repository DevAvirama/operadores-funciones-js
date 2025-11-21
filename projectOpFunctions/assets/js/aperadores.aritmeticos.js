/**
 * Operadores Aritméticos
 */

let num1 = 8,  num2 = 4;
let res1 , res2, res3, res4 , res5, res6, res7, res8;

// Suma
res1 = num1 + num2; // 12

// Resta
res2 = num1 - num2; // 4

// Multiplicación
res3 = num1 * num2; // 32

// División
res4 = num1 / num2; // 2

// Módulo
res5 = num1 % num2; // 0

// Exponente
res6 = num1 ** num2; // 4096

// Incremento
res7 = ++num1; // 9

// Decremento
res8 = --num2; // 3

document.getElementById("demo").innerHTML =
    "Suma: " + res1 + "<br>" +
    "Resta: " + res2 + "<br>" +
    "Multiplicación: " + res3 + "<br>" +
    "División: " + res4 + "<br>" +
    "Módulo: " + res5 + "<br>" +
    "Exponente: " + res6 + "<br>" +
    "Incremento: " + res7 + "<br>" +
    "Decremento: " + res8;