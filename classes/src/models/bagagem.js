// Arquivo: src/models/Bagagem.js

/**
 * Classe que representa uma mala despachada no aeroporto.
 * Essencial para o cálculo de peso da aeronave e rastreio de pertences.
 */
class Bagagem {
    #peso;
    #cor;
    #dono;
    #etiquetaRastreio;

    /**
     * @param {number} peso - Peso da mala em kg.
     * @param {string} cor - Cor predominante para facilitar identificação visual.
     * @param {Object} dono - Instância do Passageiro dono da mala.
     */
    constructor(peso, cor, dono) {
        if (peso <= 0 || peso > 32) {
            throw new Error("Regra de Negócio: O peso deve estar entre 0.1kg e 32kg.");
        }
        if (!dono) {
            throw new Error("Segurança: Bagagem órfã detectada. Todo volume precisa de um dono.");
        }

        this.#peso = peso;
        this.#cor = cor;
        this.#dono = dono;
        this.#etiquetaRastreio = null; // Gerada apenas no momento do despacho
    }

    /**
     * Vincula a bagagem a um voo específico gerando uma etiqueta única.
     * @param {string} codigoVoo - O voo para onde a mala será enviada.
     */
    despachar(codigoVoo) {
        this.#etiquetaRastreio = `TAG-${codigoVoo}-${Date.now()}`;
        console.log(`Bagagem cor ${this.#cor} despachada. Etiqueta: ${this.#etiquetaRastreio}`);
    }
}

export default Bagagem;