# API RESTful de Usuários

API de exemplo em Node.js usando Express, MySQL, Joi e Swagger, com estrutura em camadas.

## Estrutura de pastas

- `config/` - Conexão com o banco de dados via `mysql2/promise`.
- `controllers/` - Lógica das requisições e orquestração entre validação e modelo.
- `middlewares/` - Middlewares globais para logger, validação e tratamento de erros.
- `models/` - Acesso ao banco de dados e queries SQL.
- `routes/` - Rotas da API.
- `validators/` - Schemas Joi para validação de dados.
- `app.js` - Configuração principal do servidor Express.
- `swagger.json` - Documentação OpenAPI para `swagger-ui-express`.
- `schema.sql` - Script para criar o banco `seguranca_demo` e a tabela `usuarios`.

## Instalação

1. Entre na pasta do projeto:

```bash
cd OT8
```

2. Instale as dependências:

```bash
npm install
```

## Configuração do banco

1. Crie um arquivo `.env` baseado em `.env.example`:

```bash
copy .env.example .env
```

2. Ajuste as variáveis de ambiente conforme seu ambiente MySQL.

3. Rode o script SQL para criar o banco e a tabela:

```bash
mysql -u seu_usuario -p < schema.sql
```

> Se estiver usando uma ferramenta gráfica, importe o arquivo `schema.sql`.

## Executando a aplicação

```bash
npm start
```

ou em modo de desenvolvimento:

```bash
npm run dev
```

A API ficará disponível em `http://localhost:3000`.

## Documentação Swagger

Abra `http://localhost:3000/api-docs` no navegador para ver a documentação interativa.

## Endpoints principais

- `POST /api/usuarios`
- `GET /api/usuarios`
- `GET /api/usuarios/:id`
- `PUT /api/usuarios/:id`
- `DELETE /api/usuarios/:id`

## Exemplos de requisições

### 1. Criar usuário válido

```bash
curl -X POST http://localhost:3000/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Marina Costa","email":"marina@exemplo.com","senha":"senha123"}'
```

### 2. Criar usuário inválido

```bash
curl -X POST http://localhost:3000/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Jo","email":"joexemplo.com","senha":"123"}'
```

### 3. Listar usuários com paginação e filtro por nome

```bash
curl "http://localhost:3000/api/usuarios?page=1&limit=5&nome=ana"
```

### 4. Atualização parcial

```bash
curl -X PUT http://localhost:3000/api/usuarios/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Ana Maria"}'
```

### 5. Exclusão de ID inexistente

```bash
curl -X DELETE http://localhost:3000/api/usuarios/9999"
```

## Observações

- O projeto usa prepared statements para evitar injeção de SQL.
- A validação é feita por Joi antes de qualquer operação no banco.
- O middleware de erro centralizado garante respostas JSON padronizadas.
