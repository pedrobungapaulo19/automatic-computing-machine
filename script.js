let dadosApps = []; // Variável para armazenar os dados carregados
const cardContainer = document.querySelector('.card-container');
const inputBusca = document.getElementById('input-busca');


// Função para carregar os dados do data.json
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        if (!resposta.ok) {
            throw new Error(`Erro HTTP! Status: ${resposta.status}`);
        }
        dadosApps = await resposta.json();
    } catch (erro) {
        console.error("Erro ao carregar os dados:", erro);
        // Exibe uma mensagem de erro no container principal
        cardContainer.innerHTML = '<p style="color:red; text-align:center;">Erro ao carregar dados. Verifique se o arquivo data.json existe.</p>';
    }
}


// Função principal que inicia a busca e renderiza os cards
async function iniciarBusca() {
    // Garante que os dados sejam carregados se ainda não estiverem na memória
    if (dadosApps.length === 0) {
        await carregarDados();
    }
    
    const termoBusca = inputBusca.value.toLowerCase().trim();
    
    // Filtra os dados
    const dadosFiltrados = dadosApps.filter(item => 
        item.linguagem.toLowerCase().includes(termoBusca) ||
        item.nome.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}


// Função para renderizar os cards no DOM
function renderizarCards(dados) {
    cardContainer.innerHTML = ''; // Limpa o container
    
    if (dados.length === 0) {
        cardContainer.innerHTML = '<p style="color:var(--tertiary-color); font-size:1.2rem; text-align:center; padding-top: 50px;">Nenhum aplicativo encontrado. Tente outra linguagem ou termo.</p>';
        return;
    }

    dados.forEach(app => {
        const cardHTML = `
            <article class="card">
                <div class="card-content">
                    <h2>${app.nome}</h2>
                    <p><strong>Desenvolvido em:</strong> ${app.linguagem}</p>
                    <p>${app.descricao}</p>
                </div>
                <a href="${app.link}" target="_blank">
                    <i class="fas fa-download"></i> Download / Saiba mais
                </a>
            </article>
        `;
        cardContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
}

// Event listener para a busca em tempo real no input (ao digitar)
inputBusca.addEventListener('keyup', (event) => {
    // Inicia a busca sempre que uma tecla é levantada
    iniciarBusca();
});

// Renderiza todos os cards ao carregar a página pela primeira vez
document.addEventListener('DOMContentLoaded', () => {
    // Carrega e renderiza todos os dados logo na inicialização
    iniciarBusca(); 
});

// Expõe a função para o HTML (para o atributo onclick do botão)
window.iniciarBusca = iniciarBusca;