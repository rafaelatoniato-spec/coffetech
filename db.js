const mysql = require('mysql2/promise');

// ✅ BUG 8 CORRIGIDO: Importa e executa o dotenv para carregar as variáveis do .env
require('dotenv').config();

const connectDB = async () => {
try {
// ✅ BUG 9 CORRIGIDO: Os nomes das variáveis foram ajustados para bater com o arquivo .env (de MYSQL_XXX para DB_XXX)

const connection = await mysql.createConnection({
host: process.env.DB_HOST, 
user: process.env.DB_USER,
password: process.env.DB_PASSWORD,
database: process.env.DB_NAME
});

 console.log('🔌 MySQL Conectado com Sucesso!');
return connection;

 } catch (error) {
 console.error('Erro ao conectar ao MySQL:', error.message);
 process.exit(1);
}
};

// ✅ BUG 10 CORRIGIDO: Estamos exportando um objeto {}, mas o server.js espera uma função direta.
module.exports = connectDB; // Exporta a função diretamente