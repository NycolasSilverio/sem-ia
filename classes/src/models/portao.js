// Arquivo: src/models/PortaoEmbarque.js

/**
 * Classe que gerencia o fluxo físico de pessoas do terminal para o avião.
 */
class PortaoEmbarque {
    #numero;
    #status;
    #vooAtual;

    /**
     * @param {string} numero - Identificador do portão (ex: P12).
     */
    constructor(numero) {
        this.#numero = numero;
        this.#status = "Fechado"; // Fechado, Embarcando, ou Encerrado
        this.#vooAtual = null;
    }

    /**
     * Prepara o portão e inicia o processo de embarque para um voo específico.
     * @param {string} codigoVoo - O voo que usará este portão.
     */
    abrirPortao(codigoVoo) {
        this.#vooAtual = codigoVoo;
        this.#status = "Embarcando";
        console.log(`Portão ${this.#numero} ABERTO para o voo ${this.#vooAtual}.`);
    }

    /**
     * Emite o aviso sonoro no terminal.
     */
    chamarPassageiros() {
        if (this.#status !== "Embarcando") {
            throw new Error("O portão precisa estar aberto para chamar passageiros.");
        }
        console.log(`Atenção passageiros do voo ${this.#vooAtual}, dirijam-se ao portão ${this.#numero}.`);
    }

    /**
     * Tranca o portão, impedindo a entrada de retardatários.
     */
    fecharPortao() {
        this.#status = "Encerrado";
        console.log(`Embarque do voo ${this.#vooAtual} ENCERRADO no portão ${this.#numero}.`);
        this.#vooAtual = null;
    }
}

export default PortaoEmbarque;