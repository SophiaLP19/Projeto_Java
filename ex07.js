var valor1, valor2, result

valor1 = parseInt(prompt("Digite um valor interiro: "))
valor2 = parseInt(prompt("Digite outro valor interiro: "))

result = valor1 + valor2

if(result>20)
{
    result = result + 8
    alert("Resultado: " + result)
}
else{
    result = result - 5
    alert("Resultado: " + result)
}