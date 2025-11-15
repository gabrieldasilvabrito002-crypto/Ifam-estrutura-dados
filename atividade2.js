let numero =parseInt(prompt("Digite o número:"))
let vetor = []
for(let i=0; i<numero; i++){
   vetor [i] = prompt("Digite o valor" +(i+1+ ":"));
}
for(let i = numero - 1; i>=0; i--){
    document.writeln(vetor[i]+ "<br>")
}