// Define a tabela Responsavel com os campos: nome, idade, email, senha, telefone, grauParentesco, etc.

import { DataTypes } from "sequelize";
import sequelize from "../Sequelize";

const Responsavel = sequelize.define('Responsavel', {
    nome: DataTypes.STRING,
    idade: DataTypes.STRING,
    email: DataTypes.STRING,
    senha: DataTypes.STRING,
    telefone: DataTypes.STRING,
    grauParentesco: DataTypes.STRING,
    endereco: DataTypes.STRING,
    dataNascimento: DataTypes.DATEONLY
});

export default Responsavel;