const express = require('express');
require('dotenv').config();

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.get('/',(req, res) =>{
    res.send('Hello world')
})

app.get('/usuarios',(req,res) =>{})

app.listen(PORT,() => {
    console.log(`Servidor rodando na porta ${PORT}`)
})