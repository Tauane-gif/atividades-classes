class Aluno{
    private nome: string;
    private matricula: number; 
    private curso: string;

    constructor(
        nome: string,
        matricula: number, 
        curso: string,
    ){
        this.nome = nome;
        this.matricula = matricula;
        this.curso = curso;
    }

    public estudar(materia: string): void{
        console.log(`O aluno ${this.nome} está estudando sobre ${materia}.`);
    }

    public entregarAtividade(): void{
        console.log(`O aluno ${this.nome} entregou a atividade.`); 
    }
}

export default Aluno; 