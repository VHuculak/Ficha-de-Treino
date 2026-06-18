// BANCO DE DADOS DOS TREINOS (Altere os links dos GIFs aqui conforme necessário)
const treinos = {
    'lower1': {
        titulo: 'TREINO LOWER 1',
        exercicios: [
            { nome: 'Quadríceps: Agachamento – 2 séries', gif: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHRzZ2Qwd2ZzMGlsaGVzeHd1OGwxaG43OG8zbWgzeWd6cnh2MTFqZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKnW11S1wMUMJvq/giphy.gif' },
            { nome: 'Glúteo: Elevação Pélvica – 3 séries', gif: 'https://media.giphy.com/media/J1Y89ThkHjwJxeRS0A/giphy.gif' },
            { nome: 'Quadríceps: Cadeira extensora – 2 séries', gif: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWk3amFqODcwYnJ6ZTVtOTlxd2htNnRydmY5dG9yOGF1aGNsMGRrZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l3vRjZ01E2E4E1vGM/giphy.gif' },
            { nome: 'Posterior: Mesa Flexora – 3 séries', gif: 'https://via.placeholder.com/400x300.gif?text=GIF+Flexao+Deslizante' },
            { nome: 'Abdutor: – 2 série', gif: 'https://via.placeholder.com/400x300.gif?text=GIF+Abducao+Quadril' },
            { nome: 'Panturrilhas: – 3 séries', gif: 'https://via.placeholder.com/400x300.gif?text=GIF+Panturrilha' },
            { nome: 'Abdômen: – 2 séries ', gif: 'https://via.placeholder.com/400x300.gif?text=GIF+Abdominal' }
        ]
    },
    'upper1': {
        titulo: 'TREINO UPPER 1',
        exercicios: [
            { nome: 'Costas: Puxada Alta na Polia – 2 séries', gif: '' },
            { nome: 'Costas: Remada Sentada na Maquina – 2 séries', gif: '' },
            { nome: 'Ombros: Desenvolvimento sentado com halteres – 2 séries', gif: '' },
            { nome: 'Ombros: Elevação lateral com halteres – 2 séries', gif: '' },
            { nome: 'Tríceps: Corda na Polia – 2 séries', gif: '' },
            { nome: 'Peito: Crucifixo maquina (sentada) – 2 séries', gif: '' },
            { nome: 'Bíceps: Rosca na Barra W – 2 séries', gif: '' }
        ]
    },
    'lower2': {
        titulo: 'TREINO LOWER 2',
        exercicios: [
            { nome: 'Posterior: Stiff ou RDL – 2 séries', gif: 'assets/gif/stiff.gif' },
            { nome: 'Agachamento Búlgaro – 4 séries', gif: 'assets/gif/bulgaro.gif' },
            { nome: 'Posterior: Cadeira Flexora – 2 séries', gif: 'assets/gif/flexora.gif' },
            { nome: 'Adutor: - 2 séries', gif: 'assets/gif/abdutor.gif' },
            { nome: 'Abdutor: - 2 séries', gif: 'assets/gif/abdutor.gif' },
            { nome: 'Panturrilhas: – 3 séries', gif: 'assets/gif/panturrilhas.gif' }
        ]
    },
    'upper2': {
        titulo: 'TREINO UPPER 2',
        exercicios: [
            { nome: 'Costas: Remada Sentada na maquina – 2 séries', gif: 'assets/gif/remada-baixa.gif' },
            { nome: 'Costas: Puxada Alta na Polia – 2 séries', gif: 'assets/gif/remada-sentada.gif' },
            { nome: 'Bíceps: Rosca na Barra W – 2 séries', gif: 'assets/gif/rosca-w.gif' },
            { nome: 'Tríceps: Francês na Polia – 2 séries', gif: 'assets/gif/triceps-frances.gif' },
            { nome: 'Ombros: Elevação lateral – 3 séries', gif: 'assets/gif/elevacao-lateral.gif' },
            { nome: 'Peito: Supino Reto Sentado na Maquina – 2 séries', gif: 'assets/gif/supino-reto.gif' }
        ]
    }
};

let treinoAtual = '';

// Troca de tela para exibir o treino selecionado
function abrirTreino(idTreino) {
    treinoAtual = idTreino;
    const dados = treinos[idTreino];
    
    document.getElementById('home-view').style.display = 'none';
    document.getElementById('workout-view').style.display = 'block';
    document.getElementById('titulo-treino').innerText = dados.titulo;

    renderizarLista();
}

// Volta para o menu de seleção dos 4 treinos
function voltarHome() {
    document.getElementById('home-view').style.display = 'block';
    document.getElementById('workout-view').style.display = 'none';
}

// Cria dinamicamente as linhas de exercício na tabela
function renderizarLista() {
    const listaDiv = document.getElementById('lista-exercicios');
    const dados = treinos[treinoAtual];
    
    // Recupera o histórico do LocalStorage do navegador
    let progressoSalvo = JSON.parse(localStorage.getItem('progressoGatinha')) || {};
    let progressoTreino = progressoSalvo[treinoAtual] || {};

    listaDiv.innerHTML = ''; // Limpa a lista antes de reconstruir

    dados.exercicios.forEach((exercicio, index) => {
        const isChecked = progressoTreino[index] ? 'checked' : '';
        const isConcluido = progressoTreino[index] ? 'concluido' : '';

        const itemHTML = `
            <div class="exercicio-item ${isConcluido}" id="exercicio-${index}">
                <div class="exercicio-info">
                    <input type="checkbox" ${isChecked} onchange="marcarConcluido(${index}, this)">
                    <span class="nome-exercicio">${exercicio.nome}</span>
                </div>
                <button class="btn-gif" onclick="abrirModal('${exercicio.gif}')">🎥</button>
            </div>
        `;
        listaDiv.innerHTML += itemHTML;
    });
}

// Executado ao clicar no checkbox (Atualiza o visual e salva no LocalStorage)
function marcarConcluido(index, checkboxElement) {
    const divExercicio = document.getElementById(`exercicio-${index}`);
    let progressoSalvo = JSON.parse(localStorage.getItem('progressoGatinha')) || {};
    
    if (!progressoSalvo[treinoAtual]) {
        progressoSalvo[treinoAtual] = {};
    }

    if (checkboxElement.checked) {
        divExercicio.classList.add('concluido');
        progressoSalvo[treinoAtual][index] = true;
    } else {
        divExercicio.classList.remove('concluido');
        progressoSalvo[treinoAtual][index] = false;
    }

    localStorage.setItem('progressoGatinha', JSON.stringify(progressoSalvo));
}

// Limpa todas as modificações do treino aberto no momento
function zerarTreino() {
    if (confirm("Desejar zerar o progresso deste treino? Esta ação não pode ser desfeita.")) {
        let progressoSalvo = JSON.parse(localStorage.getItem('progressoGatinha')) || {};
        progressoSalvo[treinoAtual] = {}; 
        
        localStorage.setItem('progressoGatinha', JSON.stringify(progressoSalvo));
        renderizarLista();
    }
}

// Funções para gerenciar o Pop-up do GIF descritivo
function abrirModal(linkGif) {
    document.getElementById('img-gif').src = linkGif;
    document.getElementById('modal-gif').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-gif').style.display = 'none';
    document.getElementById('img-gif').src = ''; // Corta o carregamento do GIF ao fechar
}