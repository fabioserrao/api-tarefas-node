const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// Permite usar um arquivo diferente durante os testes
const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = process.env.DATA_FILE || path.join(DATA_DIR, 'tarefas.json');

function inicializarArquivo() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const iniciais = [
      { id: 1, titulo: 'Configurar Docker no Debian 13', concluida: true },
      { id: 2, titulo: 'Adicionar persistência em JSON', concluida: false }
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(iniciais, null, 2));
  }
}

function lerTarefas() {
  inicializarArquivo();
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function salvarTarefas(tarefas) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tarefas, null, 2));
}

//app.get('/', (req, res) => {
//  res.json({
//    mensagem: 'API de Tarefas com persistência JSON rodando!',
//    rotas: ['/tarefas']
//  });
//});

app.get('/tarefas', (req, res) => {
  res.json(lerTarefas());
});

app.post('/tarefas', (req, res) => {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ erro: 'O campo titulo é obrigatório' });
  }
  const tarefas = lerTarefas();
  const novaTarefa = {
    id: tarefas.length ? tarefas[tarefas.length - 1].id + 1 : 1,
    titulo,
    concluida: false
  };
  tarefas.push(novaTarefa);
  salvarTarefas(tarefas);
  res.status(201).json(novaTarefa);
});

app.put('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id);
  const tarefas = lerTarefas();
  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }

  tarefa.titulo = req.body.titulo ?? tarefa.titulo;
  tarefa.concluida = req.body.concluida ?? tarefa.concluida;
  salvarTarefas(tarefas);
  res.json(tarefa);
});

app.delete('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id);
  const tarefas = lerTarefas();
  const index = tarefas.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }

  tarefas.splice(index, 1);
  salvarTarefas(tarefas);
  res.status(204).send();
});

module.exports = app;
