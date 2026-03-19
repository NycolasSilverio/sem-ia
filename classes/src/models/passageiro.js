class passageiro {
    constructor(nome, sobrenome, cpf, dataNascimento, email, telefone, dataCadastro) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.cpf = cpf;
        this.dataNascimento = dataNascimento;
        this.email = email;
        this.telefone = telefone;
        this.dataCadastro = dataCadastro;
    }

    realizarCheckInSeguranca() {
        this.estaNoEmbarque = true;
    }

    corrigirNome(novoNome) {
        this.nome = novoNome;

    }
}