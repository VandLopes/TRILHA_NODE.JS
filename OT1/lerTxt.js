import fs from 'fs';

fs.readFile('texto.txt','utf-8',(erro, dados) =>{

    if(erro){
      console.log('Erro ao ler arquivo',erro);
      return;
    }
    console.log(dados);
});