const dataAtual = new Date();

const dataFormatada = dataAtual.toLocaleDateString('pt-BR');

const horaFormatada = dataAtual.toLocaleTimeString('pt-BR');

console.log('Data:', dataFormatada);
console.log('Hora:', horaFormatada);