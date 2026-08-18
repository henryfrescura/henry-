// Carregamento imediato da preferência salva para evitar oscilações visuais
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// Função para alternar o tema claro/escuro
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Controle dinâmico do tamanho da fonte com arredondamento preciso
let currentSize = 1;

function changeFontSize(direction) {
    currentSize += direction * 0.1;
    
    if (currentSize < 0.8) currentSize = 0.8;
    if (currentSize > 1.5) currentSize = 1.5;
    
    document.documentElement.style.setProperty('--font-scale', currentSize.toFixed(1) + 'rem');
}