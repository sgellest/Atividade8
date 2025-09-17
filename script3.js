//O programa deve analisar a idade e mostrar:
//Não pode votar se a idade for menor que 16 anos.
//Voto opcional se a idade estiver entre 16 e 17 anos ou maior que 70 anos.
//Voto obrigatório se a idade estiver entre 18 e 70 anos.

let idade = 18

if(idade<16){
    console.log("Você não tem idade para votar!")
}else if(idade==16||idade==17||idade>70){
    console.log("Seu voto não é obrigatório!")
}else{
    console.log("Seu voto é obrigatório")
}