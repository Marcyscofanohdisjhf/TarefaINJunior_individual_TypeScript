interface IUsuario {
    nome: string;
    email: string;
    exibirInfo(): string;
}

const usuario: IUsuario = {
    nome: "Marcelle",
    email: "marcelle_scofano@id.uff.br",
    exibirInfo(){
        return `Nome: ${this.nome} - Email: ${this.email}`;
    }
}

console.log(usuario.exibirInfo());