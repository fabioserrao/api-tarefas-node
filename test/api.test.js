const { describe, it, before, after } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// Usa um arquivo JSON temporário para não alterar seus dados reais
const TEST_FILE = path.join(__dirname, '..', 'data', 'tarefas.test.json');
process.env.DATA_FILE = TEST_FILE;

const app = require('../src/app');

describe('Testes da API de Tarefas', () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://localhost:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
    if (fs.existsSync(TEST_FILE)) {
      fs.unlinkSync(TEST_FILE);
    }
  });

//  it('GET / deve retornar status 200 e mensagem de boas-vindas', async () => {
//    const res = await fetch(`${baseUrl}/`);
//    const body = await res.json();
//    assert.strictEqual(res.status, 200);
//    assert.ok(body.mensagem);
//  });

  it('GET / deve retornar status 200 e carregar a interface HTML', async () => {
    const res = await fetch(`${baseUrl}/`);
    const html = await res.text();
    assert.strictEqual(res.status, 200);
    assert.ok(html.includes('Minhas Tarefas'));
  });


  it('POST /tarefas deve criar uma nova tarefa', async () => {
    const res = await fetch(`${baseUrl}/tarefas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo: 'Tarefa de teste automatizado' })
    });
    const body = await res.json();
    assert.strictEqual(res.status, 201);
    assert.strictEqual(body.titulo, 'Tarefa de teste automatizado');
    assert.strictEqual(body.concluida, false);
  });

  it('POST /tarefas sem titulo deve retornar erro 400', async () => {
    const res = await fetch(`${baseUrl}/tarefas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    assert.strictEqual(res.status, 400);
  });

  it('GET /tarefas deve listar as tarefas cadastradas', async () => {
    const res = await fetch(`${baseUrl}/tarefas`);
    const body = await res.json();
    assert.strictEqual(res.status, 200);
    assert.ok(Array.isArray(body));
    assert.ok(body.length >= 3);
  });
});
