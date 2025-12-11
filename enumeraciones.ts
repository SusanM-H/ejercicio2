/*

para ejecutar el archivo:
    npx tsx enumeraciones.ts

para compilar el archivo: (requiere el paquete typescript: npm install typescript)
    npx tsc enumeraciones.ts --target ES2017

para ejecutar el archivo compilado:
    node enumeraciones.js

*/


// define el enum enumGeneroPelicula
enum enumGeneroPelicula {
    Accion = "Acción",
    Aventura = "Aventura",
    Comedia = "Comedia",
    Drama = "Drama",
    CienciaFiccion = "Ciencia Ficción",
    Terror = "Terror",
    Animacion = "Animación",
    Documental = "Documental"
}

// define el enum enumPaisPelicula
enum enumPaisPelicula {
    USA = "Estados Unidos",
    UK = "Reino Unido",
    Fr = "Francia",
    Es = "España",
    Mx = "México",
    Jp = "Japón",
    In = "India",
    Ar = "Argentina",
    Ch = "China",
    Br = "Brasil",
    Au = "Australia",
    Ca = "Canadá",
    It = "Italia",
    De = "Alemania"
}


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


