const connection = require('./conexao')


    const usuario = {nome: 'Joao', email: 'joao@gmail.com'};

    // Create

    connection.query ('INSERT INTO usuarios (nome, email) VALUES (?,?)', [usuario.nome, usuario.email],
    (err) => {
        if(err) {
            console.error('Erro ao inserir dados:',err);
            return
        }

        console.log('Usuario inserido com sucesso!')
    }
    )

    // Read    

    connection.query('SELECT * FROM usuarios',(err, results)=>{

        if (err) throw err;
        console.table(results)
    });

    // Update
    
    connection.query('UPDATE usuarios SET nome = ? WHERE id = ?', ['Carlos',1],
        (err) => {
            if(err) throw err;
            console.log('Usuario atualizado com sucesso!')
        }
    )

    // Delete

    connection.query('DELETE FROM usuarios WHERE id = ?',[12],
        (err) => {
            if(err) throw err;
            console.log('Usuario excluido com sucesso!')
        }
    );

