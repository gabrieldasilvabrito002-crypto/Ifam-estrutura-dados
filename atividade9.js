let n = parseInt(prompt("Digite quantos números terá a lista:"));
let numero = [];
let soma = 0;

for (let i = 0; i < n; i++) {
    numero[i] = parseFloat(prompt(`Digite o número da posição ${i}:`));
}

for (let i = 0; i < n; i++) {
    if (i % 2 !== 0) {
soma+= numero[i];
    }
}

console.log("Soma dos elementos das posições ímpares:", soma);