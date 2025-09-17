//O ingresso do cinema tem regras:
//Preço normal: R$ 20,00
//Estudante paga metade
//Idoso com idade maior ou igual a 60 paga 30% de desconto
//Crianças menores de 12 anos pagam gratuito
//Peça o nome e idade do cliente.
//Calcule o preço do ingresso e exiba uma mensagem completa com os valores.

let nome = "João"
let idade = 20
let ingresso = 20.0

if(idade>=60){
    console.log("O valor do ingresso é:",ingresso = ingresso-(ingresso*0.30))
}else if(idade<12){
    console.log("Não precisa pagar o ingresso!")
}else if(idade>=12 && idade<18){
    console.log("O valor do ingresso é:",ingresso/2)
}else{
    console.log("O valor do ingresso é:",ingresso)
}