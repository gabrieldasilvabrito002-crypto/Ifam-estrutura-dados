let n = parseInt(prompt("Digite o número:"))
const vetor =[]
for(let i=0; i<n; i++){
    vetor[1]=parseInt(prompt("Informe o número"));
}
document.writeln(`os números digitados foram armazenados:`)
for(let i=0; i<n; i++){
    document.writeln(vetor[i])
}