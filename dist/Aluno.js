class Aluno {
    nome;
    matricula;
    curso;
    constructor(nome, matricula, curso) {
        this.nome = nome;
        this.matricula = matricula;
        this.curso = curso;
    }
    estudar(materia) {
        console.log(`O aluno ${this.nome} está estudando sobre ${materia}.`);
    }
    entregarAtividade() {
        console.log(`O aluno ${this.nome} entregou a atividade.`);
    }
}
export default Aluno;
//# sourceMappingURL=Aluno.js.map