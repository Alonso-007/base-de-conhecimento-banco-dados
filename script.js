const root = document.documentElement;
const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("header input");
const btnTema = document.getElementById("botao-Tema");
let dados = [];

 btnTema.addEventListener("click", () => {
     const claro = root.getAttribute("data-tema") === "claro";

    if(claro) {
        root.removeAttribute("data-tema");
    } else {
        root.setAttribute("data-tema", "claro");
    }
 })

async function iniciarBusca() {
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Falha ao buscar dados:", error);
            return;
        }
    }

    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = "";
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>Data de criação: ${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <h3>Principais Características</h3>
        <p>${dado.caracteristicas}</p>
        <h3>Principais Funcionalidades</h3>
        ${renderizarFuncionalidades(dado.principais_funcionalidades)}
        <a href="${dado.link_oficial}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

function renderizarFuncionalidades(funcionalidades) {
    let listaFuncionalidades = "<ul>";

    for (let funcionalidade of funcionalidades) {
        listaFuncionalidades = `${listaFuncionalidades} <li> ${funcionalidade} </li>`;
    }
    
    listaFuncionalidades = `${listaFuncionalidades} </ul>`;
    return listaFuncionalidades;
}