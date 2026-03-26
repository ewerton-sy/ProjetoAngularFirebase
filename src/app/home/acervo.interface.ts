export interface ILivros{
    isbn: string;
    titulo: string;
    categoria: ICategoria[] //colocando como array porquê o livro pode possuir vários

}

export interface ICategoria{
    nome: string;

}