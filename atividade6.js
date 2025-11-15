let n = parseInt(prompt("Quantos itens deseja cadrastar?:"))
let vetoritens = []
let vetorvalores = []
let total = 0;

for(let i=0; i<n; i++){
    vetoritens[i] = prompt("Digite o nome do item " + (i+1) + ":");
    total += vetorvalores[i];
}
console.log("Itens cadastrados:");
for(let i=0; i<n; i++){
    
}