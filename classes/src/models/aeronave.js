// Arquivo: src/models/Aeronave.js

/**
 * Classe que representa o equipamento físico (avião).
 * Foca nas limitações de engenharia e status de manutenção.
 */
class Aeronave {
    #modelo;
    #capacidadePassageiros;
    #autonomiaKm;
    #emManutencao;

    /**
     * @param {string} modelo - Modelo do avião (ex: Boeing 737).
     * @param {number} capacidade - Número máximo de assentos.
     * @param {number} autonomiaKm - Distância máxima que pode voar sem reabastecer.
     */
    constructor(modelo, capacidade, autonomiaKm) {
        this.#modelo = modelo;
        this.#capacidadePassageiros = capacidade;
        this.#autonomiaKm = autonomiaKm;
        this.#emManutencao = false; // Por padrão, a aeronave está operacional
    }

    /**
     * Envia a aeronave para o hangar, impedindo que seja alocada em novos voos.
     * Ação: Altera o status de manutenção.
     */
    iniciarManutencao() {
        this.#emManutencao = true;
        console.log(`Aeronave ${this.#modelo} recolhida para manutenção preventiva.`);
    }

    /**
     * Verifica se o avião pode ser usado comercialmente hoje.
     * @returns {boolean} true se estiver liberada.
     */
    estaOperacional() {
        return !this.#emManutencao;
    }
}

export default Aeronave;