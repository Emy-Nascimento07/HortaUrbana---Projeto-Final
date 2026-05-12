function fazerLogin() { // Login com bloqueio de acesso
    const usuarioAtual = document.getElementById('inputUsuario').value;
    const senha = document.getElementById('inputSenha').value;

    if (usuarioAtual === 'voluntário' && senha === '123') {
        window.location.href = '/pages-voluntario/cadastro-voluntario.html';
    } else if (usuarioAtual === 'admin' && senha === '123') {
        window.location.href = '/pages-admin/painelcontrole.html';
    } else {
        alert('Usuário ou senha incorretos. Tente novamente.');
    }
}


const tempoColheita = {
    alface: 60,
    tomate: 90,
    cenoura: 120,
    salsa: 80,
    cebolinha: 80,
    couve: 80,
    beterraba: 90
};

function retornarTempoColheita(planta) {
    return tempoColheita[planta.trim().toLowerCase()];
}

function formatarData(data) {
    const parsed = new Date(data);
    return Number.isNaN(parsed.getTime()) ? '' : parsed.toLocaleDateString('pt-BR');
}

function cadastrarCanteiro() {
    const nomeHorta = document.getElementById('inputNomeHorta').value;
    const plantaCultivada = document.getElementById('opcoes').value;
    const dataPlantio = document.getElementById('inputData').value;
    const areaPlantio = document.getElementById('inputArea').value;
    const localizacao = document.getElementById('inputLocalizacao').value;
    const tempoColheita = retornarTempoColheita(plantaCultivada);

    if (!nomeHorta || !dataPlantio) {
        return alert('Por favor, preencha os campos obrigatórios (Nome da Horta e Data de Plantio).');
    }

    const novo = {
        id: Date.now(),
        nomeHorta,
        plantaCultivada,
        dataPlantio,
        areaPlantio,
        localizacao,
        tempoColheita
    };

    let canteiros = JSON.parse(localStorage.getItem('canteiros')) || [];
    canteiros.push(novo);

    localStorage.setItem('canteiros', JSON.stringify(canteiros));

    alert('Canteiro salvo!');

    console.log('Canteiro cadastrado:', novo);

    window.location.href = '/pages-admin/painelcontrole.html';
}

function cadastrarCanteiroVoluntario() {
    const nomeHorta = document.getElementById('inputNomeHorta').value;
    const plantaCultivada = document.getElementById('opcoes').value;
    const dataPlantio = document.getElementById('inputData').value;
    const areaPlantio = document.getElementById('inputArea').value;
    const localizacao = document.getElementById('inputLocalizacao').value;
    const tempoColheita = retornarTempoColheita(plantaCultivada);

    if (!nomeHorta || !dataPlantio) {
        return alert('Por favor, preencha os campos obrigatórios (Nome da Horta e Data de Plantio).');
    }

    const novo = {
        id: Date.now(),
        nomeHorta,
        plantaCultivada,
        dataPlantio,
        areaPlantio,
        localizacao,
        tempoColheita
    };

    let canteiros = JSON.parse(localStorage.getItem('canteiros')) || [];
    canteiros.push(novo);

    localStorage.setItem('canteiros', JSON.stringify(canteiros));

    alert('Canteiro salvo!');

    console.log('Canteiro cadastrado:', novo);

    window.location.href = '/pages-voluntario/minhahorta-voluntario.html';
}

function renderizarCanteiros() {
    const container = document.getElementById('lista-canteiros');
    if (!container) return;
    const canteiros = JSON.parse(localStorage.getItem('canteiros')) || [];

    console.log('Renderizando canteiros:', canteiros.length);

    container.innerHTML = '';

    canteiros.forEach(c => {
        const hoje = new Date();
        const plantioFormatado = formatarData(new Date(c.dataPlantio));
        const dataColheita = calcularDataColheita(c.dataPlantio, c.tempoColheita);
        const diasRestantes = Math.ceil((dataColheita - hoje) / (1000 * 60 * 60 * 24));
        const alertaClasse = diasRestantes <= 5 ? 'alerta-colheita' : '';

        const card = document.createElement('div');
        card.className = `card ${alertaClasse}`.trim();

        card.innerHTML = `
            <div class="card-horta">
                <strong>${c.nomeHorta}</strong> - <small>${c.plantaCultivada}</small><br>
                <small>Plantio: ${plantioFormatado} | Área: <span>${c.areaPlantio}m²</span> | Localização: ${c.localizacao}</small><br>
                <small>Dias restantes para colheita: ${diasRestantes}</small> <br>
                <button onclick="excluirCanteiro(${c.id})">Excluir</button>
            </div>
        `;
        container.appendChild(card);
    });
}
document.addEventListener('DOMContentLoaded', renderizarCanteiros);

function excluirCanteiro(id) {
    let canteiros = JSON.parse(localStorage.getItem('canteiros')) || [];
    canteiros = canteiros.filter(c => c.id !== id);
    localStorage.setItem('canteiros', JSON.stringify(canteiros));
    renderizarCanteiros();
}

function calcularDataColheita(dataPlantio, tempoColheita) {
    const plantio = new Date(dataPlantio);

    const dataColheita = new Date(plantio);
    dataColheita.setDate(dataColheita.getDate() + tempoColheita);
    return dataColheita;
}

function sair() {
    window.location.href = '../index.html';
}
