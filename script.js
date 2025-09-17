//Um restaurante tem o seguinte cardápio:
//1 → Pizza
//2 → Hambúrguer
//3 → Salada
//4 → Refrigerante
//Peça para o usuário escolher uma opção (número).
//Use uma forma para  mostrar a comida escolhida.

let cardapio = 5;

switch(cardapio){
    case 1:
        console.log("Pizza!")
        break

    case 2: 
        console.log("Hamburguer!")
        break

    case 3:
        console.log("Salada!")
        break

    case 4:
        console.log("Refrigerante!")
        break

    default:
        console.log("Opção inválida!")
        break
}