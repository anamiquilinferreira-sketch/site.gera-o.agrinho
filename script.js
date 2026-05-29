// Aguarda o documento carregar completamente
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Efeito de Scroll Suave para os links do menu
    const linksMenu = document.querySelectorAll('.menu a');
    
    linksMenu.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const idAlvo = this.getAttribute('href');
            const secaoAlvo = document.querySelector(idAlvo);
            
            if (secaoAlvo) {
                secaoAlvo.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 2. Função Animada: Contador de Impacto Sustentável
    // Esta função faz os números subirem de 0 até o valor final quando a página carrega
    const contadores = document.querySelectorAll('.numero-impacto');
    
    contadores.forEach(contador => {
        const atualizarContador = () => {
            const valorAlvo = +contador.getAttribute('data-target');
            const valorAtual = +contador.innerText;
            const velocidade = valorAlvo / 100; // Ajusta a velocidade da animação

            if (valorAtual < valorAlvo) {
                contador.innerText = Math.ceil(valorAtual + velocidade);
                setTimeout(atualizarContador, 20);
            } else {
                contador.innerText = valorAlvo;
            }
        };
        
        atualizarContador();
    });
});

// 3. Função simples para o botão de Quiz/Interação
function verificarCompromisso() {
    alert("Obrigado por se comprometer com o futuro do nosso planeta! Juntos, fazemos o Agro Forte e Sustentável.");
}
