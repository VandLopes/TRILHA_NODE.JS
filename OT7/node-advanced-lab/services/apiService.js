const axios = require("axios");
const logger = require("./logger");

async function fetchUsers() {
  try {
    logger.info("Consultando API pública de usuários");
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );
    return response.data;
  } catch (error) {
    logger.error(`Falha ao consultar a API pública: ${error.message}`);
    throw error;
  }
}

module.exports = { fetchUsers };
