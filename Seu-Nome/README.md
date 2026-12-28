# 🎬 Seu-Nome - Plataforma de Catálogo & Streaming Local

O **Seu-Nome** é uma aplicação web front-end desenvolvida com foco em simplicidade, desempenho e organização de mídia local (Filmes, Séries e Animes). O projeto funciona como uma central de streaming offline/local, permitindo navegar por categorias, filtrar por gêneros dinâmicos e reproduzir vídeos diretamente no navegador.

---

## ✨ Funcionalidades

- **Vitrine Inicial & Categorias:** Tela inicial com destaques e cards em formato de banner para acesso rápido às seções de **Animes**, **Filmes**, **Séries** e **Conteúdo Restrito (+18)**.
- **Filtros Dinâmicos por Gênero:** Os botões de gênero são gerados automaticamente a partir dos itens cadastrados em cada categoria.
- **Busca Inteligente:** Pesquisa em tempo real integrada ao catálogo.
- **Player Integrado (Modal):** Reprodutor de vídeo HTML5 com seleção de episódios e sinopse.
- **Catálogo Modular (`data.js`):** Separação completa entre os dados do catálogo e a interface, facilitando a adição de novos títulos sem alterar o layout.
- **Suporte a PWA (Progressive Web App):** Pode ser instalado na tela inicial de dispositivos móveis (como Android) via navegador em rede local.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** (Estrutura semântica e player de vídeo nativo)
- **CSS3** (Dark mode, CSS Grid responsivo e estilização moderna)
- **JavaScript (Vanilla JS)** (Manipulação de DOM, filtros dinâmicos e controle de estado)

---

## 📂 Estrutura de Pastas

```text
Seu-Nome/
├── index.html      # Estrutura principal da aplicação
├── style.css       # Estilização e layout responsivo
├── script.js       # Lógica de navegação, filtros e player
├── data.js         # Arquivo de configuração e cadastro do catálogo
├── capa/           # Diretório para as imagens de capa dos títulos
└── videos/         # Diretório para os arquivos de vídeo (.mp4)
```

---

## 🚀 Como Executar o Projeto

### 1. Modo Local (Direto no Navegador)
1. Baixe ou clone este repositório.
2. Adicione suas imagens na pasta `capa/` e seus vídeos `.mp4` na pasta `videos/`.
3. Cadastre os títulos no arquivo `data.js` seguindo o modelo existente.
4. Abra o arquivo `index.html` no seu navegador.

### 2. Via Servidor Local (Recomendado para acesso pelo celular via Wi-Fi)
Na pasta raiz do projeto, execute um servidor HTTP local:

```bash
# Usando Python
python3 -m http.server 8000

# Ou usando Node.js (recomendado para streaming fluido)
npx http-server -p 8000
```

Depois, acesse `http://SEU-IP-LOCAL:8000` pelo navegador do computador ou celular conectado na mesma rede.

---

## 📝 Exemplo de Cadastro no `data.js`

```javascript
{
    id: 1,
    titulo: "Título de Exemplo",
    categoria: "animes", // Opções: "animes", "filmes", "series" ou "adulto"
    generos: ["Ação", "Aventura"],
    capa: "./capa/exemplo.png",
    sinopse: "Descrição da obra...",
    episodios: [
        { numero: 1, titulo: "Episódio 1", videoUrl: "./videos/exemplo/ep1.mp4" }
    ]
}
```

---

## ⚠️ Aviso Legal

Este repositório contém **apenas o código-fonte da interface** (`HTML`, `CSS` e `JavaScript`). Nenhum arquivo de vídeo ou mídia protegida por direitos autorais é distribuído neste projeto.
