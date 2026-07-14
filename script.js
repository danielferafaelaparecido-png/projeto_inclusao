// --- CONTROLE DE TEMAS (Claro / Escuro) ---
const btnLight = document.getElementById('themeLight');
const btnDark = document.getElementById('themeDark');

if (!document.body.classList.contains('dark-theme') && !document.body.classList.contains('light-theme')) {
    document.body.classList.add('light-theme');
}

btnLight.addEventListener('click', () => {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
});

btnDark.addEventListener('click', () => {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
});

// --- MENU MOBILE HAMBURGER ---
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});


// --- CONTROLE DE LEITURA POR CURSOR (Speech Synthesis) ---
const playAudioBtn = document.getElementById('playAudioBtn');
const stopAudioBtn = document.getElementById('stopAudioBtn');
const voiceGenderSelect = document.getElementById('voiceGender');

let synth = window.speechSynthesis;
let utterance = null;
let leitorAtivo = false; // Controla se a leitura por hover está ligada ou desligada

// Função para buscar a voz ideal (masculina ou feminina em português)
function obterVoz(genero) {
    const vozesDisponiveis = synth.getVoices();
    const vozesPt = vozesDisponiveis.filter(voz => voz.lang.startsWith('pt'));
    const nomesMasculinos = ['daniel', 'felipe', 'carlos', 'helder', 'male', 'homem', 'masculino'];

    if (genero === 'male') {
        const vozMasc = vozesPt.find(voz => 
            nomesMasculinos.some(nome => voz.name.toLowerCase().includes(nome))
        );
        return vozMasc || vozesPt[0];
    } else {
        const vozFem = vozesPt.find(voz => 
            !nomesMasculinos.some(nome => voz.name.toLowerCase().includes(nome))
        );
        return vozFem || vozesPt[0];
    }
}

if (synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = () => obterVoz(voiceGenderSelect.value);
}

// Função principal que realiza a fala de um texto específico
function lerTexto(texto) {
    if (!leitorAtivo || !texto.trim()) return;

    // Cancela qualquer fala que esteja tocando no momento para não encavalar
    synth.cancel();

    utterance = new SpeechSynthesisUtterance(texto);
    
    const generoSelecionado = voiceGenderSelect.value;
    const vozEscolhida = obterVoz(generoSelecionado);
    if (vozEscolhida) {
        utterance.voice = vozEscolhida;
    }
    
    utterance.rate = 1.05; // Velocidade ligeiramente otimizada para leitura dinâmica
    synth.speak(utterance);
}

// Liga o leitor de tela por cursor
playAudioBtn.addEventListener('click', () => {
    leitorAtivo = true;
    playAudioBtn.style.display = 'none';
    stopAudioBtn.style.display = 'inline-block';
    
    // Feedback visual opcional nos elementos para o usuário saber que são legíveis
    adicionarEfeitoVisualNosTextos(true);
});

// Desliga o leitor de tela por cursor
stopAudioBtn.addEventListener('click', () => {
    leitorAtivo = false;
    synth.cancel();
    playAudioBtn.style.display = 'inline-block';
    stopAudioBtn.style.display = 'none';
    
    adicionarEfeitoVisualNosTextos(false);
});

// Seleciona todos os elementos de texto importantes da página
const elementosLegiveis = document.querySelectorAll(
    '#main-content h2, #main-content h3, #main-content p, .nav-menu a, .logo a, .copyright'
);

// Adiciona o detector de cursor (hover) em cada elemento de texto
elementosLegiveis.forEach(elemento => {
    elemento.addEventListener('mouseenter', () => {
        if (leitorAtivo) {
            lerTexto(elemento.innerText);
        }
    });
});

// Função para adicionar uma sutil indicação visual ao passar o mouse com o leitor ativo
function adicionarEfeitoVisualNosTextos(ativar) {
    elementosLegiveis.forEach(elemento => {
        if (ativar) {
            elemento.style.cursor = 'help'; // Cursor de ajuda indica que o texto é interativo
        } else {
            elemento.style.cursor = '';
        }
    });
}