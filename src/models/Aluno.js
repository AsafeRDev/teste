// Define a tabela Aluno com os campos: nome e idade.

import { DataTypes } from "sequelize";
import sequelize from "../Sequelize";

const Aluno = sequelize.define('Aluno', {
    nome: DataTypes.STRING,
    idade: DataTypes.INTEGER
});

export default Aluno;