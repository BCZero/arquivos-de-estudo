const produto = "Caneta";
const preco = 2.5;
const quantidade = 3;

const precoFinal = preco * quantidade;
const mensagem = `${quantidade} unidades de ${produto} custam R$ ${precoFinal.toFixed(2)}`;

console.log(mensagem);
alert(mensagem);