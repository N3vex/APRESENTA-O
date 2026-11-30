
const slides = [...document.querySelectorAll(".slide")];

const imagens = document.querySelectorAll(".pokemon");

const campos = [
    ...document.querySelectorAll(
        ".slide h1, .slide h2, .slide p, .slide code"
    )
];

const contador = document.querySelector("#contador");
const anterior = document.querySelector("#anterior");
const proximo = document.querySelector("#proximo");
const controles = document.querySelector("#controles");
const editar = document.querySelector("#editar");

let atual = 0;
let editando = false;

const chave = "apresentacao-pokedex-v3";

const enderecoAnimado =
    "https://play.pokemonshowdown.com/sprites/ani/";

const enderecoGitHub =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";

const nomesPokemon = {
    1: "bulbasaur",
    2: "ivysaur",
    3: "venusaur",
    4: "charmander",
    5: "charmeleon",
    6: "charizard",
    7: "squirtle",
    8: "wartortle",
    9: "blastoise",
    25: "pikachu",
    26: "raichu",
    39: "jigglypuff",
    52: "meowth",
    54: "psyduck",
    94: "gengar",
    130: "gyarados",
    133: "eevee",
    143: "snorlax",
    149: "dragonite",
    150: "mewtwo",
    151: "mew",
    448: "lucario",
    658: "greninja"
};

const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

async function carregarPokemon(imagem) {

    const id = imagem.dataset.id;

    const imagemReserva =
        `${enderecoGitHub}${id}.png`;

    imagem.onerror = () => {

        imagem.onerror = null;

        imagem.src = imagemReserva;

    };

    if (reduzirMovimento.matches) {

        imagem.src = imagemReserva;

        return;

    }

    let nome = nomesPokemon[id];

    if (!nome) {

        try {

            const resposta = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${id}`
            );

            if (!resposta.ok) {
                throw new Error("Pokémon não encontrado.");
            }

            const dados = await resposta.json();

            nome = dados.name;

        } catch (erro) {

            imagem.src = imagemReserva;

            return;

        }

    }

    imagem.src = `${enderecoAnimado}${nome}.gif`;

}

imagens.forEach(carregarPokemon);

reduzirMovimento.addEventListener("change", () => {

    imagens.forEach(carregarPokemon);

});

function mostrarSlide(numero) {

    atual = Math.max(
        0,
        Math.min(slides.length - 1, numero)
    );

    slides.forEach((slide, indice) => {

        slide.classList.toggle(
            "ativa",
            indice === atual
        );

    });

    contador.textContent =
        `${atual + 1} / ${slides.length}`;

    anterior.disabled = atual === 0;

    proximo.disabled = atual === slides.length - 1;

}

function salvarTextos() {

    const textos = campos.map(campo => {

        return campo.innerText;

    });

    try {

        localStorage.setItem(
            chave,
            JSON.stringify(textos)
        );

        return true;

    } catch (erro) {

        alert("Não foi possível salvar os textos.");

        return false;

    }

}

function carregarTextos() {

    try {

        const textos = JSON.parse(
            localStorage.getItem(chave) || "null"
        );

        if (!Array.isArray(textos)) {
            return;
        }

        campos.forEach((campo, indice) => {

            if (typeof textos[indice] === "string") {

                campo.innerText = textos[indice];

            }

        });

    } catch (erro) {

        console.log("Erro ao carregar textos.");

    }

}

document.querySelectorAll("[data-go]").forEach(botao => {

    botao.addEventListener("click", () => {

        mostrarSlide(Number(botao.dataset.go));

    });

});

anterior.addEventListener("click", () => {

    mostrarSlide(atual - 1);

});

proximo.addEventListener("click", () => {

    mostrarSlide(atual + 1);

});

document.querySelector("#inicio").addEventListener("click", () => {

    mostrarSlide(0);

});

document.querySelector("#menu").addEventListener("click", () => {

    controles.classList.toggle("aberto");

});

editar.addEventListener("click", () => {

    if (editando && !salvarTextos()) {
        return;
    }

    editando = !editando;

    campos.forEach(campo => {

        campo.contentEditable =
            editando ? "plaintext-only" : "false";

    });

    editar.textContent =
        editando ? "Salvar textos" : "Editar textos";

});

document.querySelector("#restaurar").addEventListener("click", () => {

    if (confirm("Deseja restaurar os textos originais?")) {

        try {

            localStorage.removeItem(chave);

            location.reload();

        } catch (erro) {

            alert("Não foi possível restaurar.");

        }

    }

});

document.querySelector("#tela").addEventListener("click", async () => {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        } else {

            await document.documentElement.requestFullscreen();

        }

        controles.classList.remove("aberto");

    } catch (erro) {

        alert("Tela cheia indisponível neste navegador.");

    }

});

document.addEventListener("keydown", evento => {

    if (evento.target.isContentEditable) {
        return;
    }

    switch (evento.key) {

        case "ArrowRight":

            mostrarSlide(atual + 1);

            break;

        case "ArrowLeft":

            mostrarSlide(atual - 1);

            break;

        case "Home":

            mostrarSlide(0);

            break;

        case "End":

            mostrarSlide(slides.length - 1);

            break;

        case "Escape":

            controles.classList.remove("aberto");

            break;

    }

});

carregarTextos();

mostrarSlide(0);
