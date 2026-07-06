const http = require('http');

const server = http.createServer((req, res) => {

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');

    // rota inicial
    if (req.url === '/') {

        res.end('Bem vindo ao Node.js!');

    }

    // rota sobre
    else if (req.url === '/sobre') {

        res.end('Pagina sobre o sistema');

    }

    // rota produtos
    else if (req.url === '/produtos') {

        res.end('Lista de produtos');

    }

    // rota contato
    else if (req.url === '/contato') {

        res.end('Pagina de contato');

    }

    // rota nao encontrada
    else {

        res.statusCode = 404;
        res.end('Rota nao encontrada');

    }

});

server.listen(3000, () => {

    console.log('Servidor rodando em http://localhost:3000');

});
