//Crie um algoritmo que tenha 3 alunos cada aluno tenha duas notas; 
//E calcule a média e diga se foi aprovado ou reprovado (média >= 7);
//Use a até a segunda casa decimal; 
//Exiba o nome do aluno e a nota, utilize a crase para exibir os dados;
//Desafio faça com objetos

let aluno1 = {
    nome: 'João',
    nota1: 6.5,
    nota2: 3.1
}

let aluno2 = {
    nome: 'Guilherme',
    nota1: 7.5,
    nota2: 5.1
}

let aluno3 = {
    nome: 'Giovana',
    nota1: 8.5,
    nota2: 9.1
}

let media1 = (aluno1.nota1 + aluno1.nota2)/2
let media2 = (aluno2.nota1 + aluno2.nota2)/2
let media3 = (aluno3.nota1 + aluno3.nota2)/2

if(media1>=7){
    console.log(`O aluno ${aluno1.nome} foi aprovado com a média ${media1.toFixed(2)}`)
}else{
    console.log(`O aluno ${aluno1.nome} foi reprovado com a média ${media1.toFixed(2)}`) 
}

if(media2>=7){
    console.log(`O aluno ${aluno2.nome} foi aprovado com a média ${media2.toFixed(2)}`)
}else{
    console.log(`O aluno ${aluno2.nome} foi reprovado com a média ${media2.toFixed(2)}`) 
}

if(media3>=7){
    console.log(`O aluno ${aluno3.nome} foi aprovado com a média ${media3.toFixed(2)}`)
}else{
    console.log(`O aluno ${aluno3.nome} foi reprovado com a média ${media3.toFixed(2)}`) 
}