let Itens =prompt(" Quantos itens tem no carrinho:")
var valor =0, produto =0
document.writeln(`<br>Mercadinho do Gabriel </b><br>`)
for(let i= 1; i<=Itens ; i++){
    produto = parseFloat(prompt(`Preço do item ${i}`))
    valor+=produto
    document.writeln(`Item ${i} = R$ ${produto}<br>`)
}
document.writeln(`Valor da compra R$ ${valor}`)