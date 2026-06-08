const state = {
    saude: 60,
    sustentabilidade: 60,
    rodada: 1,
    maxRodadas: 5,
};

const scenarios = [
    {
        texto: 'Você está no início da estação de cultivo. Como vai preparar o solo para os morangos?',
        opcoes: [
            { label: 'Usar composto orgânico e rotação de cultura', saude: 10, sustentabilidade: 12, texto: 'O solo fica mais fértil e sustentável, os morangos crescem melhor.' },
            { label: 'Aplicar fertilizante químico para resultados rápidos', saude: 6, sustentabilidade: -8, texto: 'Os morangos crescem bem, mas a sustentabilidade sofre.' },
            { label: 'Plantar direto sem ajuste no solo', saude: -6, sustentabilidade: -4, texto: 'A plantação começa fraca por falta de preparo.' },
        ],
    },
    {
        texto: 'As plantas precisam de irrigação. Qual método escolhe?',
        opcoes: [
            { label: 'Irrigação por gotejamento para economizar água', saude: 8, sustentabilidade: 10, texto: 'Menos desperdício e plantas hidratadas.' },
            { label: 'Regar manualmente todos os dias', saude: 6, sustentabilidade: 0, texto: 'As plantas recebem água, mas o consumo é maior.' },
            { label: 'Esperar a chuva natural', saude: -4, sustentabilidade: 8, texto: 'A água é sustentável, mas as plantas podem sofrer.' },
        ],
    },
    {
        texto: 'Pragas aparecem nas folhas. Como você age?',
        opcoes: [
            { label: 'Usar controle biológico com insetos benéficos', saude: 10, sustentabilidade: 10, texto: 'As pragas recuam sem prejudicar o meio ambiente.' },
            { label: 'Aplicar pesticida tradicional', saude: 4, sustentabilidade: -10, texto: 'As pragas somem, mas o solo fica mais degradado.' },
            { label: 'Retirar apenas as folhas afetadas', saude: 2, sustentabilidade: 4, texto: 'É uma ação lenta, mas reduz danos.' },
        ],
    },
    {
        texto: 'O mercado quer morangos com menor impacto ambiental. O que faz?',
        opcoes: [
            { label: 'Embalar em material reciclável e certificar a produção', saude: 0, sustentabilidade: 12, texto: 'A produção é valorizada e a sustentabilidade aumenta.' },
            { label: 'Reduzir custos usando embalagens comuns', saude: 0, sustentabilidade: -6, texto: 'Você economiza, mas prejudica a imagem sustentável.' },
            { label: 'Vender diretamente na feirinha local', saude: 4, sustentabilidade: 6, texto: 'Boas vendas com menor transporte e desperdício.' },
        ],
    },
    {
        texto: 'As colheitas estão próximas. Como define a colheita?',
        opcoes: [
            { label: 'Colher aos poucos, no ponto ideal', saude: 10, sustentabilidade: 8, texto: 'Os morangos chegam frescos e de qualidade ao consumidor.' },
            { label: 'Colher tudo de uma vez para diminuir o trabalho', saude: -2, sustentabilidade: 4, texto: 'Rápido, mas há mais perdas e menor qualidade.' },
            { label: 'Aguardar mais alguns dias para ganhar mais tamanho', saude: 2, sustentabilidade: -4, texto: 'Você corre o risco de perdas por calor ou pragas.' },
        ],
    },
];

const saudeFill = document.getElementById('saude-fill');
const sustentabilidadeFill = document.getElementById('sustentabilidade-fill');
const saudeValue = document.getElementById('saude-value');
const sustentabilidadeValue = document.getElementById('sustentabilidade-value');
const cenarioBox = document.getElementById('cenario');
const resultadoBox = document.getElementById('resultado');
const rodadaNum = document.getElementById('rodada-num');
const rodadaMax = document.getElementById('rodada-max');
const buttons = [
    document.getElementById('btn1'),
    document.getElementById('btn2'),
    document.getElementById('btn3'),
];
const restartBtn = document.getElementById('restartBtn');

function clamp(value) {
    return Math.max(0, Math.min(100, value));
}

function atualizarStatus() {
    saudeFill.style.width = `${state.saude}%`;
    sustentabilidadeFill.style.width = `${state.sustentabilidade}%`;
    saudeValue.textContent = `${state.saude}%`;
    sustentabilidadeValue.textContent = `${state.sustentabilidade}%`;
    rodadaNum.textContent = state.rodada;
    rodadaMax.textContent = state.maxRodadas;
}

function aplicarOpcao(indice) {
    const scenario = scenarios[state.rodada - 1];
    const escolha = scenario.opcoes[indice];
    state.saude = clamp(state.saude + escolha.saude);
    state.sustentabilidade = clamp(state.sustentabilidade + escolha.sustentabilidade);
    resultadoBox.textContent = escolha.texto;
    state.rodada += 1;
    if (state.rodada > state.maxRodadas) {
        finalizarJogo();
    } else {
        mostrarScenario();
    }
    atualizarStatus();
}

function mostrarScenario() {
    const scenario = scenarios[state.rodada - 1];
    cenarioBox.textContent = scenario.texto;
    buttons.forEach((button, index) => {
        button.textContent = scenario.opcoes[index].label;
        button.disabled = false;
    });
}

function finalizarJogo() {
    cenarioBox.textContent = 'Simulação concluída! Veja o resultado final abaixo.';
    buttons.forEach((button) => button.disabled = true);
    restartBtn.style.display = 'block';
    const mensagem = state.saude >= 70 && state.sustentabilidade >= 70
        ? 'Parabéns! Sua fazenda de morangos está saudável e sustentável.'
        : state.saude < 40 || state.sustentabilidade < 40
            ? 'A simulação mostra que há pontos a melhorar. Ajuste suas decisões para cuidar melhor da plantação.'
            : 'Boa tentativa! Algumas escolhas foram boas, outras podem ser ajustadas na próxima vez.';
    resultadoBox.textContent = mensagem;
}

function reiniciarJogo() {
    state.saude = 60;
    state.sustentabilidade = 60;
    state.rodada = 1;
    restartBtn.style.display = 'none';
    resultadoBox.textContent = 'Use as opções acima para iniciar a primeira rodada.';
    mostrarScenario();
    atualizarStatus();
}

buttons.forEach((button, index) => {
    button.addEventListener('click', () => aplicarOpcao(index));
});

restartBtn.addEventListener('click', reiniciarJogo);

rodadaMax.textContent = state.maxRodadas;
reiniciarJogo();
