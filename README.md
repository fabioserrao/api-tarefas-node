# API REST de Tarefas (Node.js + Docker)

![Preview da Aplicação](docs/preview.png)

[![CI Status](https://github.com/fabioserrao/api-tarefas-node/actions/workflows/ci.yml/badge.svg)](https://github.com/fabioserrao/api-tarefas-node/actions/workflows/ci.yml)

API simples desenvolvida em Node.js com Express para gerenciamento de tarefas (CRUD em memória), configurada com Docker, Docker Compose e Dev Containers.

## Como executar

### Com Docker Compose
```bash
docker compose up -d --build
```
Acesse: `http://localhost:3000/tarefas`

### Com VS Code Dev Containers
1. Abra a pasta no VS Code.
2. Pressione `Ctrl + Shift + P` e selecione **Dev Containers: Reopen in Container**.
3. No terminal interno, execute `npm run dev`.
