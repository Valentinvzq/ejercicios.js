// Array de números
const numeros = [5, 12, 3, 25, 8, 19];

// Supongo que el primero es el mayor
let mayor = numeros[0];

// Recorrer el array para encontrar el mayor
for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > mayor) {
        mayor = numeros[i];
    }
}
// Mostrar el número mayor en consola
console.log(`El número mayor es: ${mayor}.`);