let numero =parseInt(prompt("Digite o numero:"))
var fatorial = 1
for(let i = 1; i<=numero ; i++){
fatorial*= i; 
} 
alert(`${numero}! = ${fatorial}`)