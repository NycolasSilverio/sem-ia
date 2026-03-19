// Arquivo: src/models/Passagem.js

/**
 * Classe que representa o bilhete de embarque de um passageiro.
 * No mundo real, é o contrato de prestação de serviço entre a companhia e o cliente.
 */
class Passagem {
    #codigoReserva;
    #passageiro;
    #assento;
    #status;

    /**
     * @param {string} codigoReserva - Código alfanumérico único da reserva (ex: XYZ123).
     * @param {Object} passageiro - Instância da classe Passageiro associada a este bilhete.
     * @param {string} assento - Identificação do assento (ex: 12A).
     */
    constructor(codigoReserva, passageiro, assento) {
        if (!codigoReserva || !passageiro) {
            throw new Error("Erro: Toda passagem exige um código de reserva e um passageiro válido.");
        }

        this.#codigoReserva = codigoReserva;
        this.#passageiro = passageiro;
        this.#assento = assento;
        this.#status = "Emitida"; // Status inicial padrão
    }

    /**
     * Valida o bilhete para o embarque.
     * Ação: Altera o status da passagem para garantir que não seja usada duas vezes.
     */
    realizarEmbarque() {
        if (this.#status === "Embarcado") {
            throw new Error("Alerta de Segurança: Esta passagem já foi utilizada para embarque.");
        }
        this.#status = "Embarcado";
        console.log(`Embarque confirmado para o assento ${this.#assento}.`);
    }

    get detalhes() {
        return `${this.#codigoReserva} - Assento: ${this.#assento} - Status: ${this.#status}`;
    }
}

export default Passagem;