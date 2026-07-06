const fs = require('fs');
const { Transform } = require('stream');

const modificarTexto = new Transform({
  transform(chunk, encoding, callback) {

    // modifica o conteúdo
    const textoModificado = chunk
      .toString()
      .toUpperCase();

    // envia o dado modificado
    callback(null, textoModificado);
  }
});

const stream = fs.createReadStream('grandeArquivo.txt', 'utf8');

stream
  .pipe(modificarTexto)
  .on('data', (chunk) => {
    console.log('Novo pedaço modificado:', chunk);
  });