var valor1, valor2, result

valor1 = parseInt(prompt("Digite um valor interiro: "))
valor2 = parseInt(prompt("Digite outro valor interiro: "))

result = valor1 + valor2

if(result>10)
{
    alert("O resultado da adição é: " + result)
}
else{
    alert("Os valores digitados não tem soma maior que 10")
}
