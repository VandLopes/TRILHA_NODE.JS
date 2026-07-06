# Node Advanced Lab

Aplicação completa em Node.js para demonstrar conceitos avançados estudados na disciplina de aplicações avançadas com Node.js.

## Funcionalidades

- Async/Await com consumo de API pública
- Worker Threads para execução assíncrona de tarefas pesadas
- Socket.IO para chat em tempo real
- Cluster para escalonamento multi-core
- Child Process para coletar informações do sistema
- Winston para logging profissional
- PM2 para execução e monitoramento

## Tecnologias

- Node.js
- Express
- Socket.IO
- Winston
- PM2
- Worker Threads
- Cluster
- Child Process

## Arquitetura

A aplicação segue uma arquitetura MVC simplificada com separação em:

- controllers: recebimento das requisições
- services: integração com APIs e regras de negócio
- routes: definição das rotas
- socket: manipulação do chat em tempo real
- workers: execução de tarefas pesadas fora do loop principal

## Instalação

```bash
npm install
```

## Execução

```bash
npm start
```

## Execução em modo de desenvolvimento

```bash
npm run dev
```

## Execução com cluster

```bash
npm run cluster
```

## PM2

```bash
npm install -g pm2
pm2 start cluster.js
pm2 list
pm2 logs
pm2 monit
pm2 stop all
```

## Estrutura de pastas

```text
node-advanced-lab/
├── server.js
├── cluster.js
├── package.json
├── README.md
├── routes/
├── controllers/
├── services/
├── workers/
├── child/
├── logs/
└── public/
```

## Fluxo da aplicação

1. O usuário acessa a página inicial.
2. As rotas consomem API externa, executam worker threads e child process.
3. O chat usa Socket.IO para sincronizar mensagens entre clientes.
4. O cluster inicia múltiplos workers para aproveitar os núcleos do processador.

## Screenshots

- Tela inicial: [em breve]
- Chat: [em breve]
- Logs: [em breve]
