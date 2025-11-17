// importa a classe Sequelize
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Cria uma nova instância de conexão com o banco de dados
const db = new Sequelize(
    process.env.DB_NAME, // nome do banco 
    process.env.DB_USER, // Usuário administrador do banco
    process.env.DB_PASS, // senha do banco
    {
        host: process.env.DB_HOST, // onde o banco está
        dialect: "postgres", // o tipo do banco
        port: Number(process.env.DB_PORT),
        dialectOptions: {
            ssl: {require: true, rejectUnauthorized: false},
        },
        logging: false, //retira os textos de código no console após inicio do banco
    }
);

db.authenticate().then((function(){
    console.log("Conectado ao banco com sucesso")
})).catch(function(erro){
    console.log("Erro ao conectar ao banco de dados: " + erro)
});

export default db;

  

//node --watchapp.js
//cors = npm install cors --strict-ssl=false 
//npm install --save pg pg-hstore = postgres
//