let titulo = document.querySelector("h1");
titulo.innerHTML = ("Juego del número secreto actualizado");

let parrafo = document.querySelector("p");
parrafo.innerHTML = ("Indica un número del 1 al 10");



let numeroSecreto = 0; //generarNumeroSecreto(); antes del 0 estaba generarNumero secreto, pero como ya lo estamos llamando en la función condicionesIniciales ya no es necesario darle valor, pero si es necesario declarar las variables.
let intentos = 0; // condiconesIniciales (); le dará el valor correcto.
let listaNumerosSorteados = [];
let numeroMaximo = (10);


function asignarTextoElemento (elemento, texto) {
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
}
function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
  
    if (numeroSecreto === numeroUsuario) {
        asignarTextoElemento ("p", `Acertaste el número en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`);
        //habilitar el botón luego de que acerto
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento ("p", "El número secreto es menor");
        } else {
            asignarTextoElemento ("p", "El número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    return;
}

function limpiarCaja () {
    document.querySelector('#valorUsuario').value = "";
}

function generarNumeroSecreto () {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento ("p", "Ya se sortearon todos los elementos posibles");
    } else {
        // Si el número generado esta en la lista, genera otro. 
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto (); //aquí se hace la acción de la recursividad
        } else {
            listaNumerosSorteados.push (numeroGenerado);
            return numeroGenerado;
        }
       
}

    }

    

function condicionesIniciales (){
    asignarTextoElemento ("h1", "¡Juego del número secreto!"); //a esto se le llama: llamar función.
    // Indicar el intervalo de número (de que núm a que núm)
    asignarTextoElemento ("p", `Indica un número del 1 al ${numeroMaximo}`);
    //Generar número aleatorio
    numeroSecreto = generarNumeroSecreto();
    console.log (numeroSecreto);
    // inicializar número de intentos
    intentos = 1;
}

function reiniciarJuego (){
    // limpiar caja
    limpiarCaja ();
    condicionesIniciales();
    //Deshabilitar el botón
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();


/*
// ejercicios de practica:

//saludo Inicial
function saludoInicial () {
    let saludo = "Hola mundo";
    console.log (saludo);
    return;
}

saludoInicial();

// Saludo con nombre 

function saludoConNombre (nombre) {
    console.log (`Hola ${nombre}`);

}

saludoConNombre ("JuanJo");

// doble de número

function doblarNumero (numero) {
    let primerNumero = parseInt(numero);
    let numeroAlDoble = primerNumero * 2;
    console.log(numeroAlDoble);
    return;
}

doblarNumero (10);

// promedio

function promedio (valor1 , valor2, valor3, valor4, valor5) {
    let sumaDeValores = valor1 + valor2 + valor3 + valor4 + valor5;
    let resultadoPromedio = sumaDeValores / 5;
    console.log (resultadoPromedio);
    return;
}

promedio (10,7,8,9,10);

// valor mayor

function valorMayor (numero1, numero2) {
    return numero1 > numero2 ? numero1 : numero2;
}

console.log(valorMayor (28, 25));

//Multiplicar valor por si mismo

function valorMultiplicadoPorSiMismo (valorUsuario1) {
    let valorParaUsar = Number(valorUsuario1);
    console.log(valorParaUsar * valorParaUsar);
    return;
}

valorMultiplicadoPorSiMismo (10);



// IMC

let altura = 1.96;
let peso = 80;

function indiceMasaCorporal (altura, peso){
    return peso / estaturaAlcuadrado(altura);
}

function estaturaAlcuadrado (altura) {
    return altura * altura;
}

console.log (indiceMasaCorporal(altura,peso));

// Factorial

let numero = 5;
let resultado = 1; // porque se tiene que multiplicar por 1 para que dé un resultado, si ponemos 0 siempre será 0

while (numero > 1) {
    resultado = resultado * numero
    numero = numero - 1; // aquí es -1 porque le iremos restando a 5 un número menos para que se vaya multiplicando, 5*4, 5*3 y así
}

console.log(resultado);

//convertidor de moneda

let valorMoneda;
let numeroDeUnidadDolar = 5;

function convertidor (valorMoneda) {
    return numeroDeUnidadDolar * valorMoneda;
}

console.log (convertidor(4.80));

// Rectangulo


function informacionRectangulo (baseR, alturaR) {
    let area = baseR * alturaR;
    let perimetro = (baseR + alturaR)*2;
    return (`La área del rectangulo es: ${area} y el perimetro es: ${perimetro}`);

}

console.log (informacionRectangulo(5,3));

// circulo

let radio;

function circulo (r) {
    radio = r;
    let areaCirculo = Math.PI * radio * radio;
    let perimetroCirculo = 2 * Math.PI * radio;
    return (`El área del circulo es: ${areaCirculo} y su perimetro es ${perimetroCirculo}`);
}

console.log (circulo(10));

//tabla de multiplicar

let numeroMultiplicado;

function multiplicación (n) {
    numeroMultiplicado = n;
    let contador = 1;
    while (contador <= 10) {
        resultado = n * contador;
        console.log (`${n} x ${contador} = ${resultado}`);
        contador = contador + 1;
    }
}

multiplicación(5);

*/
/*Ejercicios de practica

let listaGenerica = [];

// lista lenguajes de programación:

let lenguagesDeProgramacion = [ 'JavaScript', 'C', 'C++', 'Kotlin','Python'];

//Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion.

function lenguajesDP() {
    // agrega a la lista "lenguagesDeProgramacion
    lenguagesDeProgramacion.push ('Java', 'Ruby','GoLang');
    return (lenguagesDeProgramacion);
}

console.log(lenguajesDP());
// orden inverso.

function listaInversa () {
    return lenguagesDeProgramacion.reverse();
    
}
console.log(listaInversa());
//promedio

let numerosPromedio = [10, 9, 9, 5, 7,8,6];

function promedioFuncion () {
    let suma = 0; // aquí vamos guardando la suma de los datos de la lista, la empezamos en 0, ya que no afecta la suma (porque 0 + algo = algo).
    for (numeroDeIndice = 0; numeroDeIndice < numerosPromedio.length; numeroDeIndice++){ // numeroIndice nos indica el indice de cada dato de la lista.
        suma = suma + numerosPromedio[numeroDeIndice]; // Entonces, cuando el for va cambiando numeroDeIndice de 0 hasta 6, vas obteniendo uno por uno los valores del arreglo.
    }
    return suma / numerosPromedio.length;
    
}

console.log("El promedio es:", promedioFuncion());

//Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.

let numMaxMin = numerosPromedio;

function identificadorMaxMin () {
    let minimo = Math.min(...numMaxMin);
    let maximo = Math.max(...numMaxMin);
    return {minimo, maximo};
}
let resultado = identificadorMaxMin ();

console.log(`El valor minimo es: ${resultado.minimo} y el valor máximo es ${resultado.maximo}`);

// Crea una función que devuelva la suma de todos los elementos en una lista.

function sumaDeElementos () {
    let suma = 0;
    for (i = 0; i < numerosPromedio.length; i++) {
        suma = suma + numerosPromedio[i];
    }

    return suma;
}

console.log ("la suma de los elementos es:", sumaDeElementos());

// Crea una función que devuelva la posición en la lista donde se encuentra un elemento pasado como parámetro, o -1 si no existe en la lista.

let ciudades = ["Brasilia", "Saoo Paulo", "Buenos Aires", "Puebla", "Mendoza", "Cholula", "Roma", "Juan C. Bonilla", "San PEdro Garza García"];

function buscarElemento (lista, elemento) {
    return lista.indexOf (elemento);
}

console.log (buscarElemento(ciudades,"Puebla"));
console.log (buscarElemento(ciudades,"Guanajuato"));

// dos listas de números del mismo tamaño y devuelva una nueva

let lista1 = [5,10,15,20];
let lista2 = [2,4,6,8];


function sumarListas () {
    let resultadoSumaListas = [];
        for (indice = 0;indice < lista1.length; indice++) {
            let sumaListas = lista1[indice] + lista2[indice];
            resultadoSumaListas.push(sumaListas);
        }
        
        return resultadoSumaListas;
    }

console.log (sumarListas());

// Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada número

function listaCuadrada () {
    let resultadoCuadrado = [];
        for (let ind = 0;ind < lista1.length; ind++) {
            let multiplicarLista = lista1[ind] * lista1[ind];
            resultadoCuadrado.push(multiplicarLista);
        }
        
        return resultadoCuadrado;
    }

console.log (listaCuadrada());

*/