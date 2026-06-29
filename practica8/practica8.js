// ============================================================
// Práctica 8: Tabla de Multiplicar
// Objetivo: Usar el ciclo for para generar la tabla del 5
// ============================================================

// Número del que se generará la tabla
let numero = 5;

console.log("Tabla de multiplicar del " + numero + ":");
console.log("---");

// El ciclo for repite 10 veces (del 1 al 10)
for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;
    console.log(numero + " x " + i + " = " + resultado);
}
