let quantidade = parseInt(prompt("Quantos números:"))
var pares = 0
const numeros = []

for(let i=0; i<quantidade; i++){
    numeros[i] = prompt()
    if(numeros[i] % 2 == 0)
        pares++
}
document.writeln(`<b>Numeros informados</b><br>`)
for(let i=0; i<quantidade; i++){
    document.writeln(numeros[i])
}
document.writeln(`<br>quantidade de pares: ${pares}`)