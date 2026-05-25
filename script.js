// Seleção dos elementos do HTML
const btnContrast = document.getElementById('btn-contrast');
const btnFontIncrease = document.getElementById('btn-font-increase');
const btnFontDecrease = document.getElementById('btn-font-decrease');
const htmlElement = document.documentElement;

// Configurações de limite para o tamanho da fonte (Acessibilidade)
let currentFontSize = 16; 
const maxFontSize = 24;
const minFontSize = 12;

// Função para Alternar o Modo Escuro / Alto Contraste
btnContrast.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Função para Aumentar a Fonte
btnFontIncrease.addEventListener('click', () => {
    if (currentFontSize < maxFontSize) {
        currentFontSize += 2;
        htmlElement.style.fontSize = currentFontSize + 'px';
    }
});

// Função para Diminuir a Fonte
btnFontDecrease.addEventListener('click', () => {
    if (currentFontSize > minFontSize) {
        currentFontSize -= 2;
        htmlElement.style.fontSize = currentFontSize + 'px';
    }
});
