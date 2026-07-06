const express = require('express');

require('dotenv').config();

const pool = require('./db');

const app = express();

const PORT = Number(process.env.PORT || 3000);

app.use(express.json());

//create

app.post('/usuarios', async(req,res) =>{
    
    const { nome, email} = req.body || {};

    if (!nome || !email) return res.status(400).json({ error: 'nome e email são obrigatorios'})

    try {

        const [result] = await pool.execute('INSERT INTO usuarios (nome, email) VALUES (?, ?)',[nome,email]);
    
        return res.status(201).json({ id: result.insertId, nome, email});
    
    } catch (err){

        return res.status(500).json({ error: err.message})
    }

})

// Read
app.get('/usuarios', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM usuarios ORDER BY id DESC');
        return res.json(rows);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// Update
app.put('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body || {};
    if(!nome || !email) return res.status(400).json({ error: 'nome e email são obrigatórios' });

    try {
        const [result] = await pool.execute(
            'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
            [nome, email, id]
        );

        if(result.affectedRows === 0) return res.status(404).json({ error: 'Usuário não encontrado' });
        return res.json({ message: 'Usuário atualizado com sucesso' });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// Delete
app.delete('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.execute('DELETE FROM usuarios WHERE id = ?', [id]);
        if(result.affectedRows === 0) return res.status(404).json({ error: 'Usuário não encontrado' });
        return res.json({ message: 'Usuário excluído com sucesso' });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});


async function testarConexao() {
    try {
        const connection = await pool.getConnection();
        console.log('Conectado ao MySQL com sucesso!');
        connection.release();
    } catch (err) {
        console.error('Erro ao conectar no MySQL:', err.message);
    }
}

testarConexao();

app.listen(PORT, () => console.log(` CRUD rodando na porta ${PORT}`));

