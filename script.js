// Seleciona os elementos da página pelos IDs
const botaoCoracao = document.getElementById('botao-coracao');
const contadorElemento = document.getElementById('contador-likes');

// Variáveis para controlar o estado
let totalLikes = 0;
let curtido = false;

// O que acontece quando o usuário clica no coração:
botaoCoracao.addEventListener('click', () => {
    if (!curtido) {
        // Se não estava curtido: soma 1 like e muda o estilo
        totalLikes++;
        botaoCoracao.classList.remove('coracao-vazio');
        botaoCoracao.classList.add('curtido');
        curtido = true;
    } else {
        // Se já estava curtido: tira o like (descurtir) e volta a ser cinza
        totalLikes--;
        botaoCoracao.classList.remove('curtido');
        botaoCoracao.classList.add('coracao-vazio');
        curtido = false;
    }
    
    // Atualiza o número que aparece na tela
    contadorElemento.textContent = totalLikes;
});