// Arquivo: src/models/CompanhiaAerea.js

/**
 * Classe que representa a empresa que opera os voos e gerencia as aeronaves.
 */
class CompanhiaAerea {
    #nome;
    #codigoIATA;
    #frota;

    /**
     * @param {string} nome - Nome fantasia da empresa.
     * @param {string} codigoIATA - Código de 2 letras que identifica a companhia (ex: LA, G3, AD).
     */
    constructor(nome, codigoIATA) {
        this.#nome = nome;
        this.#codigoIATA = codigoIATA;
        this.#frota = []; // Inicializa com um array vazio de aeronaves
    }

    /**
     * Adiciona um novo avião ao controle da companhia.
     * @param {Object} aeronave - Instância da classe Aeronave.
     */
    registrarAeronave(aeronave) {
        this.#frota.push(aeronave);
        console.log(`Nova aeronave registrada na frota da ${this.#nome}. Frota atual: ${this.#frota.length}`);
    }
}

export default CompanhiaAerea;