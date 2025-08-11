var nt1, nt2, nt3, nt4, media
nt1 = parseFloat(prompt("Digite sua primeira nota: "))
nt2 = parseFloat(prompt("Digite sua segunda nota: "))
nt3 = parseFloat(prompt("Digite sua terceira nota: "))
nt4 = parseFloat(prompt("Digite sua quarta nota: "))

media = (nt1 + nt2 + nt3 + nt4)/4

if(media<7.0)
{
    alert("Reprovado!")
}
else{
    alert("Aprovado!")
}

