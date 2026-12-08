const produto = "Caneta";
const preco = 2.5;
const quantidade = 3;

const precoFinal = preco * quantidade;
const mensagem = `${quantidade} unidades de ${produto} custam R$ ${precoFinal.toFixed(2)}`;

console.log(mensagem);
alert(mensagem);

const limpo = " maria silva ".trim().toUpperCase();
console.log(limpo, limpo.length);

let total = 0; 
total = total + 5;
console.log("O total é ",  total);