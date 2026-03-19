// Arquivo: src/models/TorreControle.js

/**
 * Classe Singleton (na prática) que orquestra o tráfego aéreo.
 * Tem autoridade máxima sobre pistas e voos.
 */
class TorreControle {
    #pistasDisponiveis;
    #climaBom;

    /**
     * @param {number} quantidadePistas - Quantas pistas o aeroporto possui.
     */
    constructor(quantidadePistas) {
        this.#pistasDisponiveis = quantidadePistas;
        this.#climaBom = true; // Simulação simples de clima
    }

    /**
     * Método implacável que avalia as condições antes de liberar um avião.
     * @param {string} codigoVoo - O voo solicitando autorização.
     * @returns {boolean} Status da autorização.
     */
    autorizarDecolagem(codigoVoo) {
        if (!this.#climaBom) {
            console.warn(`🛑 Torre: Decolagem NEGADA para ${codigoVoo}. Condições climáticas severas.`);
            return false;
        }
        if (this.#pistasDisponiveis <= 0) {
            console.warn(`🛑 Torre: Decolagem NEGADA para ${codigoVoo}. Nenhuma pista disponível.`);
            return false;
        }

        console.log(`✅ Torre: Decolagem AUTORIZADA para ${codigoVoo}. Boa viagem!`);
        return true;
    }

    /**
     * Atualiza o clima, o que impacta diretamente todas as operações.
     * @param {boolean} status - true para tempo limpo, false para tempestade.
     */
    atualizarClima(status) {
        this.#climaBom = status;
        console.log(`Torre informa: Condições climáticas atualizadas para ${status ? 'Boas' : 'Severas'}.`);
    }
}

export default TorreControle;