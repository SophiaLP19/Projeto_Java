var num

num = parseInt(prompt("Digite um número: "))

if(num<0)
{
    num = num + 100
    alert("Valor: "+ num)
}
else{
    alert("Valor: "+ num)
}