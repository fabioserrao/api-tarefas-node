const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());

// Caminho do arquivo JSON dentro da pasta data/
const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'tarefas.json');

// Garante que a pasta e o arquivo existam ao iniciar
function inicializarArquivo() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const iniciais = [
      { id: 1, titulo: 'Configurar Docker no Debian 13', concluida: true },
      { id: 2, titulo: 'Adicionar persistência em JSON', concluida: false }
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(iniciais, null, 2));
  }
}

// Funções auxiliares de leitura e escrita
function lerTarefas() {
  const conteudo = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(conteudo);
}

function salvarTarefas(tarefas) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tarefas, null, 2));
}

inicializarArquivo();

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Tarefas com persistência JSON rodando!',
    rotas: ['/tarefas']
  });
});

// Listar todas as tarefas
app.get('/tarefas', (req, res) => {
  const tarefas = lerTarefas();
  res.json(tarefas);
});

// Criar nova tarefa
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

// Atualizar status ou título da tarefa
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

// Remover tarefa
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

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
