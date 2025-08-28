//import Aluno from "./Aluno.js";
//let aluno1: Aluno = new Aluno("Tauane Souza", 20251234, "Economia" );
//let aluno2: Aluno = new Aluno("Roberta Campos", 20257845, "Educação Física" );  
//aluno1.estudar("Juros compostos");
//aluno2.estudar("Anatomia"); 
//aluno1.entregarAtividade(); 
//aluno2.entregarAtividade();
//import Livro from "./Livro.js";
//let livro: Livro = new Livro ("Harry Potter e o Cálice de Fogo", "J.K Rowling", 630); 
//livro.ler();
//livro.exibirDetalhes();
import Carro from "./Carro.js";
let carro1 = new Carro("Ford Mustang", 1975, "Preto");
let ligado = carro1.ligar();
if (ligado) {
    carro1.acelerar(200);
}
else {
    console.log("O carro não esta ligado.");
}
//# sourceMappingURL=main.js.map