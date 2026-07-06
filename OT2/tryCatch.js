const fs = require('fs');

const stream = fs.createReadStream('exemploArquivo.txt','utf8');
stream.on('data',(chunk) =>{
    console.log('Novo pedaço recebido', chunk)
})

try {
    const data = fs.readFileSync('inexistente.txt','utf8');
} catch (err) {
    console.error('Erro ao ler o arquivo', err.message);
};
