// Define a tabela Endereco para vincular ao Responsável.

import { DataTypes } from "sequelize";
import sequelize from "../Sequelize";

const Endereco = sequelize.define('Endereco', {
    rua: DataTypes.STRING,
    numero: DataTypes.STRING,
    cidade: DataTypes.STRING,
    estado: DataTypes.STRING,
    cep: DataTypes.STRING
});

export default Endereco;