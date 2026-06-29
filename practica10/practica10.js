// ============================================================
// Práctica 10: Cálculo de Promedio y Estado del Estudiante
// Objetivo: Usar arreglos, ciclos y condicionales
// ============================================================

// Arreglo con 5 notas del estudiante
let notas = [80, 90, 75, 95, 85];

// Calcular la suma de todas las notas con un ciclo for
let suma = 0;
for (let i = 0; i < notas.length; i++) {
    suma = suma + notas[i];
}

// Calcular el promedio dividiendo entre la cantidad de notas
let promedio = suma / notas.length;

// Determinar si aprueba o reprueba (mínimo 70 para aprobar)
let estado;
if (promedio >= 70) {
    estado = "APROBADO";
} else {
    estado = "REPROBADO";
}

// Mostrar todas las notas
console.log("Notas:");
for (let i = 0; i < notas.length; i++) {
    console.log(notas[i]);
}

// Mostrar el promedio y el resultado final
console.log("---");
console.log("Promedio: " + promedio);
console.log("---");
console.log("Estado: " + estado);
