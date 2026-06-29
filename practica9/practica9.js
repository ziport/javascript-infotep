// ============================================================
// Práctica 9: Números Pares
// Objetivo: Usar ciclos para mostrar números pares del 1 al 100
// ============================================================

console.log("Números pares del 1 al 100:");
console.log("---");

// El ciclo recorre del 1 al 100
// El operador módulo (%) verifica si el número es par (residuo 0)
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
