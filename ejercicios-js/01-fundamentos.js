console.log("Hola desde node");

const nombre = "Lucas";
const rol = "Product Owner";
let semanaActual = 3;

console.log(`Soy ${nombre}, ${rol}, y voy por la semana ${semanaActual} de la ruta de Product Engineer`);
console.log(typeof nombre, typeof rol, typeof semanaActual, typeof true);

function clasificarNota(nota) {
    if (nota >= 9) {
        return "Sobresaliente";
    } else if (nota >= 7) {
        return "Notable";
    } else if (nota >= 5) {
        return "Aprobado";
    } else {
        return "Suspenso";
    }
}

console.log(clasificarNota(9.5));
console.log(clasificarNota(7));
console.log(clasificarNota(5));
console.log(clasificarNota(3));

function sumaHasta(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) {
        total = total + i;
    }
    return total;
}

console.log(sumaHasta(10)); // 55
console.log(sumaHasta(100)); // 5050

function fahrenheitACelsius(fahrenheit) {
    const celsius = (fahrenheit - 32) * 5 / 9;
    return celsius;
}

console.log(fahrenheitACelsius(32)); // 0
console.log(fahrenheitACelsius(212)); // 100
console.log(fahrenheitACelsius(68)); // 20

function esPar(numero) {
    return numero % 2 === 0;
}

function describirNumero(numero) {
    if (esPar(numero)) {
        return "Par";
    } else {
        return "Impar";
    }
}

console.log(describirNumero(4)); // "Par"
console.log(describirNumero(7)); // "Impar"
console.log(describirNumero(0)); // "Par"
console.log(describirNumero(-3)); // "Impar"

function cuentaAtras(inicio) {
    while (inicio >= 0) {
        if (inicio === 0) {
            console.log("¡Despegue!");
        } else {
            console.log(inicio);
        }
        inicio--;
    }
}

cuentaAtras(5); // 5, 4, 3, 2, 1, ¡Despegue!