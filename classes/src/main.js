// Arquivo: src/main.js

// 1. Importações Profissionais (ES6 Modules)
// Certifique-se de que exportou suas classes usando "export default NomeDaClasse"
import CompanhiaAerea from './models/CompanhiaAerea.js';
import Aeronave from 'src/models/Aeronave.js';
import Passageiro from 'src/models/Passageiro.js'; // A classe que estava no manual
import Passagem from 'scr/models/Passagem.js';
import Bagagem from 'scr/models/Bagagem.js';
import PortaoEmbarque from 'src/models/PortaoEmbarque.js';
import TorreControle from 'scr/models/TorreControle.js';

// 2. Manipulação Avançada do DOM
const btnSimular = document.getElementById('btn-simular');
const logOutput = document.getElementById('log-output');

/**
 * Função utilitária para imprimir no "Terminal Visual" da tela,
 * em vez de usar apenas o console.log escondido do navegador.
 */
function logToScreen(message, type = 'action') {
    const p = document.createElement('p');
    p.classList.add('log-line', type);
    
    // Adiciona um timestamp profissional (ex: [14:32:01])
    const time = new Date().toLocaleTimeString('pt-BR');
    p.textContent = `[${time}] ${message}`;
    
    logOutput.appendChild(p);
    logOutput.scrollTop = logOutput.scrollHeight; // Rola para o final automaticamente
    
    // Mantém o console.log original para debug
    console.log(`[${time}] ${message}`); 
}

// 3. O Orquestrador do Sistema (A Lógica Principal)
function iniciarSimulacao() {
    logToScreen("--- INICIANDO SIMULAÇÃO DE VOO ---", "system");

    try {
        // Instanciando os objetos complexos
        const torre = new TorreControle(2);
        const companhia = new CompanhiaAerea("Air Brasil", "AB");
        const boeing = new Aeronave("Boeing 737", 150, 5000);
        const portao = new PortaoEmbarque("P12");

        companhia.registrarAeronave(boeing);
        logToScreen(`Companhia ${companhia.nome} registrou a aeronave ${boeing.modelo}.`, "success");

        // Criando o Passageiro e a Passagem
        const joao = new Passageiro("João Silva", "123.456.789-00");
        const passagemJoao = new Passagem("XYZ987", joao, "12A");
        
        // Despachando Bagagem
        const malaJoao = new Bagagem(23, "Preta", joao);
        malaJoao.despachar("AB-101");
        logToScreen(`Bagagem de ${joao.nome} despachada com sucesso.`, "success");

        // Fluxo de Embarque
        portao.abrirPortao("AB-101");
        logToScreen(`Portão ${portao.numero} aberto para o voo AB-101.`, "action");
        
        portao.chamarPassageiros();
        passagemJoao.realizarEmbarque();
        logToScreen(`Passageiro ${joao.nome} embarcou no assento 12A.`, "success");

        portao.fecharPortao();

        // Solicitação à Torre de Controle
        logToScreen("Solicitando autorização para decolagem...", "system");
        const autorizado = torre.autorizarDecolagem("AB-101");

        if (autorizado) {
            logToScreen("Decolagem realizada com sucesso! Voo AB-101 no ar. ✈️", "success");
        } else {
            logToScreen("Decolagem abortada pela torre de controle.", "warning");
        }

        logToScreen("--- FIM DA SIMULAÇÃO ---", "system");

    } catch (error) {
        // Captura e exibe erros gerados pela Programação Defensiva (throws)
        logToScreen(`ERRO CRÍTICO: ${error.message}`, "warning");
        console.error(error);
    }
}

// 4. Listeners de Evento (Event-Driven Programming)
btnSimular.addEventListener('click', () => {
    // Limpa a tela antes de rodar de novo
    logOutput.innerHTML = ''; 
    iniciarSimulacao();
});