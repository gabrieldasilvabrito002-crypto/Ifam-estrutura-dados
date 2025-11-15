let n = parseInt(prompt("Digite o número de disciplinas"))
let nota = []
let soma = 0
let media

for (let i = 0; i<n; i++){
    nota[i]= parseFloat(prompt("Informe a nota") + (i+1))
    soma += nota[i]
}
media = soma/n
if(media <6){
    alert("reprovado por média:" + media.toFixed(2))
}else{
    alert("aprovado por média:" + media.toFixed(2))
}