const usuarioModel = require("../models/usuarioModel");
const { validar } = require("../middlewares/validacao");
const {
  criarUsuarioSchema,
  atualizarUsuarioSchema,
} = require("../validators/usuarioSchema");

const criarUsuario = async (req, res, next) => {
  try {
    validar(criarUsuarioSchema, req.body);

    const { nome, email, senha } = req.body;
    const novoUsuario = await usuarioModel.criarUsuario({ nome, email, senha });

    res.status(201).json({ id: novoUsuario.insertId, nome, email });
  } catch (error) {
    next(error);
  }
};

const listarUsuarios = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 10, 100);
    const nome = req.query.nome || "";

    const offset = (page - 1) * limit;
    const usuarios = await usuarioModel.listarUsuarios({ nome, limit, offset });

    res.json({ page, limit, usuarios });
  } catch (error) {
    next(error);
  }
};

const buscarUsuarioPorId = async (req, res, next) => {
  try {
    const { id } = req.params;
    const usuario = await usuarioModel.buscarUsuarioPorId(id);

    if (!usuario) {
      return res
        .status(404)
        .json({ status: 404, message: "Usuário não encontrado." });
    }

    res.json(usuario);
  } catch (error) {
    next(error);
  }
};

const atualizarUsuario = async (req, res, next) => {
  try {
    validar(atualizarUsuarioSchema, req.body);

    const { id } = req.params;
    const usuarioExistente = await usuarioModel.buscarUsuarioPorId(id);

    if (!usuarioExistente) {
      return res
        .status(404)
        .json({ status: 404, message: "Usuário não encontrado." });
    }

    await usuarioModel.atualizarUsuario(id, req.body);
    const usuarioAtualizado = await usuarioModel.buscarUsuarioPorId(id);

    res.json(usuarioAtualizado);
  } catch (error) {
    next(error);
  }
};

const excluirUsuario = async (req, res, next) => {
  try {
    const { id } = req.params;
    const usuarioExistente = await usuarioModel.buscarUsuarioPorId(id);

    if (!usuarioExistente) {
      return res
        .status(404)
        .json({ status: 404, message: "Usuário não encontrado." });
    }

    await usuarioModel.excluirUsuario(id);
    res.json({ message: "Usuário excluído com sucesso." });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  criarUsuario,
  listarUsuarios,
  buscarUsuarioPorId,
  atualizarUsuario,
  excluirUsuario,
};
