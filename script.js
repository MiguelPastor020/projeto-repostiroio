document.addEventListener('DOMContentLoaded', function () {
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');

    // Botões
    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const resetarFonteBotao = document.getElementById('resetar-fonte');

    // Agora pega o tamanho atual do body em vez de começar fixo em 1
    let tamanhoAtualFonte = parseFloat(window.getComputedStyle(document.body).fontSize) / 16;

    // Abrir/fechar menu
    botaoDeAcessibilidade.addEventListener('click', function () {
        botaoDeAcessibilidade.classList.toggle('rotacao-botao');
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    });

    // Aumentar fonte
    aumentaFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte.toFixed(1)}rem`;
        console.log("Fonte aumentada para " + tamanhoAtualFonte.toFixed(1) + "rem");
    });

    // Diminuir fonte
    diminuiFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte = Math.max(0.5, tamanhoAtualFonte - 0.1);
        document.body.style.fontSize = `${tamanhoAtualFonte.toFixed(1)}rem`;
        console.log("Fonte diminuída para " + tamanhoAtualFonte.toFixed(1) + "rem");
    });

    // Resetar fonte
    resetarFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte = 1;
        document.body.style.fontSize = "1rem";
        console.log("Fonte resetada para 1rem");
    });
});
