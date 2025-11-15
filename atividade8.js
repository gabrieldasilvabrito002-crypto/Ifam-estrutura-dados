let n = parseInt(prompt("Digite um número para ver a tabuada:"));
let tabuada = [];

for (let i = 0; i <= 10; i++) {
    tabuada[i] = n * i;
}
console.log("Tabuada de " + n + "(tabuada):");
console.log(tabuada);
