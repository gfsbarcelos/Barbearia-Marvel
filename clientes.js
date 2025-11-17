import db from "./db.js";
import { Sequelize } from "sequelize";

//define = create
const Clientes = db.define("Clientes", {
    nome: {
        type: Sequelize.STRING,
        allowNull: false //não aceita nulo
    },
    telefone: {
        type: Sequelize.STRING,
        allowNull: false //não aceita nulo
    },
    endereco: {
        type: Sequelize.STRING,
        allowNull: false //não aceita nulo
    },
    data_Nasc: {
        type: Sequelize.DATEONLY,
        allowNull: false //não aceita nulo
    },
});

//sync = sicronizar
Clientes.sync({force:false});

export default Clientes;