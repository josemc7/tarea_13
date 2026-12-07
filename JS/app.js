/* comprueba si una edad alamacenada en una variable 
es mayor de edad ,es desir, que su  valor se mayor de 18
si es asi imprime el texto eres mayor de edad .caso contrario imprime 
no eres mayor de edad  

let edad = Number(prompt ("ingrese su edad "));
if (edad >= 18 ){
    console.log ("eres mayor de edad ")
} else {
    console.log("no eres mayor de edad")
}
*/

    /*dada una nota almacenada en una variable imprime su equivalente 
    .mayor o igual a 0 pero menor que 5 , SUSPENSO
    .mayor o igual a 5 ,pero menor que 6, SUFICIENTE 
    . mayor o igual a 6 , pero menor que 7 , BIEN 
    .mayoer o igual a 7 , pero menor que 9 , NOTABLE
    .mayor o igual a 9 , pero menor o igual a 10 , SOBRESALIENTE 
    EN cualquier otro caso inprimir el texto NOTA NO VALIDA  */
/*
let nota = Number (prompt("ingrese su nota "));
if (nota >= 0 && nota < 5) {
    console.log("SUSPENSO")
} else if (nota >= 5 && nota < 6 ){
    console.log("SUFICIENTE")
} else if (nota >= 6 && nota < 7){
    console.log("BIEN")
}else if (nota >= 7 && nota < 9){
    console.log("NOTABLE")
} else if (nota >= 9 && nota <= 10){
    console.log(" SOBRESALIENTE ")
} else {
    console.log(" NOTA INVALIDA ")
}
    *

/* ejercico 3 
existen 2 variables una con un nombre y otra con un apellido 
primero se a de comprobar si es daniel se comprueba el apellido si es igual a ramos, se imprime por pantalla nombre y apellidos correctos.
en caso que el nombre sea daniel , pero el apellido no sea ramos se imprime por pantalla apellido incorrecto . en caso que el nombre
no sea daniel usuario desconocido  */
/*
let nombre = prompt("ingrese su nombre");
let apellido = prompt("ingrese su apellido");
if (nombre == "daniel" && apellido == "ramos"){
    console.log("nombre y apellido correctos")
}else if (nombre == "daniel" && apellido != "ramos"){
    console.log("apellido incorrecto")
} else {
    console.log("usuario desconocido");
}
    */

/*dada una lista con diferentes notas , 
se debe imprimir la mas baja y la mas alta
notas = [4.5,9, 3.2, 1.5, 6.4, 7.2] */
/* 
let notas = [4.5, 9, 3.2, 1.5, 6.4, 7.2];
for(let i = 0; i< notas.length ; i++){
    if(notas[i]< notas[0]){
        notas[0] = notas[i];
    }
}
console.log("nota más baja: " + notas[0]);
console.log("nota mas alta: " + notas[1]);
*/
//   ejercicio 5 
/*
let frutas =["manzana","pera","piña","kiwi","melocoton","cereza","uva","palta"]

if ("piña" ){
    console.log("Cereza SI esta en la lista")
}else{
    console.log("Cereza NO esta en la lista")
}*/
/*     ejercicio 6 
Dada una lista con nombre y dos apellidos,
 imprime solo los dos apellidos utilizando índices.*/
let =["julio", "gonsales","martin"]

