
let numeroLimite = 10;
let listaDeNumerosSorteados = [];
let tentativas = 1;
let guardarNumeroAleatorio = gerarNumeroAleatorio();





let titulo = document.querySelector('h1');
if (titulo) titulo.innerHTML = 'Jogo do Número Secreto';
let paragrafo = document.querySelector('p');
if (paragrafo) paragrafo.innerHTML = 'Chute um número de 1 a 10';



function exibirChuteNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    if (campo) campo.innerHTML = texto;
    if (typeof responsiveVoice !== 'undefined') {
        responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
    }
}

function exibirMensagemInicial() {
    exibirChuteNaTela('h1', 'Jogo do Número Secreto');
    exibirChuteNaTela('p', 'Chute um número de 1 a 10');
}
exibirMensagemInicial();




function verificarChute() {
    let chute = document.querySelector('input');
    let chuteNumero = Number(chute.value);
    const botaoChutar = document.querySelector('.container__botao:not([id])');
    if (chute.value === '' || isNaN(chuteNumero) || chuteNumero < 1 || chuteNumero > numeroLimite) {
        exibirChuteNaTela('p', `Digite um número válido entre 1 e ${numeroLimite}`);
        limparChute();
        return;
    }
    if (chuteNumero === guardarNumeroAleatorio) {
        exibirChuteNaTela('h1', 'Você acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número em ${tentativas} ${palavraTentativa}`;
        exibirChuteNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
        if (botaoChutar) botaoChutar.setAttribute('disabled', true);
    } else if (chuteNumero > guardarNumeroAleatorio) {
        exibirChuteNaTela('p', 'O número secreto é menor');
        tentativas++;
    } else {
        exibirChuteNaTela('p', 'O número secreto é maior');
        tentativas++;
    }
    limparChute();
}




function gerarNumeroAleatorio() {
        let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
        let quantidadeDeElementosnaLista = listaDeNumerosSorteados.length;
        if (quantidadeDeElementosnaLista == numeroLimite) {
                listaDeNumerosSorteados = [];
        }
        if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
                return gerarNumeroAleatorio();
        } else {
                listaDeNumerosSorteados.push(numeroEscolhido);
                return numeroEscolhido;
        }
}

function limparChute() {
    let chute = document.querySelector('input');
    if (chute) chute.value = '';
}

function reiniciarChute() {
    guardarNumeroAleatorio = gerarNumeroAleatorio();
    tentativas = 1;
    limparChute();
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    const botaoChutar = document.querySelector('.container__botao:not([id])');
    if (botaoChutar) botaoChutar.removeAttribute('disabled');
}