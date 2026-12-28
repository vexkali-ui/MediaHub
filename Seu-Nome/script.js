// ELEMENTOS PRINCIPAIS DA TELA
const secaoDestaquesEl = document.getElementById("secao-destaques");
const catalogoDestaquesEl = document.getElementById("catalogo-destaques");
const secaoBannersEl = document.getElementById("secao-banners");
const secaoCatalogoFiltradoEl = document.getElementById("secao-catalogo-filtrado");

const barraNavegacaoCatEl = document.getElementById("barra-navegacao-cat");
const btnVoltarEl = document.getElementById("btn-voltar");
const btnHomeEl = document.getElementById("btn-home");
const menuGenerosEl = document.getElementById("menu-generos");
const tituloSecaoEl = document.getElementById("titulo-secao");
const catalogoEl = document.getElementById("catalogo");
const campoBuscaEl = document.getElementById("campo-busca");

// ELEMENTOS DO PLAYER
const modalEl = document.getElementById("modal-player");
const fecharModalBtn = document.getElementById("fechar-modal");
const playerVideoEl = document.getElementById("player-video");
const modalTituloEl = document.getElementById("modal-titulo");
const modalSinopseEl = document.getElementById("modal-sinopse");
const listaEpisodiosEl = document.getElementById("lista-episodios");

let categoriaAtual = null; // null = está na Tela Inicial

// NOMES BONITOS PARA EXIBIR NO TÍTULO DE CADA CATEGORIA
const nomesCategorias = {
    animes: "Animes",
    filmes: "Filmes",
    series: "Séries",
    adulto: "Catálogo +18"
};

// FUNÇÃO AUXILIAR: CRIA UM CARD VISUAL
function criarCardHTML(item) {
    const card = document.createElement("div");
    card.classList.add("card-anime");
    card.innerHTML = `
        <img src="${item.capa}" alt="${item.titulo}">
        <div class="card-info">
            <h3>${item.titulo}</h3>
            <span class="tags-genero">${item.generos.join(" • ")}</span>
        </div>
    `;
    card.addEventListener("click", () => abrirPlayer(item));
    return card;
}

// 1. CARREGA A TELA INICIAL (DESTAQUES + BANNERS)
function carregarTelaInicial() {
    categoriaAtual = null;
    campoBuscaEl.value = "";

    // Mostra destaques e banners, esconde filtros e catálogo específico
    secaoDestaquesEl.classList.remove("oculto");
    secaoBannersEl.classList.remove("oculto");
    barraNavegacaoCatEl.classList.add("oculto");
    secaoCatalogoFiltradoEl.classList.add("oculto");

    // Pega apenas itens que NÃO são +18 para os destaques da tela inicial
    const itensPublicos = animesData.filter(item => item.categoria !== "adulto");
    catalogoDestaquesEl.innerHTML = "";

    if (itensPublicos.length === 0) {
        catalogoDestaquesEl.innerHTML = "<p style='color: #888;'>Adicione animes, filmes ou séries no data.js para aparecerem em destaque aqui!</p>";
        return;
    }

    itensPublicos.forEach(item => {
        catalogoDestaquesEl.appendChild(criarCardHTML(item));
    });
}

// 2. ABRE UMA CATEGORIA AO CLICAR NO BANNER
function abrirCategoria(cat) {
    categoriaAtual = cat;

    // Esconde a tela inicial e mostra a barra de gêneros + catálogo da categoria
    secaoDestaquesEl.classList.add("oculto");
    secaoBannersEl.classList.add("oculto");
    barraNavegacaoCatEl.classList.remove("oculto");
    secaoCatalogoFiltradoEl.classList.remove("oculto");

    gerarBotoesGeneros(cat);
    filtrarPorGenero("Todos");
}

// 3. GERA OS BOTÕES DE GÊNERO DA CATEGORIA SELECIONADA
function gerarBotoesGeneros(cat) {
    menuGenerosEl.innerHTML = "";
    const itensDaCategoria = animesData.filter(item => item.categoria === cat);
    const todosGeneros = ["Todos", ...new Set(itensDaCategoria.flatMap(item => item.generos))];

    todosGeneros.forEach(genero => {
        const botao = document.createElement("button");
        botao.classList.add("btn-genero");
        if (genero === "Todos") botao.classList.add("ativo");
        botao.textContent = genero;

        botao.addEventListener("click", () => {
            document.querySelectorAll(".btn-genero").forEach(b => b.classList.remove("ativo"));
            botao.classList.add("ativo");
            filtrarPorGenero(genero);
        });

        menuGenerosEl.appendChild(botao);
    });
}

// 4. FILTRA OS ITENS POR GÊNERO DENTRO DA CATEGORIA ATUAL
function filtrarPorGenero(generoSelecionado) {
    const itensDaCategoria = animesData.filter(item => item.categoria === categoriaAtual);
    const nomeCat = nomesCategorias[categoriaAtual] || "Catálogo";
    
    tituloSecaoEl.textContent = generoSelecionado === "Todos" 
        ? nomeCat 
        : `${nomeCat} • ${generoSelecionado}`;

    const filtrados = generoSelecionado === "Todos"
        ? itensDaCategoria
        : itensDaCategoria.filter(item => item.generos.includes(generoSelecionado));

    renderizarCatalogo(filtrados);
}

function renderizarCatalogo(lista) {
    catalogoEl.innerHTML = "";
    if (lista.length === 0) {
        catalogoEl.innerHTML = "<p style='color: #888;'>Nenhum título cadastrado nesta seção ainda.</p>";
        return;
    }
    lista.forEach(item => catalogoEl.appendChild(criarCardHTML(item)));
}

// EVENTOS DOS BANNERS E BOTÕES DE VOLTAR
document.querySelectorAll(".banner-card").forEach(banner => {
    banner.addEventListener("click", () => {
        const cat = banner.getAttribute("data-cat");
        abrirCategoria(cat);
    });
});

btnVoltarEl.addEventListener("click", carregarTelaInicial);
btnHomeEl.addEventListener("click", carregarTelaInicial);

// 5. BARRA DE PESQUISA INTELIGENTE
campoBuscaEl.addEventListener("input", (evento) => {
    const texto = evento.target.value.toLowerCase().trim();

    if (!texto) {
        // Se apagar a busca, volta para onde estava
        categoriaAtual ? abrirCategoria(categoriaAtual) : carregarTelaInicial();
        return;
    }

    secaoDestaquesEl.classList.add("oculto");
    secaoBannersEl.classList.add("oculto");
    barraNavegacaoCatEl.classList.remove("oculto");
    menuGenerosEl.innerHTML = ""; // Esconde gêneros durante a busca
    secaoCatalogoFiltradoEl.classList.remove("oculto");

    // Se estiver dentro da aba +18, busca lá dentro; se estiver na Home, busca só nos públicos
    const baseBusca = categoriaAtual === "adulto"
        ? animesData.filter(item => item.categoria === "adulto")
        : animesData.filter(item => item.categoria !== "adulto");

    const filtrados = baseBusca.filter(item => item.titulo.toLowerCase().includes(texto));
    tituloSecaoEl.textContent = `Resultados para "${evento.target.value}"`;
    renderizarCatalogo(filtrados);
});

// 6. PLAYER DE VÍDEO
function abrirPlayer(anime) {
    modalTituloEl.textContent = anime.titulo;
    modalSinopseEl.textContent = anime.sinopse;
    listaEpisodiosEl.innerHTML = "";

    anime.episodios.forEach((ep, index) => {
        const btnEp = document.createElement("button");
        btnEp.classList.add("btn-episodio");
        btnEp.textContent = `Ep. ${ep.numero} - ${ep.titulo}`;

        if (index === 0) {
            btnEp.classList.add("assistindo");
            playerVideoEl.src = ep.videoUrl;
            playerVideoEl.load();
        }

        btnEp.addEventListener("click", () => {
            document.querySelectorAll(".btn-episodio").forEach(b => b.classList.remove("assistindo"));
            btnEp.classList.add("assistindo");
            playerVideoEl.src = ep.videoUrl;
            playerVideoEl.load();
            playerVideoEl.play();
        });

        listaEpisodiosEl.appendChild(btnEp);
    });

    modalEl.classList.remove("oculto");
}

fecharModalBtn.addEventListener("click", () => {
    modalEl.classList.add("oculto");
    playerVideoEl.pause();
});

// INICIA O SITE NA TELA INICIAL COM OS BANNERS
carregarTelaInicial();
