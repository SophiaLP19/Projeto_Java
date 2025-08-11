var v1, v2, op, result, soma, subtracao, divisao, multiplicacao

v1 = parseInt(prompt("Digite um valor: "))
v2 = parseInt(prompt("Digite outro valor: "))
op = parseInt(prompt("Digite a operação: "))
soma = parseInt(v1+v2)
subtracao = parseInt(v1-v2)
divisao = parseInt(v1/v2)
multiplicacao = parseInt(v1*v2)

if(op==soma)
{
    result = soma
    alert("Resultado: "+ result)
}
if(op==subtração)
{
    result = v1-v2
    alert("Resultado: "+ result)
}
if(op==divisão)
{
    result = v1/v2
    alert("Resultado: "+ result)
}
if(op==multiplicação)
{
    result = v1*v2
    alert("Resultado: "+ result)
}

