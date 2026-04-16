# Fundamentos Node.js

Projeto de backend em Node.js que implementa uma API REST simples para gerenciamento de usuários usando HTTP nativo e persistência em arquivo JSON.

## Tecnologias

- Node.js (ES Modules)
- `node:http`
- `fs/promises`
- JSON como banco de dados leve (`db.json`)

## Estrutura principal

- `src/server.js` - cria o servidor HTTP e faz o roteamento
- `src/routes.js` - define as rotas da API
- `src/database.js` - classe de persistência lendo/escrevendo em `db.json`
- `src/middlewares/json.js` - parse de corpo JSON
- `src/utils/build-route-path.js` - montagem de rotas com parâmetros

## Requisitos

- Node.js 18+ (ou versão compatível com ESM e `node --watch`)

## Instalação

```bash
npm install
```

> Não há dependências externas neste projeto; os módulos usados são nativos do Node.js.

## Execução

```bash
npm run dev
```

O servidor ficará disponível em `http://localhost:3333`.

## Endpoints

### Listar usuários

- `GET /users`
- `GET /users?search=<termo>`

Retorna todos os usuários ou filtra por `name` ou `email` usando o parâmetro `search`.

### Criar usuário

- `POST /users`
- Body JSON:
  - `name`
  - `email`

Retorna `201 Created` se o usuário for persistido com sucesso.

### Atualizar usuário

- `PUT /users/:id`
- Body JSON:
  - `name`
  - `email`

Retorna `204 No Content` quando a atualização ocorrer.

### Deletar usuário

- `DELETE /users/:id`

Retorna `204 No Content` quando a exclusão for concluída.

## Persistência

Os dados são armazenados em `db.json` no formato JSON e mantidos pelo `src/database.js`.

## Observações

- O servidor usa JSON para comunicação e define `Content-Type: application/json` em todas as respostas.
- Rotas não encontradas retornam `404 not found`.
