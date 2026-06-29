// ============================================================
// Práctica 7: Día de la Semana con Switch
// Objetivo: Usar la estructura switch para mostrar el nombre del día
// ============================================================

// Número del día (1 = Lunes, 7 = Domingo)
let numeroDia = 3;

// Switch evalúa el número y muestra el día correspondiente
switch (numeroDia) {
    case 1:
        console.log("Día " + numeroDia + ": Lunes");
        break;
    case 2:
        console.log("Día " + numeroDia + ": Martes");
        break;
    case 3:
        console.log("Día " + numeroDia + ": Miércoles");
        break;
    case 4:
        console.log("Día " + numeroDia + ": Jueves");
        break;
    case 5:
        console.log("Día " + numeroDia + ": Viernes");
        break;
    case 6:
        console.log("Día " + numeroDia + ": Sábado");
        break;
    case 7:
        console.log("Día " + numeroDia + ": Domingo");
        break;
    default:
        console.log("Número inválido. Ingresa un número del 1 al 7.");
}
