import fs from 'fs';

fs.readFile('teste.json', 'utf8', (erro, dados) => {

    if (erro) {
      console.log('Erro ao ler arquivo:', erro);
      return;
    }
  
    const usuario = JSON.parse(dados);
  
    console.log('Nome:', usuario.nome);
    console.log('Idade:', usuario.idade);
    console.log('Cidade:', usuario.cidade);
    console.log('Profissão:', usuario.profissao);
  
  });