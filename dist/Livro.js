class Livro {
    titulo;
    autor;
    paginas;
    constructor(titulo, autor, paginas) {
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = paginas;
    }
    ler() {
        console.log(`A pessoa leu o livro ${this.titulo} da ${this.autor}.`);
    }
    exibirDetalhes() {
        console.log(`Que tem ${this.paginas} páginas `);
    }
}
export default Livro;
//# sourceMappingURL=Livro.js.map