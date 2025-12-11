/*

para ejecutar el archivo:
    npx tsx enumeraciones.ts

para compilar el archivo: (requiere el paquete typescript: npm install typescript)
    npx tsc enumeraciones.ts --target ES2017

para ejecutar el archivo compilado:
    node enumeraciones.js

*/
// define el enum enumGeneroPelicula
var enumGeneroPelicula;
(function (enumGeneroPelicula) {
    enumGeneroPelicula["Accion"] = "Acci\u00F3n";
    enumGeneroPelicula["Aventura"] = "Aventura";
    enumGeneroPelicula["Comedia"] = "Comedia";
    enumGeneroPelicula["Drama"] = "Drama";
    enumGeneroPelicula["CienciaFiccion"] = "Ciencia Ficci\u00F3n";
    enumGeneroPelicula["Terror"] = "Terror";
    enumGeneroPelicula["Animacion"] = "Animaci\u00F3n";
    enumGeneroPelicula["Documental"] = "Documental";
})(enumGeneroPelicula || (enumGeneroPelicula = {}));
// define el enum enumPaisPelicula
var enumPaisPelicula;
(function (enumPaisPelicula) {
    enumPaisPelicula["USA"] = "Estados Unidos";
    enumPaisPelicula["UK"] = "Reino Unido";
    enumPaisPelicula["Fr"] = "Francia";
    enumPaisPelicula["Es"] = "Espa\u00F1a";
    enumPaisPelicula["Mx"] = "M\u00E9xico";
    enumPaisPelicula["Jp"] = "Jap\u00F3n";
    enumPaisPelicula["In"] = "India";
    enumPaisPelicula["Ar"] = "Argentina";
    enumPaisPelicula["Ch"] = "China";
    enumPaisPelicula["Br"] = "Brasil";
    enumPaisPelicula["Au"] = "Australia";
    enumPaisPelicula["Ca"] = "Canad\u00E1";
    enumPaisPelicula["It"] = "Italia";
    enumPaisPelicula["De"] = "Alemania";
})(enumPaisPelicula || (enumPaisPelicula = {}));
// limpia la consola
console.clear();
// imprimrir los valores de enumGeneroPelicula
console.log("--- Listado de Géneros de Películas ---");
// crea un array con los valores del enum: enumGeneroPelicula
const arrayGeneroPelicula = Object.values(enumGeneroPelicula);
// recorre el array de enumGeneroPelicula y muestra sus valores
// para recorrer el array se usa el método forEach
// para mostrar el valor se usa el template string `-${value}`
// value es el valor actual del array
arrayGeneroPelicula.forEach(value => {
    console.log(`- ${value}`);
});
console.log("\n\n"); // doble salto de línea
// imprimrir los valores de enumPaisPelicula
console.log("--- Listado de Países de Películas ---");
// crea un array con los valores del enum: enumPaisPelicula
const arrayPaisPelicula = Object.values(enumPaisPelicula);
// recorre el array de enumPaisPelicula y muestra sus valores
// para recorrer el array se usa el método forEach
// para mostrar el valor se usa el template string `-${value}`
// value es el valor actual del array
arrayPaisPelicula.forEach(value => {
    console.log(`- ${value}`);
});
