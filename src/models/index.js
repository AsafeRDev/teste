import sequelize from "../Sequelize";
import Responsavel from "./Responsavel";
import Aluno from "./Aluno";
import Endereco from "./Endereco";

// Relacionamentos
Responsavel.hasMany(Aluno); // Um responsável pode ter vários alunos
Aluno.belongsTo(Responsavel); // Um aluno pertence a um responsável

Responsavel.hasOne(Endereco); //  Um responsável tem um endereco
Endereco.belongsTo(Responsavel) // Um endereço pertence a um responsável

export { sequelize, Responsavel, Aluno, Endereco };