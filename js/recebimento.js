"use strict";

/* =========================================================
   CONFIGURAÇÃO
========================================================= */

const CHAVE_PEDIDOS = "pedidosRecebimento";

const CHAVE_RECEBIMENTO_ATIVO =
    "recebimentoEmAndamento";

const CHAVE_PEDIDO_EDICAO =
    "pedidoEmEdicao";

const CHAVE_MODO_EDICAO =
    "modoEdicaoRecebimento";

const PAGINA_NOVO_PEDIDO =
    "novo-pedido.html";


/* =========================================================
   ELEMENTOS
========================================================= */

const timeline =
    document.getElementById("timeline");

const estadoVazio =
    document.getElementById("estadoVazio");

const tituloEstadoVazio =
    document.getElementById("tituloEstadoVazio");

const descricaoEstadoVazio =
    document.getElementById("descricaoEstadoVazio");

const totalRecebimentos =
    document.getElementById("totalRecebimentos");

const totalPedidos =
    document.getElementById("totalPedidos");

const totalProdutos =
    document.getElementById("totalProdutos");

const campoPesquisa =
    document.getElementById("campoPesquisa");

const btnLimparPesquisa =
    document.getElementById("btnLimparPesquisa");

const modalOverlay =
    document.getElementById("modalOverlay");

const modalCliente =
    document.getElementById("modalCliente");

const modalPedido =
    document.getElementById("modalPedido");

const feedback =
    document.getElementById("feedback");


/* =========================================================
   DADOS
========================================================= */

function obterPedidos() {

    try {

        const dados =
            localStorage.getItem(
                CHAVE_PEDIDOS
            );

        if (!dados) {
            return [];
        }

        const pedidos =
            JSON.parse(dados);

        return Array.isArray(pedidos)
            ? pedidos
            : [];

    } catch (erro) {

        console.error(
            "Erro ao carregar pedidos:",
            erro
        );

        return [];
    }
}


function salvarPedidos(pedidos) {

    try {

        localStorage.setItem(
            CHAVE_PEDIDOS,
            JSON.stringify(pedidos)
        );

    } catch (erro) {

        console.error(
            "Erro ao salvar pedidos:",
            erro
        );
    }
}


/* =========================================================
   PRODUTOS
========================================================= */

function obterProdutos(pedido) {

    if (
        pedido &&
        Array.isArray(pedido.produtos)
    ) {

        return pedido.produtos;
    }

    return [];
}


/* =========================================================
   TEXTO
========================================================= */

function escaparHTML(valor) {

    if (
        valor === null ||
        valor === undefined
    ) {

        return "";
    }

    return String(valor)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


function normalizarTexto(valor) {

    return String(valor || "")
        .normalize("NFD")
        .replace(
            /[\u0300-\u036f]/g,
            ""
        )
        .toLowerCase()
        .trim();
}


/* =========================================================
   DATA
========================================================= */

function obterDataObjeto(pedido) {

    if (!pedido) {
        return null;
    }

    const valor =
        pedido.recebidoEm ||
        pedido.dataHora ||
        pedido.criadoEm;

    if (!valor) {
        return null;
    }

    const data =
        new Date(valor);

    if (
        Number.isNaN(
            data.getTime()
        )
    ) {

        return null;
    }

    return data;
}


function obterDataPedido(pedido) {

    if (
        pedido &&
        pedido.data
    ) {

        return String(
            pedido.data
        );
    }

    const data =
        obterDataObjeto(
            pedido
        );

    if (!data) {
        return "-";
    }

    return data.toLocaleDateString(
        "pt-BR",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    );
}


function obterHoraPedido(pedido) {

    if (
        pedido &&
        pedido.hora
    ) {

        return String(
            pedido.hora
        );
    }

    const data =
        obterDataObjeto(
            pedido
        );

    if (!data) {
        return "";
    }

    return data.toLocaleTimeString(
        "pt-BR",
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );
}


function obterDataOrdenacao(pedido) {

    const data =
        obterDataObjeto(
            pedido
        );

    if (!data) {
        return 0;
    }

    return data.getTime();
}


/* =========================================================
   PESQUISA
========================================================= */

function filtrarPedidos(
    pedidos,
    termo
) {

    const pesquisa =
        normalizarTexto(
            termo
        );

    if (!pesquisa) {
        return pedidos;
    }

    return pedidos.filter(
        pedido => {

            const cliente =
                normalizarTexto(
                    pedido.cliente ||
                    pedido.nomeCliente ||
                    ""
                );

            const numero =
                normalizarTexto(
                    pedido.numeroPedido ||
                    pedido.pedido ||
                    ""
                );

            return (
                cliente.includes(
                    pesquisa
                ) ||
                numero.includes(
                    pesquisa
                )
            );
        }
    );
}


/* =========================================================
   RESUMO
========================================================= */

function atualizarResumo(
    pedidos
) {

    if (totalRecebimentos) {

        totalRecebimentos.textContent =
            pedidos.length;
    }

    if (totalPedidos) {

        totalPedidos.textContent =
            pedidos.length;
    }

    let quantidade = 0;

    pedidos.forEach(
        pedido => {

            obterProdutos(
                pedido
            ).forEach(
                produto => {

                    quantidade +=
                        Number(
                            produto.quantidade || 1
                        );
                }
            );
        }
    );

    if (totalProdutos) {

        totalProdutos.textContent =
            quantidade;
    }
}


/* =========================================================
   TIMELINE
========================================================= */

function renderizarTimeline() {

    if (!timeline) {
        return;
    }

    const pedidos =
        obterPedidos();

    const termo =
        campoPesquisa
            ? campoPesquisa.value
            : "";

    const filtrados =
        filtrarPedidos(
            pedidos,
            termo
        );

    timeline.innerHTML = "";

    atualizarResumo(
        pedidos
    );


    /* Nenhum recebimento */

    if (
        pedidos.length === 0
    ) {

        timeline.style.display =
            "none";

        if (estadoVazio) {

            estadoVazio.style.display =
                "flex";
        }

        if (tituloEstadoVazio) {

            tituloEstadoVazio.textContent =
                "Nenhum recebimento";
        }

        if (descricaoEstadoVazio) {

            descricaoEstadoVazio.textContent =
                "Os pedidos recebidos aparecerão aqui.";
        }

        return;
    }


    /* Nenhum resultado */

    if (
        filtrados.length === 0
    ) {

        timeline.style.display =
            "none";

        if (estadoVazio) {

            estadoVazio.style.display =
                "flex";
        }

        if (tituloEstadoVazio) {

            tituloEstadoVazio.textContent =
                "Nenhum pedido encontrado";
        }

        if (descricaoEstadoVazio) {

            descricaoEstadoVazio.textContent =
                "Não encontramos nenhum recebimento para essa pesquisa.";
        }

        return;
    }


    timeline.style.display =
        "flex";

    if (estadoVazio) {

        estadoVazio.style.display =
            "none";
    }


    const ordenados =
        [...filtrados].sort(
            (
                a,
                b
            ) => {

                return (
                    obterDataOrdenacao(b) -
                    obterDataOrdenacao(a)
                );
            }
        );


    ordenados.forEach(
        pedido => {

            timeline.appendChild(
                criarCard(
                    pedido
                )
            );
        }
    );
}


/* =========================================================
   CARD
========================================================= */

function criarCard(
    pedido
) {

    const card =
        document.createElement(
            "article"
        );

    card.className =
        "card-recebimento";


    const produtos =
        obterProdutos(
            pedido
        );


    const cliente =
        String(
            pedido.cliente ||
            pedido.nomeCliente ||
            "CLIENTE NÃO INFORMADO"
        ).toUpperCase();


    const numeroPedido =
        pedido.numeroPedido ||
        pedido.pedido ||
        "-";


    const data =
        obterDataPedido(
            pedido
        );


    const hora =
        obterHoraPedido(
            pedido
        );


    const quantidadeTotal =
        produtos.reduce(
            (
                total,
                produto
            ) => {

                return (
                    total +
                    Number(
                        produto.quantidade || 1
                    )
                );

            },
            0
        );


    let produtosHTML = "";


    if (
        produtos.length === 0
    ) {

        produtosHTML = `
            <div class="sem-produtos">
                Nenhum produto registrado.
            </div>
        `;

    } else {

        produtos.forEach(
            (
                produto,
                indice
            ) => {

                const nome =
                    produto.nome ||
                    "Produto sem nome";


                const codigoReduzido =
                    produto.codigoReduzido ||
                    "";


                const quantidade =
                    Number(
                        produto.quantidade || 1
                    );


                const oculto =
                    indice >= 3
                        ? "oculto"
                        : "";


                produtosHTML += `

                    <div
                        class="item-produto-card ${oculto}"
                        data-produto-index="${indice}"
                    >

                        <div class="produto-detalhes">

                            <span class="produto-nome">
                                ${escaparHTML(nome)}
                            </span>

                            ${
                                codigoReduzido
                                    ? `
                                        <span class="produto-codigo">
                                            Código reduzido:
                                            ${escaparHTML(
                                                codigoReduzido
                                            )}
                                        </span>
                                    `
                                    : ""
                            }

                        </div>


                        <div class="produto-quantidade">
                            ${quantidade}x
                        </div>

                    </div>
                `;
            }
        );
    }


    const botaoProdutos =
        produtos.length > 3
            ? `

                <button
                    type="button"
                    class="btn-ver-produtos"
                    data-acao="produtos"
                    data-expandido="false"
                >
                    Ver todos os ${produtos.length} produtos
                </button>

            `
            : "";


    card.innerHTML = `

        <div class="card-topo">

            <div class="card-identificacao">

                <div class="card-pedido">
                    PEDIDO #${escaparHTML(numeroPedido)}
                </div>


                <div class="card-cliente">
                    ${escaparHTML(cliente)}
                </div>


                <div class="card-data">
                    Recebimento realizado
                </div>

            </div>


            <div class="card-data-box">

                <span>
                    DATA
                </span>


                <strong>
                    ${escaparHTML(data)}
                </strong>


                ${
                    hora
                        ? `
                            <span>
                                ${escaparHTML(hora)}
                            </span>
                        `
                        : ""
                }

            </div>

        </div>


        <div class="card-produtos">

            <div class="produtos-cabecalho">

                <strong>
                    Produtos
                </strong>


                <span class="quantidade-produtos">

                    ${produtos.length}

                    ${
                        produtos.length === 1
                            ? "produto"
                            : "produtos"
                    }

                </span>

            </div>


            <div class="lista-produtos-card">

                ${produtosHTML}

                ${botaoProdutos}

            </div>

        </div>


        <div class="card-acoes">

            <div class="card-total">

                Total de itens:

                <strong>
                    ${quantidadeTotal}
                </strong>

            </div>


            <div class="acoes-direita">

                <button
                    type="button"
                    class="btn-editar"
                    data-acao="editar"
                >
                    ✏ Editar
                </button>


                <button
                    type="button"
                    class="btn-apagar"
                    data-acao="apagar"
                >
                    🗑 Apagar
                </button>

            </div>

        </div>
    `;


    /* EDITAR */

    const btnEditar =
        card.querySelector(
            '[data-acao="editar"]'
        );

    if (btnEditar) {

        btnEditar.addEventListener(
            "click",
            () => {

                editarPedido(
                    pedido
                );
            }
        );
    }


    /* APAGAR */

    const btnApagar =
        card.querySelector(
            '[data-acao="apagar"]'
        );

    if (btnApagar) {

        btnApagar.addEventListener(
            "click",
            () => {

                abrirModalExclusao(
                    pedido
                );
            }
        );
    }


    /* PRODUTOS */

    const btnProdutos =
        card.querySelector(
            '[data-acao="produtos"]'
        );

    if (btnProdutos) {

        btnProdutos.addEventListener(
            "click",
            () => {

                alternarProdutos(
                    card,
                    btnProdutos,
                    produtos.length
                );
            }
        );
    }


    return card;
}


/* =========================================================
   EXPANDIR PRODUTOS
========================================================= */

function alternarProdutos(
    card,
    botao,
    quantidade
) {

    const expandido =
        botao.dataset.expandido ===
        "true";


    card
        .querySelectorAll(
            ".item-produto-card"
        )
        .forEach(
            produto => {

                const indice =
                    Number(
                        produto.dataset.produtoIndex
                    );

                if (
                    indice >= 3
                ) {

                    produto.classList.toggle(
                        "oculto",
                        expandido
                    );
                }
            }
        );


    if (expandido) {

        botao.textContent =
            `Ver todos os ${quantidade} produtos`;

        botao.dataset.expandido =
            "false";

    } else {

        botao.textContent =
            "Ocultar produtos";

        botao.dataset.expandido =
            "true";
    }
}


/* =========================================================
   EDITAR PEDIDO
========================================================= */

function editarPedido(
    pedido
) {

    localStorage.setItem(
        CHAVE_PEDIDO_EDICAO,
        JSON.stringify(
            pedido
        )
    );

    localStorage.setItem(
        CHAVE_MODO_EDICAO,
        "true"
    );

    window.location.href =
        PAGINA_NOVO_PEDIDO;
}


/* =========================================================
   NOVO RECEBIMENTO
========================================================= */

function irParaReceberPedido() {

    const ativo =
        localStorage.getItem(
            CHAVE_RECEBIMENTO_ATIVO
        );


    if (ativo) {

        window.location.href =
            PAGINA_NOVO_PEDIDO;

        return;
    }


    const novoRecebimento = {

        id:
            Date.now(),

        cliente:
            "",

        numeroPedido:
            "",

        produtos:
            [],

        criadoEm:
            new Date().toISOString()
    };


    localStorage.setItem(
        CHAVE_RECEBIMENTO_ATIVO,
        JSON.stringify(
            novoRecebimento
        )
    );


    window.location.href =
        PAGINA_NOVO_PEDIDO;
}


/* =========================================================
   MODAL DE EXCLUSÃO
========================================================= */

let pedidoParaExcluir =
    null;


function abrirModalExclusao(
    pedido
) {

    pedidoParaExcluir =
        pedido;


    if (modalCliente) {

        modalCliente.textContent =
            String(
                pedido.cliente ||
                pedido.nomeCliente ||
                "CLIENTE NÃO INFORMADO"
            ).toUpperCase();
    }


    if (modalPedido) {

        modalPedido.textContent =
            `#${
                pedido.numeroPedido ||
                pedido.pedido ||
                "-"
            }`;
    }


    if (modalOverlay) {

        modalOverlay.classList.add(
            "aberto"
        );

        modalOverlay.setAttribute(
            "aria-hidden",
            "false"
        );
    }
}


function fecharModal() {

    pedidoParaExcluir =
        null;


    if (!modalOverlay) {
        return;
    }


    /*
     * Retira o foco de um botão
     * antes de aplicar aria-hidden.
     */

    if (
        document.activeElement &&
        modalOverlay.contains(
            document.activeElement
        )
    ) {

        document.activeElement.blur();
    }


    modalOverlay.classList.remove(
        "aberto"
    );

    modalOverlay.setAttribute(
        "aria-hidden",
        "true"
    );
}


/* =========================================================
   CONFIRMAR EXCLUSÃO
========================================================= */

function confirmarExclusao() {

    if (
        !pedidoParaExcluir
    ) {

        return;
    }


    const pedidos =
        obterPedidos();


    const indice =
        pedidos.findIndex(
            pedido => {

                if (
                    pedido.id &&
                    pedidoParaExcluir.id
                ) {

                    return (
                        String(
                            pedido.id
                        ) ===
                        String(
                            pedidoParaExcluir.id
                        )
                    );
                }


                return (
                    pedido ===
                    pedidoParaExcluir
                );
            }
        );


    if (
        indice === -1
    ) {

        fecharModal();

        mostrarFeedback(
            "Pedido não encontrado."
        );

        return;
    }


    pedidos.splice(
        indice,
        1
    );


    salvarPedidos(
        pedidos
    );


    fecharModal();

    renderizarTimeline();


    mostrarFeedback(
        "Recebimento apagado com sucesso."
    );
}


/* =========================================================
   FEEDBACK
========================================================= */

let timeoutFeedback;


function mostrarFeedback(
    mensagem
) {

    if (!feedback) {
        return;
    }


    feedback.textContent =
        mensagem;


    feedback.classList.add(
        "visivel"
    );


    clearTimeout(
        timeoutFeedback
    );


    timeoutFeedback =
        setTimeout(
            () => {

                feedback.classList.remove(
                    "visivel"
                );

            },
            3000
        );
}


/* =========================================================
   EVENTOS
========================================================= */

/*
 * IMPORTANTE:
 *
 * PDF, EXCEL E JSON NÃO FICAM AQUI.
 *
 * Esses eventos são responsabilidade
 * exclusiva do exportaçoes.js.
 */


/* Receber pedido */

const btnReceberPedido =
    document.getElementById(
        "btnReceberPedido"
    );

if (btnReceberPedido) {

    btnReceberPedido.addEventListener(
        "click",
        irParaReceberPedido
    );
}


/* Receber pelo estado vazio */

const btnReceberVazio =
    document.getElementById(
        "btnReceberVazio"
    );

if (btnReceberVazio) {

    btnReceberVazio.addEventListener(
        "click",
        irParaReceberPedido
    );
}


/* Voltar */

const btnVoltar =
    document.getElementById(
        "btnVoltar"
    );

if (btnVoltar) {

    btnVoltar.addEventListener(
        "click",
        () => {

            window.location.href =
                "index.html";
        }
    );
}


/* Pesquisa */

if (campoPesquisa) {

    campoPesquisa.addEventListener(
        "input",
        renderizarTimeline
    );
}


/* Limpar pesquisa */

if (btnLimparPesquisa) {

    btnLimparPesquisa.addEventListener(
        "click",
        () => {

            campoPesquisa.value =
                "";

            renderizarTimeline();

            campoPesquisa.focus();
        }
    );
}


/* Cancelar exclusão */

const btnCancelarExclusao =
    document.getElementById(
        "btnCancelarExclusao"
    );

if (btnCancelarExclusao) {

    btnCancelarExclusao.addEventListener(
        "click",
        fecharModal
    );
}


/* Confirmar exclusão */

const btnConfirmarExclusao =
    document.getElementById(
        "btnConfirmarExclusao"
    );

if (btnConfirmarExclusao) {

    btnConfirmarExclusao.addEventListener(
        "click",
        confirmarExclusao
    );
}


/* Clique fora do modal */

if (modalOverlay) {

    modalOverlay.addEventListener(
        "click",
        evento => {

            if (
                evento.target ===
                modalOverlay
            ) {

                fecharModal();
            }
        }
    );
}


/* ESC */

document.addEventListener(
    "keydown",
    evento => {

        if (
            evento.key === "Escape" &&
            modalOverlay &&
            modalOverlay.classList.contains(
                "aberto"
            )
        ) {

            fecharModal();
        }
    }
);


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

console.log(
    "Recebimentos: JavaScript carregado."
);

console.log(
    "Pedidos encontrados:",
    obterPedidos().length
);

renderizarTimeline();