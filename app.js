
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
const mensagem = document.querySelector("#mensagem");

let atual = 0;
let editando = false;
let tempoMensagem;

const chave = "apresentacao-pokedex-v3";

const enderecoAnimado =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/";

const enderecoAlternativo =
    "https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/showdown/";

function mostrarMensagem(texto) {

    mensagem.textContent = texto;

    mensagem.classList.add("visivel");

    clearTimeout(tempoMensagem);

    tempoMensagem = setTimeout(() => {

        mensagem.classList.remove("visivel");

    }, 4000);

}

function carregarPokemon(imagem, recarregar = false) {

    const id = imagem.dataset.id;

    const versao = recarregar
        ? `?v=${Date.now()}`
        : "";

    const fontes = [
        `${enderecoAnimado}${id}.gif${versao}`,
        `${enderecoAlternativo}${id}.gif${versao}`
    ];

    let tentativa = 0;

    imagem.onerror = () => {

        tentativa++;

        if (tentativa < fontes.length) {

            imagem.src = fontes[tentativa];

        } else {

            imagem.onerror = null;

            console.error(
                "Não foi possível carregar o GIF:",
                id
            );

            mostrarMensagem(
                `Erro ao carregar ${imagem.alt}`
            );

        }

    };

    imagem.onload = () => {

        console.log(
            "Pokémon carregado:",
            imagem.alt,
            imagem.src
        );

    };

    imagem.src = fontes[tentativa];

}

function carregarImagens(recarregar = false) {

    imagens.forEach(imagem => {

        carregarPokemon(imagem, recarregar);

    });

}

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

        return campo.textContent;

    });

    try {

        localStorage.setItem(
            chave,
            JSON.stringify(textos)
        );

        mostrarMensagem("Textos salvos!");

        return true;

    } catch (erro) {

        mostrarMensagem("Erro ao salvar os textos.");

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

                if (campo.textContent !== textos[indice]) {

                    campo.innerText = textos[indice];

                }

            }

        });

    } catch (erro) {

        console.error("Erro ao carregar textos.");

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

document.querySelector("#recarregar").addEventListener("click", () => {

    carregarImagens(true);

    mostrarMensagem("Recarregando Pokémon...");

});

document.querySelector("#restaurar").addEventListener("click", () => {

    if (confirm("Deseja restaurar os textos originais?")) {

        try {

            localStorage.removeItem(chave);

            location.reload();

        } catch (erro) {

            mostrarMensagem("Erro ao restaurar.");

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

        mostrarMensagem("Tela cheia indisponível.");

    }

});

document.addEventListener("keydown", evento => {

    if (evento.target.isContentEditable) {

        return;

    }

    switch (evento.key) {

        case "ArrowRight":

            evento.preventDefault();

            mostrarSlide(atual + 1);

            break;

        case "ArrowLeft":

            evento.preventDefault();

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

carregarImagens();

carregarTextos();

mostrarSlide(0);
