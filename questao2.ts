type StatusRequisicao = "sucesso" | "erro" | "carregando";

function mostrarMensagemStatus(parametro: StatusRequisicao) {

    if (parametro === "carregando") {
        return "Aguarde... carregando dados.";
    } else if (parametro === "erro") {
        return "Ocorreu um erro";
    } else if (parametro === "sucesso") {
        return "Dados carregados com sucesso!";
    }
}

const resultado = mostrarMensagemStatus("carregando");
console.log(resultado);
