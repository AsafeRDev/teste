// Aqui serve para criar uma conexão com o banco de dados MYSQL

import { Sequelize } from "sequelize";

// 1° Nome do Banco
// 2° Usuário
// 3° Senha

const sequelize = new Sequelize('root', 'usuario', 'senha', {
    host: 'localhost',
    dialect: 'mysql'
});

export default sequelize;