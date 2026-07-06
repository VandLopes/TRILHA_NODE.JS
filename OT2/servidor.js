const http = require('http');

const server = http.createServer((req,res) =>{

    res.statusCode = 200;
    res.setHeader('Content-type','text/plain')
    res.end('Bem vindo ao Node Js!')
});

server.listen(3000, () =>{
    console.log('Servidor rodando em http://localhost:3000')
});