
"use strict";

/* =====================================================
   CONFIGURAÇÃO
===================================================== */

const CHAVE_ATIVO = "recebimentoEmAndamento";
const CHAVE_PEDIDOS = "pedidosRecebimento";
const CHAVE_EDICAO = "pedidoEmEdicao";
const CHAVE_MODO_EDICAO = "modoEdicaoRecebimento";

const PAGINA_RECEBIMENTOS = "recebimento.html";

/* =====================================================
   CATÁLOGO
===================================================== */

/*
 * IMPORTANTE:
 *
 * O catalogo.js deve ser carregado ANTES deste arquivo:
 *
 * <script src="js/catalogo.js"></script>
 * <script src="js/novo-pedido.js"></script>
 *
 * Este código NÃO declara catalogoProdutos.
 * Assim evitamos:
 *
 * Identifier 'catalogoProdutos' has already been declared
 */

let catalogoAtual = [];


/* =====================================================
   ELEMENTOS
===================================================== */

const btnVoltar =
    document.getElementById("btnVoltar");

const cliente =
    document.getElementById("cliente");

const numeroPedido =
    document.getElementById("numeroPedido");

const codigoBarras =
    document.getElementById("codigoBarras");

const codigoReduzido =
    document.getElementById("codigoReduzido");

const etapa1 =
    document.getElementById("etapa1");

const etapa2 =
    document.getElementById("etapa2");

const resumoFinal =
    document.getElementById("resumoFinal");

const status1 =
    document.getElementById("status1");

const status2 =
    document.getElementById("status2");

const resumoEtapa1 =
    document.getElementById("resumoEtapa1");

const resumoEtapa2 =
    document.getElementById("resumoEtapa2");

const btnEtapa1 =
    document.getElementById("btnEtapa1");

const btnEtapa2 =
    document.getElementById("btnEtapa2");

const btnAdicionarProduto =
    document.getElementById("btnAdicionarProduto");

const listaProdutos =
    document.getElementById("listaProdutos");

const listaVazia =
    document.getElementById("listaVazia");

const contadorProdutos =
    document.getElementById("contadorProdutos");

const resumoCliente =
    document.getElementById("resumoCliente");

const resumoPedido =
    document.getElementById("resumoPedido");

const resumoQuantidade =
    document.getElementById("resumoQuantidade");

const btnFinalizar =
    document.getElementById("btnFinalizar");

const modal =
    document.getElementById("modal");

const modalCliente =
    document.getElementById("modalCliente");

const modalPedido =
    document.getElementById("modalPedido");

const modalProdutos =
    document.getElementById("modalProdutos");

const btnCancelar =
    document.getElementById("btnCancelar");

const btnConfirmar =
    document.getElementById("btnConfirmar");

const feedback =
    document.getElementById("feedback");


/* =====================================================
   MODAL PEDIDO DUPLICADO
===================================================== */

const modalPedidoDuplicado =
    document.getElementById("modalPedidoDuplicado");

const duplicadoCliente =
    document.getElementById("duplicadoCliente");

const duplicadoNumero =
    document.getElementById("duplicadoNumero");

const btnNaoAtualizar =
    document.getElementById("btnNaoAtualizar");

const btnAtualizarPedido =
    document.getElementById("btnAtualizarPedido");


/* =====================================================
   ESTADO
===================================================== */

let recebimento = null;

let produtos = [];

let etapaAtual = 1;

let feedbackTimeout = null;

let modoEdicao = false;

let idPedidoEditado = null;

let pedidoDuplicadoEncontrado = null;


/* =====================================================
   CARREGAR CATÁLOGO
===================================================== */

function carregarCatalogo() {

    catalogoAtual = [];

    /*
     * O catalogo.js deve disponibilizar
     * uma variável chamada catalogoProdutos.
     *
     * Usamos window para evitar redeclaração.
     */

    if (
        typeof window.catalogoProdutos !== "undefined" &&
        Array.isArray(window.catalogoProdutos)
    ) {

        catalogoAtual =
            window.catalogoProdutos;

    }

    /*
     * Compatibilidade caso catalogo.js
     * tenha criado outro nome.
     */

    if (
        catalogoAtual.length === 0 &&
        typeof window.catalogo !== "undefined" &&
        Array.isArray(window.catalogo)
    ) {

        catalogoAtual =
            window.catalogo;
    }

    console.log(
        "Catálogo carregado:",
        catalogoAtual.length,
        "produtos"
    );
}


/* =====================================================
   BUSCAR PRODUTO NO CATÁLOGO
===================================================== */

function buscarProdutoCatalogo(codigo) {

    const valor =
        String(codigo || "").trim();

    if (!valor) {
        return null;
    }

    const encontrado =
        catalogoAtual.find(
            produto => {

                const barras =
                    String(
                        produto.codigoBarras || ""
                    ).trim();

                const reduzido =
                    String(
                        produto.codigoReduzido || ""
                    ).trim();

                return (
                    barras === valor ||
                    reduzido === valor
                );
            }
        );

    return encontrado || null;
}


/* =====================================================
   OBTER PEDIDOS
===================================================== */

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


/* =====================================================
   SALVAR PEDIDOS
===================================================== */

function salvarPedidos(pedidos) {

    localStorage.setItem(
        CHAVE_PEDIDOS,
        JSON.stringify(pedidos)
    );
}


/* =====================================================
   CRIAR NOVO RECEBIMENTO
===================================================== */

function criarNovoRecebimento() {

    return {

        id: Date.now(),

        cliente: "",

        numeroPedido: "",

        produtos: [],

        criadoEm:
            new Date().toISOString(),

        etapaAtual: 1
    };
}


/* =====================================================
   LIMPAR CAMPOS DE NOVO PEDIDO
===================================================== */

function limparCamposNovoPedido() {

    cliente.value = "";

    numeroPedido.value = "";

    codigoBarras.value = "";

    codigoReduzido.value = "";

    produtos = [];

    etapaAtual = 1;

    recebimento =
        criarNovoRecebimento();

    modoEdicao = false;

    idPedidoEditado = null;

    renderizarProdutos();

    atualizarEtapas();

    atualizarResumo();

    /*
     * Mantém o novo recebimento em andamento,
     * porém sem qualquer dado do pedido anterior.
     */

    localStorage.setItem(
        CHAVE_ATIVO,
        JSON.stringify(recebimento)
    );
}


/* =====================================================
   CARREGAR
===================================================== */

function carregar() {

    /*
     * O catálogo é carregado SEMPRE
     * quando a página é aberta.
     */

    carregarCatalogo();


    /*
     * Verifica primeiro se é edição.
     */

    const modoSalvo =
        localStorage.getItem(
            CHAVE_MODO_EDICAO
        );

    const pedidoEdicao =
        localStorage.getItem(
            CHAVE_EDICAO
        );

    if (
        modoSalvo === "true" &&
        pedidoEdicao
    ) {

        carregarModoEdicao(
            pedidoEdicao
        );

        return;
    }


    /*
     * Verifica recebimento em andamento.
     */

    const dadosAtivo =
        localStorage.getItem(
            CHAVE_ATIVO
        );


    if (!dadosAtivo) {

        limparCamposNovoPedido();

        return;
    }


    try {

        const ativo =
            JSON.parse(
                dadosAtivo
            );


        /*
         * Se o objeto tiver sido criado
         * para um novo recebimento,
         * carregamos somente ele.
         */

        if (
            ativo &&
            typeof ativo === "object"
        ) {

            recebimento =
                ativo;

            produtos =
                Array.isArray(
                    ativo.produtos
                )
                    ? ativo.produtos
                    : [];


            cliente.value =
                String(
                    ativo.cliente || ""
                ).toUpperCase();


            numeroPedido.value =
                String(
                    ativo.numeroPedido || ""
                );


            etapaAtual =
                Number(
                    ativo.etapaAtual || 1
                );


            if (
                etapaAtual < 1 ||
                etapaAtual > 3
            ) {

                etapaAtual = 1;
            }


            atualizarEtapas();

            renderizarProdutos();

            atualizarResumo();

            return;
        }


    } catch (erro) {

        console.error(
            "Erro ao carregar recebimento:",
            erro
        );
    }


    limparCamposNovoPedido();
}


/* =====================================================
   CARREGAR EDIÇÃO
===================================================== */

function carregarModoEdicao(
    dadosPedido
) {

    try {

        const pedido =
            JSON.parse(
                dadosPedido
            );


        if (
            !pedido ||
            !pedido.id
        ) {

            throw new Error(
                "Pedido inválido."
            );
        }


        modoEdicao = true;

        idPedidoEditado =
            pedido.id;


        recebimento = {
            ...pedido
        };


        produtos =
            Array.isArray(
                pedido.produtos
            )
                ? pedido.produtos.map(
                    produto => ({
                        ...produto
                    })
                )
                : [];


        cliente.value =
            String(
                pedido.cliente ||
                pedido.nomeCliente ||
                ""
            ).toUpperCase();


        numeroPedido.value =
            String(
                pedido.numeroPedido ||
                pedido.pedido ||
                ""
            );


        etapaAtual = 2;


        atualizarEtapas();

        renderizarProdutos();

        atualizarResumo();


        resumoEtapa1.textContent =
            `${cliente.value} • Pedido ${numeroPedido.value}`;


        mostrarFeedback(
            "Editando recebimento."
        );


    } catch (erro) {

        console.error(
            "Erro ao carregar edição:",
            erro
        );


        limparModoEdicao();


        limparCamposNovoPedido();


        mostrarFeedback(
            "Não foi possível carregar o pedido."
        );
    }
}


/* =====================================================
   SALVAR RECEBIMENTO ATIVO
===================================================== */

function salvar() {

    if (!recebimento) {
        return;
    }


    recebimento.cliente =
        cliente.value
            .trim()
            .toUpperCase();


    recebimento.numeroPedido =
        numeroPedido.value
            .trim();


    recebimento.produtos =
        produtos.map(
            produto => ({
                ...produto
            })
        );


    recebimento.etapaAtual =
        etapaAtual;


    /*
     * Edição não usa o recebimento ativo.
     */

    if (!modoEdicao) {

        localStorage.setItem(
            CHAVE_ATIVO,
            JSON.stringify(
                recebimento
            )
        );
    }
}


/* =====================================================
   ATUALIZAR ETAPAS
===================================================== */

function atualizarEtapas() {

    /* ETAPA 1 */

    if (etapaAtual > 1) {

        etapa1.classList.remove(
            "ativa"
        );

        etapa1.classList.add(
            "concluida"
        );

        status1.textContent =
            "✓ Concluída";


        resumoEtapa1.textContent =
            `${cliente.value || "CLIENTE"} • Pedido ${numeroPedido.value || "—"}`;

    } else {

        etapa1.classList.add(
            "ativa"
        );

        etapa1.classList.remove(
            "concluida"
        );

        status1.textContent =
            "Em andamento";


        resumoEtapa1.textContent =
            "Informe o cliente e o pedido.";
    }


    /* ETAPA 2 */

    if (etapaAtual > 2) {

        etapa2.classList.remove(
            "ativa",
            "bloqueada"
        );

        etapa2.classList.add(
            "concluida"
        );

        status2.textContent =
            "✓ Concluída";


        const quantidade =
            calcularQuantidade();


        resumoEtapa2.textContent =
            `${quantidade} ${
                quantidade === 1
                    ? "item"
                    : "itens"
            }`;

    } else if (etapaAtual === 2) {

        etapa2.classList.remove(
            "bloqueada",
            "concluida"
        );

        etapa2.classList.add(
            "ativa"
        );

        status2.textContent =
            "Em andamento";


        resumoEtapa2.textContent =
            "Adicione ou altere os produtos.";

    } else {

        etapa2.classList.add(
            "bloqueada"
        );

        etapa2.classList.remove(
            "ativa",
            "concluida"
        );

        status2.textContent =
            "Bloqueada";


        resumoEtapa2.textContent =
            "Aguardando cliente e pedido.";
    }


    /* RESUMO FINAL */

    if (etapaAtual > 2) {

        resumoFinal.classList.remove(
            "bloqueado"
        );

    } else {

        resumoFinal.classList.add(
            "bloqueado"
        );
    }
}


/* =====================================================
   VERIFICAR PEDIDO DUPLICADO
===================================================== */

function encontrarPedidoPorNumero(
    numero
) {

    const valor =
        String(numero || "")
            .trim();


    if (!valor) {
        return null;
    }


    const pedidos =
        obterPedidos();


    return (
        pedidos.find(
            pedido => {

                const numeroSalvo =
                    String(
                        pedido.numeroPedido ||
                        pedido.pedido ||
                        ""
                    ).trim();


                return (
                    numeroSalvo === valor
                );
            }
        ) || null
    );
}


/* =====================================================
   VERIFICAR ANTES DE CONTINUAR
===================================================== */

function verificarPedidoAntesDeContinuar() {

    const numero =
        numeroPedido.value.trim();


    if (!numero) {

        mostrarFeedback(
            "Leia o QR Code do pedido."
        );

        numeroPedido.focus();

        return;
    }


    /*
     * Se estamos editando o próprio pedido,
     * não é considerado duplicado.
     */

    const encontrado =
        encontrarPedidoPorNumero(
            numero
        );


    if (
        encontrado &&
        (
            !modoEdicao ||
            String(encontrado.id) !==
            String(idPedidoEditado)
        )
    ) {

        abrirModalPedidoDuplicado(
            encontrado
        );

        return;
    }


    continuarParaProdutos();
}


/* =====================================================
   CONTINUAR PARA PRODUTOS
===================================================== */

function continuarParaProdutos() {

    const nome =
        cliente.value
            .trim()
            .toUpperCase();


    const pedido =
        numeroPedido.value
            .trim();


    if (!nome) {

        mostrarFeedback(
            "Digite o nome do cliente."
        );

        cliente.focus();

        return;
    }


    if (!pedido) {

        mostrarFeedback(
            "Leia o QR Code do pedido."
        );

        numeroPedido.focus();

        return;
    }


    cliente.value =
        nome;


    numeroPedido.value =
        pedido;


    etapaAtual = 2;


    salvar();

    atualizarEtapas();

    atualizarResumo();


    codigoBarras.focus();
}


/* =====================================================
   MODAL PEDIDO DUPLICADO
===================================================== */

function abrirModalPedidoDuplicado(
    pedido
) {

    pedidoDuplicadoEncontrado =
        pedido;


    /*
     * Preenche os campos apenas se
     * eles realmente existirem.
     */

    if (duplicadoCliente) {

        duplicadoCliente.textContent =
            String(
                pedido.cliente ||
                pedido.nomeCliente ||
                "CLIENTE NÃO INFORMADO"
            ).toUpperCase();
    }


    if (duplicadoNumero) {

        duplicadoNumero.textContent =
            String(
                pedido.numeroPedido ||
                pedido.pedido ||
                "-"
            );
    }


    if (!modalPedidoDuplicado) {

        mostrarFeedback(
            "Este número de pedido já foi recebido."
        );

        return;
    }


    /*
     * Remove aria-hidden antes de abrir.
     */

    modalPedidoDuplicado.removeAttribute(
        "aria-hidden"
    );


    modalPedidoDuplicado.classList.add(
        "aberto"
    );
}


/* =====================================================
   FECHAR MODAL DUPLICADO
===================================================== */

function fecharModalPedidoDuplicado() {

    /*
     * Retira o foco dos botões antes de
     * esconder o modal.
     */

    if (
        document.activeElement &&
        modalPedidoDuplicado &&
        modalPedidoDuplicado.contains(
            document.activeElement
        )
    ) {

        document.activeElement.blur();
    }


    if (modalPedidoDuplicado) {

        modalPedidoDuplicado.classList.remove(
            "aberto"
        );

        modalPedidoDuplicado.setAttribute(
            "aria-hidden",
            "true"
        );
    }


    pedidoDuplicadoEncontrado =
        null;
}


/* =====================================================
   ATUALIZAR PEDIDO EXISTENTE
===================================================== */

function atualizarPedidoExistente() {

    if (
        !pedidoDuplicadoEncontrado
    ) {
        return;
    }


    const pedido =
        pedidoDuplicadoEncontrado;


    /*
     * Fecha o modal primeiro.
     */

    fecharModalPedidoDuplicado();


    /*
     * Entra no modo de edição.
     */

    localStorage.setItem(
        CHAVE_EDICAO,
        JSON.stringify(
            pedido
        )
    );


    localStorage.setItem(
        CHAVE_MODO_EDICAO,
        "true"
    );


    /*
     * Remove qualquer recebimento
     * temporário anterior.
     */

    localStorage.removeItem(
        CHAVE_ATIVO
    );


    /*
     * Carrega novamente o catálogo.
     */

    carregarCatalogo();


    /*
     * Carrega o pedido encontrado.
     */

    carregarModoEdicao(
        JSON.stringify(
            pedido
        )
    );


    mostrarFeedback(
        "Pedido carregado para atualização."
    );
}


/* =====================================================
   NÃO ATUALIZAR
===================================================== */

if (btnNaoAtualizar) {

    btnNaoAtualizar.addEventListener(
        "click",
        function () {

            fecharModalPedidoDuplicado();

            numeroPedido.focus();
        }
    );
}


/* =====================================================
   ATUALIZAR PEDIDO
===================================================== */

if (btnAtualizarPedido) {

    btnAtualizarPedido.addEventListener(
        "click",
        atualizarPedidoExistente
    );
}


/* =====================================================
   LEITOR DO PEDIDO
===================================================== */

if (btnLerPedido) {

    btnLerPedido.addEventListener(
        "click",
        function () {

            numeroPedido.focus();

            mostrarFeedback(
                "Aguardando leitura do QR Code..."
            );
        }
    );
}


if (numeroPedido) {

    numeroPedido.addEventListener(
        "keydown",
        function (evento) {

            if (
                evento.key === "Enter"
            ) {

                evento.preventDefault();

                verificarPedidoAntesDeContinuar();
            }
        }
    );
}


/* =====================================================
   BOTÃO ETAPA 1
===================================================== */

if (btnEtapa1) {

    btnEtapa1.addEventListener(
        "click",
        function () {

            verificarPedidoAntesDeContinuar();
        }
    );
}


/* =====================================================
   LEITOR DE CÓDIGO DE BARRAS
===================================================== */

if (btnLerBarras) {

    btnLerBarras.addEventListener(
        "click",
        function () {

            codigoBarras.focus();

            mostrarFeedback(
                "Aguardando código de barras..."
            );
        }
    );
}


if (codigoBarras) {

    codigoBarras.addEventListener(
        "keydown",
        function (evento) {

            if (
                evento.key === "Enter"
            ) {

                evento.preventDefault();

                adicionarProduto(
                    codigoBarras.value
                );
            }
        }
    );
}


/* =====================================================
   CÓDIGO REDUZIDO
===================================================== */

if (codigoReduzido) {

    codigoReduzido.addEventListener(
        "keydown",
        function (evento) {

            if (
                evento.key === "Enter"
            ) {

                evento.preventDefault();

                adicionarProduto(
                    codigoReduzido.value
                );
            }
        }
    );
}


if (btnAdicionarProduto) {

    btnAdicionarProduto.addEventListener(
        "click",
        function () {

            adicionarProduto(
                codigoReduzido.value
            );
        }
    );
}


/* =====================================================
   ADICIONAR PRODUTO
===================================================== */

function adicionarProduto(
    codigo
) {

    codigo =
        String(
            codigo || ""
        ).trim();


    if (!codigo) {

        mostrarFeedback(
            "Informe o código do produto."
        );

        return;
    }


    /*
     * Procura no catálogo.
     */

    const produtoCatalogo =
        buscarProdutoCatalogo(
            codigo
        );


    /*
     * Se não encontrou,
     * não adiciona produto genérico.
     */

    if (!produtoCatalogo) {

        mostrarFeedback(
            "Produto não encontrado no catálogo."
        );

        return;
    }


    /*
     * Código real do catálogo.
     */

    const codigoRealBarras =
        String(
            produtoCatalogo.codigoBarras || ""
        ).trim();


    const codigoRealReduzido =
        String(
            produtoCatalogo.codigoReduzido || ""
        ).trim();


    /*
     * Procura se já existe na lista.
     */

    const existente =
        produtos.find(
            produto => {

                return (
                    (
                        codigoRealBarras &&
                        String(
                            produto.codigoBarras || ""
                        ) === codigoRealBarras
                    ) ||
                    (
                        codigoRealReduzido &&
                        String(
                            produto.codigoReduzido || ""
                        ) === codigoRealReduzido
                    )
                );
            }
        );


    if (existente) {

        existente.quantidade =
            Number(
                existente.quantidade || 1
            ) + 1;


        mostrarFeedback(
            "Quantidade do produto aumentada."
        );

    } else {

        produtos.push({

            codigoBarras:
                codigoRealBarras,

            codigoReduzido:
                codigoRealReduzido,

            nome:
                produtoCatalogo.nome ||
                "Produto",

            quantidade:
                1
        });


        mostrarFeedback(
            "Produto adicionado."
        );
    }


    codigoBarras.value = "";

    codigoReduzido.value = "";


    salvar();

    renderizarProdutos();

    atualizarResumo();


    codigoBarras.focus();
}


/* =====================================================
   RENDERIZAR PRODUTOS
===================================================== */

function renderizarProdutos() {

    if (!listaProdutos) {
        return;
    }


    listaProdutos
        .querySelectorAll(
            ".produto-item"
        )
        .forEach(
            item => item.remove()
        );


    if (
        produtos.length === 0
    ) {

        if (listaVazia) {

            listaVazia.style.display =
                "flex";
        }


        if (contadorProdutos) {

            contadorProdutos.textContent =
                "0 itens";
        }


        return;
    }


    if (listaVazia) {

        listaVazia.style.display =
            "none";
    }


    produtos.forEach(
        (
            produto,
            indice
        ) => {

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "produto-item";


            const info =
                document.createElement(
                    "div"
                );

            info.className =
                "produto-info";


            const nome =
                document.createElement(
                    "strong"
                );

            nome.textContent =
                produto.nome ||
                "Produto";


            /*
             * IMPORTANTE:
             *
             * Mostra somente o código reduzido.
             *
             * O código de barras NÃO aparece
             * abaixo do nome.
             */

            const codigo =
                document.createElement(
                    "span"
                );

            if (
                produto.codigoReduzido
            ) {

                codigo.textContent =
                    `Código reduzido: ${produto.codigoReduzido}`;

                info.appendChild(
                    nome
                );

                info.appendChild(
                    codigo
                );

            } else {

                info.appendChild(
                    nome
                );
            }


            const acoes =
                document.createElement(
                    "div"
                );

            acoes.className =
                "produto-acoes";


            const menos =
                document.createElement(
                    "button"
                );

            menos.type =
                "button";

            menos.className =
                "btn-quantidade";

            menos.textContent =
                "−";


            menos.addEventListener(
                "click",
                function () {

                    alterarQuantidade(
                        indice,
                        -1
                    );
                }
            );


            const quantidade =
                document.createElement(
                    "span"
                );

            quantidade.className =
                "quantidade";

            quantidade.textContent =
                Number(
                    produto.quantidade || 1
                );


            const mais =
                document.createElement(
                    "button"
                );

            mais.type =
                "button";

            mais.className =
                "btn-quantidade";

            mais.textContent =
                "+";


            mais.addEventListener(
                "click",
                function () {

                    alterarQuantidade(
                        indice,
                        1
                    );
                }
            );


            const remover =
                document.createElement(
                    "button"
                );

            remover.type =
                "button";

            remover.className =
                "btn-remover";

            remover.textContent =
                "×";


            remover.addEventListener(
                "click",
                function () {

                    produtos.splice(
                        indice,
                        1
                    );

                    salvar();

                    renderizarProdutos();

                    atualizarResumo();
                }
            );


            acoes.appendChild(
                menos
            );

            acoes.appendChild(
                quantidade
            );

            acoes.appendChild(
                mais
            );

            acoes.appendChild(
                remover
            );


            item.appendChild(
                info
            );

            item.appendChild(
                acoes
            );


            listaProdutos.appendChild(
                item
            );
        }
    );


    const total =
        calcularQuantidade();


    if (contadorProdutos) {

        contadorProdutos.textContent =
            `${total} ${
                total === 1
                    ? "item"
                    : "itens"
            }`;
    }
}


/* =====================================================
   ALTERAR QUANTIDADE
===================================================== */

function alterarQuantidade(
    indice,
    valor
) {

    if (!produtos[indice]) {
        return;
    }


    produtos[indice].quantidade =
        Number(
            produtos[indice].quantidade || 1
        ) + valor;


    if (
        produtos[indice].quantidade <= 0
    ) {

        produtos.splice(
            indice,
            1
        );
    }


    salvar();

    renderizarProdutos();

    atualizarResumo();
}


/* =====================================================
   CALCULAR QUANTIDADE
===================================================== */

function calcularQuantidade() {

    return produtos.reduce(
        (
            total,
            produto
        ) => {

            return total +
                Number(
                    produto.quantidade || 1
                );

        },
        0
    );
}


/* =====================================================
   ATUALIZAR RESUMO
===================================================== */

function atualizarResumo() {

    if (resumoCliente) {

        resumoCliente.textContent =
            cliente.value.trim() ||
            "—";
    }


    if (resumoPedido) {

        resumoPedido.textContent =
            numeroPedido.value.trim() ||
            "—";
    }


    if (resumoQuantidade) {

        resumoQuantidade.textContent =
            calcularQuantidade();
    }
}


/* =====================================================
   CLIENTE MAIÚSCULO
===================================================== */

if (cliente) {

    cliente.addEventListener(
        "input",
        function () {

            const posicao =
                cliente.selectionStart;


            cliente.value =
                cliente.value.toUpperCase();


            cliente.setSelectionRange(
                posicao,
                posicao
            );


            salvar();

            atualizarResumo();


            if (
                etapaAtual > 1
            ) {

                resumoEtapa1.textContent =
                    `${cliente.value} • Pedido ${numeroPedido.value}`;
            }
        }
    );
}


/* =====================================================
   PEDIDO
===================================================== */

if (numeroPedido) {

    numeroPedido.addEventListener(
        "input",
        function () {

            salvar();

            atualizarResumo();


            if (
                etapaAtual > 1
            ) {

                resumoEtapa1.textContent =
                    `${cliente.value} • Pedido ${numeroPedido.value}`;
            }
        }
    );
}


/* =====================================================
   CONCLUIR PRODUTOS
===================================================== */

if (btnEtapa2) {

    btnEtapa2.addEventListener(
        "click",
        function () {

            if (
                produtos.length === 0
            ) {

                mostrarFeedback(
                    "Adicione pelo menos um produto."
                );

                return;
            }


            etapaAtual = 3;


            salvar();

            atualizarEtapas();

            atualizarResumo();


            mostrarFeedback(
                "Produtos conferidos."
            );
        }
    );
}


/* =====================================================
   FINALIZAR
===================================================== */

if (btnFinalizar) {

    btnFinalizar.addEventListener(
        "click",
        function () {

            if (
                etapaAtual < 3
            ) {

                mostrarFeedback(
                    "Conclua todas as etapas primeiro."
                );

                return;
            }


            if (
                produtos.length === 0
            ) {

                mostrarFeedback(
                    "Adicione pelo menos um produto."
                );

                return;
            }


            if (modalCliente) {

                modalCliente.textContent =
                    cliente.value.trim();
            }


            if (modalPedido) {

                modalPedido.textContent =
                    numeroPedido.value.trim();
            }


            if (modalProdutos) {

                modalProdutos.textContent =
                    calcularQuantidade();
            }


            if (modal) {

                modal.classList.add(
                    "aberto"
                );
            }
        }
    );
}


/* =====================================================
   CANCELAR MODAL FINAL
===================================================== */

if (btnCancelar) {

    btnCancelar.addEventListener(
        "click",
        function () {

            if (modal) {

                modal.classList.remove(
                    "aberto"
                );
            }
        }
    );
}


/* =====================================================
   CONFIRMAR FINALIZAÇÃO
===================================================== */

if (btnConfirmar) {

    btnConfirmar.addEventListener(
        "click",
        function () {

            if (modoEdicao) {

                salvarEdicao();

            } else {

                finalizarNovoRecebimento();
            }
        }
    );
}


/* =====================================================
   FINALIZAR NOVO RECEBIMENTO
===================================================== */

function finalizarNovoRecebimento() {

    const pedidos =
        obterPedidos();


    /*
     * Verificação final de segurança
     * contra pedido duplicado.
     */

    const numero =
        numeroPedido.value.trim();


    const duplicado =
        pedidos.find(
            pedido =>
                String(
                    pedido.numeroPedido ||
                    pedido.pedido ||
                    ""
                ).trim() === numero
        );


    if (duplicado) {

        if (
            !modoEdicao
        ) {

            if (modal) {

                modal.classList.remove(
                    "aberto"
                );
            }


            abrirModalPedidoDuplicado(
                duplicado
            );

            return;
        }
    }


    const agora =
        new Date();


    const pedido = {

        id:
            recebimento &&
            recebimento.id
                ? recebimento.id
                : Date.now(),

        cliente:
            cliente.value
                .trim()
                .toUpperCase(),

        numeroPedido:
            numero,

        produtos:
            produtos.map(
                produto => ({
                    ...produto
                })
            ),

        /*
         * Data e hora do recebimento.
         */

        recebidoEm:
            agora.toISOString()
    };


    pedidos.push(
        pedido
    );


    salvarPedidos(
        pedidos
    );


    /*
     * MUITO IMPORTANTE:
     *
     * Depois de salvar, remove o
     * recebimento em andamento.
     *
     * Isso impede que o próximo
     * novo pedido carregue os dados
     * deste pedido.
     */

    localStorage.removeItem(
        CHAVE_ATIVO
    );


    /*
     * Limpa também os campos
     * da memória.
     */

    cliente.value = "";

    numeroPedido.value = "";

    produtos = [];

    recebimento = null;


    if (modal) {

        modal.classList.remove(
            "aberto"
        );
    }


    window.location.href =
        PAGINA_RECEBIMENTOS;
}


/* =====================================================
   SALVAR EDIÇÃO
===================================================== */

function salvarEdicao() {

    const pedidos =
        obterPedidos();


    const indice =
        pedidos.findIndex(
            pedido =>
                String(
                    pedido.id
                ) ===
                String(
                    idPedidoEditado
                )
        );


    if (
        indice === -1
    ) {

        mostrarFeedback(
            "Pedido não encontrado."
        );

        return;
    }


    const pedidoOriginal =
        pedidos[indice];


    pedidos[indice] = {

        ...pedidoOriginal,

        cliente:
            cliente.value
                .trim()
                .toUpperCase(),

        numeroPedido:
            numeroPedido.value
                .trim(),

        produtos:
            produtos.map(
                produto => ({
                    ...produto
                })
            ),

        /*
         * Mantém a data original.
         */

        recebidoEm:
            pedidoOriginal.recebidoEm ||
            pedidoOriginal.dataHora ||
            new Date().toISOString()
    };


    salvarPedidos(
        pedidos
    );


    /*
     * Limpa o modo de edição.

     */

    limparModoEdicao();


    /*
     * Limpa qualquer recebimento temporário.

     */

    localStorage.removeItem(
        CHAVE_ATIVO
    );


    /*
     * Limpa campos antes de sair.

     */

    cliente.value = "";

    numeroPedido.value = "";

    produtos = [];


    if (modal) {

        modal.classList.remove(
            "aberto"
        );
    }


    window.location.href =
        PAGINA_RECEBIMENTOS;
}


/* =====================================================
   LIMPAR MODO EDIÇÃO
===================================================== */

function limparModoEdicao() {

    localStorage.removeItem(
        CHAVE_EDICAO
    );

    localStorage.removeItem(
        CHAVE_MODO_EDICAO
    );
}


/* =====================================================
   VOLTAR
===================================================== */

if (btnVoltar) {

    btnVoltar.addEventListener(
        "click",
        function () {

            if (modoEdicao) {

                limparModoEdicao();

                window.location.href =
                    PAGINA_RECEBIMENTOS;

                return;
            }


            /*
             * Se ainda é um novo pedido,
             * salvamos apenas o que está
             * realmente em andamento.
             */

            salvar();


            window.location.href =
                PAGINA_RECEBIMENTOS;
        }
    );
}


/* =====================================================
   FECHAR MODAL FINAL CLICANDO FORA
===================================================== */

if (modal) {

    modal.addEventListener(
        "click",
        function (evento) {

            if (
                evento.target === modal
            ) {

                modal.classList.remove(
                    "aberto"
                );
            }
        }
    );
}


/* =====================================================
   FECHAR MODAL DUPLICADO CLICANDO FORA
===================================================== */

if (modalPedidoDuplicado) {

    modalPedidoDuplicado.addEventListener(
        "click",
        function (evento) {

            if (
                evento.target ===
                modalPedidoDuplicado
            ) {

                fecharModalPedidoDuplicado();
            }
        }
    );
}


/* =====================================================
   ESC
===================================================== */

document.addEventListener(
    "keydown",
    function (evento) {

        if (
            evento.key !== "Escape"
        ) {
            return;
        }


        if (
            modal &&
            modal.classList.contains(
                "aberto"
            )
        ) {

            modal.classList.remove(
                "aberto"
            );

            return;
        }


        if (
            modalPedidoDuplicado &&
            modalPedidoDuplicado.classList.contains(
                "aberto"
            )
        ) {

            fecharModalPedidoDuplicado();
        }
    }
);


/* =====================================================
   FEEDBACK
===================================================== */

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
        feedbackTimeout
    );


    feedbackTimeout =
        setTimeout(
            function () {

                feedback.classList.remove(
                    "visivel"
                );

            },
            2800
        );
}


/* =====================================================
   INICIALIZAÇÃO
===================================================== */

carregar();

