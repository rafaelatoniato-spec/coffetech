const express = require('express');
// ✅ BUG 1 CORRIGIDO: Importa a função de conexão com o banco
const connectDB = require('./db'); 

// ✅ BUG 2 CORRIGIDO: Cria a "loja" (instância do app)
const app = express();

const PORT = 3000;

// Variável Global para a conexão
let connection = null;

// ✅ BUG 3 CORRIGIDO: Middleware para o Express ler JSON
app.use(express.json());
// ✅ BUG 4 CORRIGIDO: Define a pasta pública para servir arquivos estáticos (index.html e style.css)
app.use(express.static('public'));

// ✅ BUG 5 CORRIGIDO: Esta rota explícita estava roubando a requisição principal. Ela deve ser removida para que app.use(express.static('public')) possa servir o index.html
/*
app.get('/', (req, res) => {
  res.send('Erro! Você caiu na rota errada e o site não carregou.');
});
*/

// --- INÍCIO DAS NOVAS ROTAS ---

// ROTA 1: LISTAR USUÁRIOS (READ)
app.get('/usuarios', async (req, res) => {
  try {
    const [rows] = await connection.query('SELECT * FROM usuarios');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao buscar usuários');
  }
});

// ROTA 2: CRIAR USUÁRIO (CREATE)
app.post('/usuarios', async (req, res) => {
  const { nome, email } = req.body; // Pega o que o frontend enviou
  try {
    // As '?' são substituídas pelos valores do array (segurança contra hackers)
    await connection.query('INSERT INTO usuarios (nome, email) VALUES (?, ?)', [nome, email]);
    res.status(201).send('Usuário criado com sucesso!');
  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao criar usuário');
  }
});

// ROTA 3: DELETAR USUÁRIO (DELETE)
app.delete('/usuarios/:id', async (req, res) => {
  const { id } = req.params; // Pega o ID que veio na URL
  try {
    await connection.query('DELETE FROM usuarios WHERE id = ?', [id]);
    res.send('Usuário apagado!');
  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao apagar');
  }
});

// --- FIM DAS NOVAS ROTAS ---

const startServer = async () => {
  try {
    // ✅ BUG 6 CORRIGIDO & VARIÁVEL GLOBAL: Guardamos a conexão na variável global e a ordem está correta
    connection = await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });

  } catch (error) {
    console.error('Falha ao iniciar:', error);
    process.exit(1); // É bom sair se o banco falhar
  }
};

// ✅ BUG 7 CORRIGIDO: A função foi definida, mas precisava ser executada!
startServer();