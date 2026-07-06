const Joi = require("joi");

const criarUsuarioSchema = Joi.object({
  nome: Joi.string().min(3).required().messages({
    "string.base": "O nome deve ser um texto.",
    "string.empty": "O nome é obrigatório.",
    "string.min": "O nome deve ter pelo menos 3 caracteres.",
    "any.required": "O nome é obrigatório.",
  }),
  email: Joi.string().email().required().messages({
    "string.base": "O email deve ser um texto.",
    "string.email": "O email deve ser um email válido.",
    "string.empty": "O email é obrigatório.",
    "any.required": "O email é obrigatório.",
  }),
  senha: Joi.string().min(6).required().messages({
    "string.base": "A senha deve ser um texto.",
    "string.empty": "A senha é obrigatória.",
    "string.min": "A senha deve ter pelo menos 6 caracteres.",
    "any.required": "A senha é obrigatória.",
  }),
});

const atualizarUsuarioSchema = Joi.object({
  nome: Joi.string().min(3).messages({
    "string.base": "O nome deve ser um texto.",
    "string.min": "O nome deve ter pelo menos 3 caracteres.",
  }),
  email: Joi.string().email().messages({
    "string.base": "O email deve ser um texto.",
    "string.email": "O email deve ser um email válido.",
  }),
  senha: Joi.string().min(6).messages({
    "string.base": "A senha deve ser um texto.",
    "string.min": "A senha deve ter pelo menos 6 caracteres.",
  }),
})
  .min(1)
  .messages({
    "object.min": "É necessário informar pelo menos um campo para atualização.",
  });

module.exports = {
  criarUsuarioSchema,
  atualizarUsuarioSchema,
};
