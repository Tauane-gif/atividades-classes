class Livro{
    private titulo: string; 
    private autor: string;
    private paginas: number;

    constructor(
        titulo: string,
        autor: string,
        paginas: number, 
    ){
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = paginas;
    }

    public ler(): void{
        console.log(`A pessoa leu o livro ${this.titulo} da ${this.autor}.`);
    }

    public exibirDetalhes(): void{
        console.log(`Que tem ${this.paginas} páginas `);
    }
}
       export default Livro; 
