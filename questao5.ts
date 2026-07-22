type Genero = "masculino" | "feminino";

interface IPessoa {
    nome: string;
    idade: number;
    genero: Genero;
}

function apresentarPessoa(pessoa: IPessoa) {
    return `${pessoa.nome} tem ${pessoa.idade} anos e se identifica como ${pessoa.genero}`;
}

const pessoa: IPessoa = {
    nome: "Marcelle",
    idade: 22,
    genero: "feminino"
};

console.log(apresentarPessoa(pessoa));