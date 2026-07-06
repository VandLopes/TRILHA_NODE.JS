require('dotenv').config();
const mysql = require('mysql2');

 const connection = mysql.createConnection({

    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT 
 })

 connection.connect((err) =>{

    if(err) {

        console.error('Erro ao conectar ao mySQL: ', err.message);
         return
     }

    console.log('Conectado ao MySQL');
});

module.exports = connection;



// async function main() {

//     const connection = await mysql.createConnection({

//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASS,
//     database: process.env.DB_NAME,
//     port: process.env.DB_PORT 
//     })

//     console.log('Conectado ao MySQL com sucesso!')

//     return connection; 
// }



