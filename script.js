/* Funcionalidade de Dark Mode e Light Mode */

// Detecta se o usuário preferir dark mode no sistema operacional
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Define tema padrão baseado na preferência do sistema ou localStorage
const currentTheme = localStorage.getItem('theme') || (prefersDarkMode ? 'dark' : 'light');

// Seleciona o botão de alternância de tema
const themeToggle = document.getElementById('theme-toggle');

// Aplica o tema ao carregar a página
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeButton(currentTheme);

// Evento de clique no botão
themeToggle.addEventListener('click', function() {
    // Obtém o tema atual
    let theme = document.documentElement.getAttribute('data-theme');
    
    // Alterna entre dark e light
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    // Aplica o novo tema
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Salva o tema no localStorage
    localStorage.setItem('theme', newTheme);
    
    // Atualiza o emoji do botão
    updateThemeButton(newTheme);
});

// Função para atualizar o emoji do botão baseado no tema
function updateThemeButton(theme) {
    if (theme === 'dark') {
        themeToggle.textContent = '☀️'; // Sol para light mode
    } else {
        themeToggle.textContent = '🌙'; // Lua para dark mode
    }
}

// Monitora mudanças na preferência do sistema
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
    // Se o usuário não tiver salvo uma preferência, segue o sistema
    if (!localStorage.getItem('theme')) {
        const newTheme = e.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        updateThemeButton(newTheme);
    }
});

/* Funcionalidade de seleção de perfil */

// Adiciona event listeners aos perfis para armazenar no localStorage
document.addEventListener('DOMContentLoaded', function() {
    const profileLinks = document.querySelectorAll('.profile');
    
    profileLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const img = this.querySelector('img');
            const figcaption = this.querySelector('figcaption');
            
            if (img && figcaption) {
                localStorage.setItem('perfilAtivoNome', figcaption.textContent);
                localStorage.setItem('perfilAtivoImagem', img.src);
            }
        });
    });
});
