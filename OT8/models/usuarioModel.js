const pool = require("../config/database");

const criarUsuario = async ({ nome, email, senha }) => {
  const query = "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)";
  const [result] = await pool.execute(query, [nome, email, senha]);
  return result;
};

const listarUsuarios = async ({ nome, limit, offset }) => {
  const query = `SELECT id, nome, email FROM usuarios WHERE nome LIKE ? ORDER BY id ASC LIMIT ? OFFSET ?`;
  const [rows] = await pool.execute(query, [`%${nome}%`, limit, offset]);
  return rows;
};

const buscarUsuarioPorId = async (id) => {
  const query = "SELECT id, nome, email FROM usuarios WHERE id = ?";
  const [rows] = await pool.execute(query, [id]);
  return rows[0];
};

const atualizarUsuario = async (id, dados) => {
  const campos = [];
  const valores = [];

  if (dados.nome) {
    campos.push("nome = ?");
    valores.push(dados.nome);
  }
  if (dados.email) {
    campos.push("email = ?");
    valores.push(dados.email);
  }
  if (dados.senha) {
    campos.push("senha = ?");
    valores.push(dados.senha);
  }

  if (campos.length === 0) {
    return;
  }

  const query = `UPDATE usuarios SET ${campos.join(", ")} WHERE id = ?`;
  valores.push(id);

  await pool.execute(query, valores);
};

const excluirUsuario = async (id) => {
  const query = "DELETE FROM usuarios WHERE id = ?";
  await pool.execute(query, [id]);
};

module.exports = {
  criarUsuario,
  listarUsuarios,
  buscarUsuarioPorId,
  atualizarUsuario,
  excluirUsuario,
};
