const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let tarefas = [
  { id: 1, titulo: 'Configurar Docker no Debian 13', concluida: true },
  { id: 2, titulo: 'Subir projeto no GitHub', concluida: false }
];

// Rota raiz (status da API)
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Tarefas rodando!',
    rotas_disponiveis: ['/tarefas']
  });
});

// Listar todas as tarefas
app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

// Criar nova tarefa
app.post('/tarefas', (req, res) => {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ erro: 'O campo titulo é obrigatório' });
  }
  const novaTarefa = {
    id: tarefas.length ? tarefas[tarefas.length - 1].id + 1 : 1,
    titulo,
    concluida: false
  };
  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
});

// Atualizar status da tarefa
app.put('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id);
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }
  tarefa.titulo = req.body.titulo ?? tarefa.titulo;
  tarefa.concluida = req.body.concluida ?? tarefa.concluida;
  res.json(tarefa);
});

// Remover tarefa
app.delete('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tarefas.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }
  tarefas.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
