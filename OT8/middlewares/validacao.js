const validar = (schema, body) => {
  const { error } = schema.validate(body, {
    abortEarly: false,
    allowUnknown: false,
  });

  if (error) {
    const mensagens = error.details.map((detail) => detail.message);
    const err = new Error(mensagens.join(" | "));
    err.status = 400;
    throw err;
  }
};

module.exports = { validar };
