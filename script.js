// Datas das metas (TUDO NO FUTURO, ajustado para 16 anos/último ano)
const metasDatas = [
    new Date(2025, 10, 10).getTime(),     // ENEM - 10/11/2025
    new Date(2026, 5, 30).getTime(),      // Primeiro Emprego - 30/06/2026
    new Date(2026, 2, 15).getTime(),      // Curso Profissionalizante - 15/03/2026
    new Date(2026, 11, 20).getTime(),     // Inglês - 20/12/2026
    new Date(2027, 5, 15).getTime(),      // CNH - 15/06/2027
    new Date(2027, 0, 31).getTime()       // Faculdade - 31/01/2027
];

// Nomes das metas
const metasNomes = [
    "ENEM 2025",
    "Primeiro Emprego",
    "Curso Profissionalizante",
    "Certificado de Inglês",
    "Habilitação (CNH)",
    "Entrar na Faculdade"
];

let contadores = [];
let intervalo;

// Função para atualizar cada countdown
function atualizarCountdowns() {
    const agora = new Date().getTime();

    for (let i = 0; i < metasDatas.length; i++) {
        const distancia = metasDatas[i] - agora;
        const metaId = i + 1;

        if (distancia < 0) {
            document.getElementById(`dias${metaId}`).innerHTML = "00";
            document.getElementById(`horas${metaId}`).innerHTML = "00";
            document.getElementById(`minutos${metaId}`).innerHTML = "00";
            document.getElementById(`segundos${metaId}`).innerHTML = "00";
            document.getElementById(`status${metaId}`).innerHTML = "✅ Prazo chegou!";
            document.getElementById(`status${metaId}`).className = "status-meta concluida";
        } else {
            const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

            document.getElementById(`dias${metaId}`).innerHTML = dias.toString().padStart(2, '0');
            document.getElementById(`horas${metaId}`).innerHTML = horas.toString().padStart(2, '0');
            document.getElementById(`minutos${metaId}`).innerHTML = minutos.toString().padStart(2, '0');
            document.getElementById(`segundos${metaId}`).innerHTML = segundos.toString().padStart(2, '0');

            if (dias <= 30 && dias > 0) {
                document.getElementById(`status${metaId}`).innerHTML = "⚡ Tá chegando, corre!";
                document.getElementById(`status${metaId}`).className = "status-meta em-breve";
            } else {
                document.getElementById(`status${metaId}`).innerHTML = "⏳ No caminho...";
                document.getElementById(`status${metaId}`).className = "status-meta";
            }
        }
    }
}

// Resetar todos os countdowns (só recarrega a página)
function resetarTudo() {
    if (confirm("Tem certeza? Isso vai recomeçar os contadores.")) {
        location.reload();
    }
}

// Sistema de abas
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-tab');
            
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });
}

// Inicializar tudo
function init() {
    atualizarCountdowns();
    intervalo = setInterval(atualizarCountdowns, 1000);
    initTabs();
    
    const btnReset = document.getElementById('btnResetarTodas');
    if (btnReset) {
        btnReset.addEventListener('click', resetarTudo);
    }
}

// Rodar quando a página carregar
window.onload = init;