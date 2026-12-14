const nome = prompt("Qual o seu nome ? ");
const idade = prompt("Quantos anos você tem ? ");
const linguagem = prompt("Qual a linguagem de programação que você está estudando ? ");

console.log( `Olá ${nome}, você tem ${idade} anos e já está aprendendo ${linguagem}!`);

alert(`Olá ${nome}, você tem ${idade} anos e já está aprendendo ${linguagem}!`);

const resposta = prompt("Você gosta de estudar programação ? responda com o número 1 para SIM ou 2 para NÃO");

if( resposta == "1" || resposta == 1) {
    console.log("Muito bom! continue estudando e você terá muito sucesso.");
    alert("Muito bom! continue estudando e você terá muito sucesso.");
} else if ( resposta == "2" || resposta == 2){
    console.log("Ahh que pena... Já tentou aprender outras linguagens?");
    alert("Ahh que pena... Já tentou aprender outras linguagens?");
} else {
    console.log("Essa Resposta não é válida!");
    alert("Essa Resposta não é válida!");
}