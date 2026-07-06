const frase = 'Hellou world!';

const buffer = Buffer.from(frase);

console.log(buffer)

const binario = [...buffer]
  .map(byte => byte.toString(2).padStart(8, '0'));

console.log(binario);