// // Array das plantas
// let plantas = JSON.parse(localStorage.getItem('plantas')) || [];

// // Const das seções
// const secaoBoasVindas = document.querySelector('#boas-vindas');
// const secaoPainel = document.querySelector('#painel-controle');
// const secaoNovoPlantio = document.querySelector('#novo-plantio');
// const secaoMapa = document.querySelector('#mapa-hortas');

// // Const dos inputs
// const inputLoginUsuario = document.getElementById('inputUsuario').value;
// const inputLoginSenha = document.getElementById('inputSenha').value;
// const inputLogin = document.querySelector('#btn-entrar');

// // Listener para o login
// inputLogin.addEventListener('click', () => {

//     if ((inputLoginUsuario === 'admin' || inputLoginUsuario === 'voluntário') && inputLoginSenha === '1234') {
//         secaoBoasVindas.style.display = 'none';
//         secaoPainel.style.display = '';
//         renderizarHortas();
//     } else {
//         console.log('Verifique seu usuário e sua senha.');
//     }
// });

// function cadastrar() {
//     const nomeHorta = document.querySelector('#inputNomeHorta').value;
//     const plantaCultivada = document.querySelector('#plantaCultivada').value;
//     const dataPlantio = document.querySelector('#inputData').value;
//     const localizacao = document.querySelector('#inputLocalizacao').value;

//     const novaHorta = {
//         id: Date.now(),
//         nomeHorta: nomeHorta,
//         plantaCultivada: plantaCultivada,
//         dataPlantio: dataPlantio,
//         localizacao: localizacao,
//     };

//     plantas.push(novaHorta);
//     localStorage.setItem('plantas', JSON.stringify(plantas));
//     alert('Horta salva com sucesso!');

//     document.querySelector('#inputNomeHorta').value = '';
//     document.querySelector('#plantaCultivada').value = '';
//     document.querySelector('#inputData').value = '';
//     document.querySelector('#inputLocalizacao').value = '';

//     renderizarHortas();
// }


// function renderizarHortas() {
//     const lista = document.querySelector('#lista-plantas');
//     lista.innerHTML = "";

//     plantas.forEach(p => {
//         const item = document.createElement('div');
//         item.className = 'card-planta';

//         item.innerHTML = `
//             <h3>${p.nome}</h3>
//             <p><strong>Nome da horta:</strong> ${p.nomeHorta}</p>
//             <p><strong>Planta cultivada:</strong> ${p.plantaCultivada}</p>
//             <p><strong>Data de plantio:</strong> ${p.dataPlantio}</p>
//             <p><strong>Localização:</strong> ${p.localizacao}</p>
//             <hr>
//         `;

//         lista.appendChild(item);
//     });
// }

