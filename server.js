import express from 'express';
import path from 'path';
import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';

// --- CONFIGURAÇÕES DO SERVIDOR (Node.js + Express) ---
const app = express();
const PORT = 3000;

// Resolvemos os caminhos de pastas (necessário ao usar "type": "module" no package.json)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- BANCO DE DADOS (SQLite3) ---
// Criamos ou abrimos o arquivo database.db
const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err.message);
  } else {
    console.log('--- A Távola Gamer [DATABASE] Conectada! ---');
    
    // Criação da Tabela de Usuários (Requisito da Sprint: Persistência de Dados)
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      senha TEXT NOT NULL
    )`, (err) => {
      if (err) console.error('Erro ao criar a tabela usuarios:', err.message);
    });
  }
});

// --- MIDDLEWARES ---
// Permite que o servidor entenda dados enviados em formato JSON
app.use(express.json());

// --- ROTAS (API) ---

// ROTA DE TESTE PRELIMINAR: Retorna uma mensagem simples para o professor validar o servidor
app.get('/', (req, res) => {
  res.send('Bem-vindo à API da Távola Gamer - Servidor Preliminar Online!');
});

// ROTA DE CADASTRO: Recebe dados do formulário e insere no SQLite
app.post('/api/registrar', (req, res) => {
  const { username, email, password } = req.body;

  // Validação básica de segurança no servidor
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios para o registro!' });
  }

  // Comando SQL para inserção (usando prepared statements para evitar SQL Injection)
  const sql = `INSERT INTO usuarios (username, email, senha) VALUES (?, ?, ?)`;
  db.run(sql, [username, email, password], function(err) {
    if (err) {
      // Tratamento de erro para e-mail duplicado
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ error: 'Este e-mail já está cadastrado na Távola!' });
      }
      return res.status(500).json({ error: 'Erro técnico ao processar o cadastro.' });
    }
    
    console.log(`[BACKEND] Novo cavaleiro registrado. ID no banco: ${this.lastID}`);
    res.status(201).json({ 
      message: 'Cavaleiro registrado legitimamente no banco de dados da Távola!',
      userId: this.lastID 
    });
  });
});

// Servindo arquivos estáticos (HTML, CSS, JS) - Ficará ATIVO abaixo da rota raiz
app.use(express.static(__dirname));

// Iniciando o servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
  *************************************************
  *                                               *
  *  A TÁVOLA GAMER - SERVIDOR RODANDO            *
  *  Escutando em: http://localhost:3000          *
  *                                               *
  *************************************************
  `);
});
