const fs = require('fs');

fs.writeFile('arquivo.txt','Meu nome é vanderlei Lópes de Medeiros',(err) =>{

    if(err) throw err;
    console.log('Arquivo criado com sucesso!')
});

const conteudo = fs.readFileSync('arquivo.txt','utf8');
console.log(conteudo)

