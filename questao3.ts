interface Ilivro {
    titulo: string;
    autor: string;
    anoPublicacao: number;
}

function resumirLivro(livro: Ilivro) {
    return `O livro ${livro.titulo} foi escrito por ${livro.autor} em ${livro.anoPublicacao}.`;
}

const livro: Ilivro = {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    anoPublicacao: 1899,
};

console.log(resumirLivro(livro));