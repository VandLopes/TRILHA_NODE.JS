import chalk from 'chalk';

console.log("Bem vindo ao node.js!")

console.log("Essa mensagem ocorreu em 1 segundo")

setTimeout(() => {
    console.log('Essa mensagem ocorreu depois de 2 segundos')
},2000)

setTimeout(() => {
    console.log('Essa mensagem ocorreu depois de 3 segundos')
},3000)

console.log(chalk.green('Texto em verde!'));


