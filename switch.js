function multiplicacao( n1, n2){
    return n1 * n2
}
function divisao( n1, n2){
    return n1 / n2
}
function subtracao( n1, n2){
    return n1 + n2
}
function adicao( n1, n2){
    return n1 - n2
}
switch(operacao){
    case'1':
    document.writeln(multiplicacao(n1, n2));break;
    case'2':
    document.writeln(divisao(n1, n2));break;
    case'3':
    document.writeln(subtracao(n1, n2));break;
    case'4':
    document.writeln(adicao(n1, n2));break;
    default:
    }
    alert("opção inválida")