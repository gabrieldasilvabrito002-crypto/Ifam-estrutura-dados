let n = parseInt(prompt("Quantos números deseja digitar?"))
let numero = []
let soma = 0;

for (let i = 0; i < n; i++) {
    numero[i] = parseFloat(prompt("Didite o número " + (i+1) + ":"));
    soma += numero[i];
}
 
if (soma > 100) {
    console.log("Os números digitados foram:", numero);
    console.log("A soma dos números é:" + soma);
}else{
console.log("A soma (" + soma +")não é maior que 100.");

}
