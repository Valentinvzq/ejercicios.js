// Distancia en metros
const distancia = 15000;
// Medio de transporte
let transporte;
if (distancia >= 0 && distancia <= 1000) {
transporte = "a pie";
} else if (distancia > 1000 && distancia <= 10000) {
transporte = "bicicleta";
} else if (distancia > 10000 && distancia <= 30000)
transporte = "colectivo";
else if (distancia > 30000 && distancia <= 100000) {
transporte = "auto";
} else {
transporte = "avión";
}

// Mostrar en consola el resultado
console.log(`Para una distancia de ${distancia} metros, el medio de transporte recomendado es: ${transporte}.`);