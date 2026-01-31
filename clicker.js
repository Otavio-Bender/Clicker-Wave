var autoC = false
var autoC2 = false
var botao = document.getElementById('divBotao');
var cliques = 0;
var poderDoClique = 1;
var PDC = document.getElementById('pc')
//Clique no botão //
function registrarClique() {
    var displayContador = document.getElementById('contador');
    var botao = document.getElementById('divBotao');
    cliques = cliques + poderDoClique;
    displayContador.innerHTML = `Contador: ${cliques}`;
    PDC.innerHTML = `Poder do clique: ${poderDoClique}`;
    // --- CÓDIGO DA ANIMAÇÃO ---
    botao.classList.remove('animar-clique');
    void botao.offsetWidth;
    botao.classList.add('animar-clique');
    setTimeout(() => {
        botao.classList.remove('animar-clique');
    }, 100);
}
//funções dos upgrades, vai da 1 a 8 //
function comprarUpgrade() {
    var b1 = document.getElementById('b1');

    // Verifica se o jogador tem cliques E se o botão NÃO está desativado
    if (cliques >= 50 && !b1.disabled) {
        poderDoClique += 2;
        cliques -= 50;

        // Atualiza a tela
        document.getElementById('contador').innerText = `Contador: ${cliques}`;
        PDC.innerHTML = `Poder do clique: ${poderDoClique}`;

        // Desativa o botão e muda o texto
        b1.innerHTML = 'Upgrade 1 comprado';
        b1.disabled = true;

        // Estilo opcional para mostrar que está travado
        b1.style.backgroundColor = 'antiquewhite';
        b1.style.cursor = 'not-allowed';
    } else if (cliques < 50) {
        window.alert('Cliques insuficientes!');
    }
}
function comprarUpgrade2() {
    var b2 = document.getElementById('b2');

    if (cliques >= 400 && !b2.disabled) {
        poderDoClique += 5;
        cliques -= 400;
        document.getElementById('contador').innerText = `Contador: ${cliques}`;
        PDC.innerHTML = `Poder do clique: ${poderDoClique}`;
        b2.innerHTML = 'Upgrade 2 comprado';
        b2.disabled = true;
        b2.style.backgroundColor = 'antiquewhite';
        b2.style.cursor = 'not-allowed';
    } else if (cliques < 400) {
        window.alert('Cliques insuficientes!');
    }
}
function comprarUpgrade3() {
    var b3 = document.getElementById('b3');
    if (cliques >= 2000 && !b3.disabled) {
        poderDoClique += 10;
        cliques -= 2000;
        document.getElementById('contador').innerText = `Contador: ${cliques}`;
        PDC.innerHTML = `Poder do clique: ${poderDoClique}`;
        b3.innerHTML = 'Upgrade 3 comprado';
        b3.disabled = true;
        b3.style.backgroundColor = 'antiquewhite';
        b3.style.cursor = 'not-allowed';
    } else if (cliques < 2000) {
        window.alert('Cliques insuficientes!');
    }
}
function comprarUpgrade4() {
    var b4 = document.getElementById('b4');
    if (cliques >= 8000 && !b4.disabled) {
        poderDoClique += 20;
        cliques -= 8000;
        document.getElementById('contador').innerText = `Contador: ${cliques}`;
        PDC.innerHTML = `Poder do clique: ${poderDoClique}`;
        b4.innerHTML = 'Upgrade 4 comprado';
        b4.disabled = true;
        b4.style.backgroundColor = 'antiquewhite';
        b4.style.cursor = 'not-allowed';
    } else if (cliques < 8000) {
        window.alert('Cliques insuficientes!');
    }
}
function comprarUpgrade5() {
    var b1 = document.getElementById('b5');
    if (cliques >= 25000 && !b5.disabled) {
        poderDoClique += 50;
        cliques -= 25000;
        document.getElementById('contador').innerText = `Contador: ${cliques}`;
        PDC.innerHTML = `Poder do clique: ${poderDoClique}`;
        b5.innerHTML = 'Upgrade 5 comprado';
        b5.disabled = true;
        b5.style.backgroundColor = 'antiquewhite';
        b5.style.cursor = 'not-allowed';
    } else if (cliques < 25000) {
        window.alert('Cliques insuficientes!');
    }
}
function comprarUpgrade6() {
    var b6 = document.getElementById('b6');
    if (cliques >= 10000 && !b6.disabled) {
        poderDoClique += 100;
        cliques -= 10000;
        document.getElementById('contador').innerText = `Contador: ${cliques}`;
        PDC.innerHTML = `Poder do clique: ${poderDoClique}`;
        b6.innerHTML = 'Upgrade 6 comprado';
        b6.disabled = true;
        b6.style.backgroundColor = 'antiquewhite';
        b6.style.cursor = 'not-allowed';
    } else if (cliques < 100000) {
        window.alert('Cliques insuficientes!');
    }
}
function comprarUpgrade7() {
    var b7 = document.getElementById('b7');
    if (cliques >= 1000 && !b7.disabled) {
        cliques -= 1000;
        autoC2 = false;
        autoC = true;
        // Inicia o autoclicker: executa a cada 500ms (1 segundo)
        setInterval(() => {
            cliques = cliques + poderDoClique;
            document.getElementById('contador').innerText = `Contador: ${cliques}`;

            // Opcional: animação visual no botão durante o autoclick
            botao.classList.add('animar-clique');
            setTimeout(() => {
                botao.classList.remove('animar-clique');
            }, 100);
        }, 500);
        alert("Autoclick ativado!");
        b7.innerHTML = 'Upgrade 7 comprado';
        b7.disabled = true;
        b7.style.backgroundColor = 'antiquewhite';
        b7.style.cursor = 'not-allowed';
    } else {
        alert("Cliques insuficientes!");
    }
}
function comprarUpgrade8() {
    var b8 = document.getElementById('b8');
    if (cliques >= 50000 && !b8.disabled) {
        cliques -= 50000;
        autoC = false;
        autoC2 = true;
        setInterval(() => {
            cliques = cliques + poderDoClique;
            document.getElementById('contador').innerText = `Contador: ${cliques}`;
            botao.classList.add('animar-clique');
            setTimeout(() => {
                botao.classList.remove('animar-clique');
            }, 100);
        }, 200);
        alert("Autoclick V2 ativado!");
        b8.innerHTML = 'Upgrade 8 comprado';
        b8.disabled = true;
        b8.style.backgroundColor = 'antiquewhite';
        b8.style.cursor = 'not-allowed';
    } else {
        alert("Cliques insuficientes!");
    }
}
