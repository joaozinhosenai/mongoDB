const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(express.json());
app.use(cors());

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Conexão MongoDB
mongoose.connect('mongodb://localhost:27017/cadastro')
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.log(err));

const Pessoa = require('./models/pessoa');

// ==================== CRUD ====================

/** CREATE - cria uma rota post 
 * POST http://localhost:3000/pessoas 
 * req → contém os dados enviados pelo cliente
 * res → é a resposta que vamos devolver 
 * cria uma pessoa com os dados do body
 * salva no banco 
 * pega a resposta **/

app.post('/pessoas', async (req, res) => {
  const pessoa = new Pessoa(req.body);
  const salva = await pessoa.save();
  res.json(salva);
});

// READ
app.get('/pessoas', async (req, res) => {
  const pessoas = await Pessoa.find();
  res.json(pessoas);
});

// UPDATE
app.put('/pessoas/:id', async (req, res) => {
  const atualizada = await Pessoa.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(atualizada);
});

// DELETE
app.delete('/pessoas/:id', async (req, res) => {
  await Pessoa.findByIdAndDelete(req.params.id);
  res.json({ mensagem: "Pessoa removida" });
});

// Servidor
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});