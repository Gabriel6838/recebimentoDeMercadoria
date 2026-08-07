
"use strict";

/* =====================================================
CONFIGURAÇÃO
===================================================== */

const CHAVE_RECEBIMENTO_ATIVO =
    "recebimentoEmAndamento";

const CHAVE_PEDIDOS =
    "pedidosRecebimento";

const CHAVE_PEDIDO_EDICAO =
    "pedidoEmEdicao";

const CHAVE_MODO_EDICAO =
    "modoEdicaoRecebimento";

const PAGINA_RECEBIMENTOS =
    "recebimento.html";


/* =====================================================
ELEMENTOS
===================================================== */

const btnNovoRecebimento =
    document.getElementById(
        "btnNovoRecebimento"
    );

const btnContinuarRecebimento =
    document.getElementById(
        "btnContinuarRecebimento"
    );

const iconeContinuar =
    document.getElementById(
        "iconeContinuar"
    );

const descricaoContinuar =
    document.getElementById(
        "descricaoContinuar"
    );

const modalConfirmacao =
    document.getElementById(
        "modalConfirmacao"
    );

const btnCancelarModal =
    document.getElementById(
        "btnCancelarModal"
    );

const btnConfirmarModal =
    document.getElementById(
        "btnConfirmarModal"
    );


/* =====================================================
VERIFICAR RECEBIMENTO EM ANDAMENTO
===================================================== */

function existeRecebimentoAtivo() {

    const dados =
        localStorage.getItem(
            CHAVE_RECEBIMENTO_ATIVO
        );


    if (
        dados === null ||
        dados.trim() === ""
    ) {

        return false;
    }


    try {

        const recebimento =
            JSON.parse(
                dados
            );


        if (
            !recebimento ||
            typeof recebimento !== "object" ||
            Array.isArray(recebimento)
        ) {

            return false;
        }


        return (
            Object.keys(
                recebimento
            ).length > 0
        );

    } catch (erro) {

        console.error(
            "Erro ao verificar recebimento ativo:",
            erro
        );

        return false;
    }
}


/* =====================================================
VERIFICAR PEDIDOS SALVOS
===================================================== */

function existemPedidosSalvos() {

    const dados =
        localStorage.getItem(
            CHAVE_PEDIDOS
        );


    if (
        dados === null ||
        dados.trim() === ""
    ) {

        return false;
    }


    try {

        const pedidos =
            JSON.parse(
                dados
            );


        /*
         * Normalmente pedidosRecebimento
         * é um array.
         */

        if (
            Array.isArray(pedidos)
        ) {

            return (
                pedidos.length > 0
            );
        }


        /*
         * Compatibilidade caso seja
         * salvo como objeto.
         */

        if (
            pedidos &&
            typeof pedidos === "object"
        ) {

            return (
                Object.keys(
                    pedidos
                ).length > 0
            );
        }


        return false;

    } catch (erro) {

        /*
         * Existe algo salvo na chave,
         * então consideramos que existem
         * dados locais.
         */

        console.error(
            "Erro ao verificar pedidos salvos:",
            erro
        );

        return true;
    }
}


/* =====================================================
VERIFICAR PEDIDO EM EDIÇÃO
===================================================== */

function existePedidoEmEdicao() {

    const dados =
        localStorage.getItem(
            CHAVE_PEDIDO_EDICAO
        );


    if (
        dados === null ||
        dados.trim() === ""
    ) {

        return false;
    }


    try {

        const pedido =
            JSON.parse(
                dados
            );


        if (
            !pedido ||
            typeof pedido !== "object"
        ) {

            return false;
        }


        return (
            Object.keys(
                pedido
            ).length > 0
        );

    } catch (erro) {

        console.error(
            "Erro ao verificar pedido em edição:",
            erro
        );

        return true;
    }
}


/* =====================================================
VERIFICAR MODO DE EDIÇÃO
===================================================== */

function existeModoEdicao() {

    const modo =
        localStorage.getItem(
            CHAVE_MODO_EDICAO
        );


    return (
        modo !== null &&
        modo !== ""
    );
}


/* =====================================================
VERIFICAR QUALQUER DADO LOCAL
===================================================== */

function existemDadosLocais() {

    /*
     * 1. Recebimento em andamento
     */

    if (
        existeRecebimentoAtivo()
    ) {

        return true;
    }


    /*
     * 2. Pedidos já recebidos
     */

    if (
        existemPedidosSalvos()
    ) {

        return true;
    }


    /*
     * 3. Pedido em edição
     */

    if (
        existePedidoEmEdicao()
    ) {

        return true;
    }


    /*
     * 4. Modo de edição
     */

    if (
        existeModoEdicao()
    ) {

        return true;
    }


    return false;
}


/* =====================================================
ATUALIZAR BOTÃO CONTINUAR
===================================================== */

function atualizarBotaoContinuar() {

    if (
        !btnContinuarRecebimento
    ) {

        return;
    }


    /*
     * IMPORTANTE:
     *
     * Não verificamos somente
     * recebimentoEmAndamento.
     *
     * Se houver qualquer dado salvo
     * localmente, o botão fica liberado.
     */

    const temDados =
        existemDadosLocais();


    if (temDados) {

        /*
         * LIBERAR BOTÃO
         */

        btnContinuarRecebimento.disabled =
            false;


        btnContinuarRecebimento.classList.remove(
            "bloqueado"
        );


        if (
            iconeContinuar
        ) {

            iconeContinuar.textContent =
                "↻";
        }


        if (
            descricaoContinuar
        ) {

            if (
                existeRecebimentoAtivo()
            ) {

                descricaoContinuar.textContent =
                    "Continuar o recebimento em andamento";

            } else {

                descricaoContinuar.textContent =
                    "Continuar com os dados salvos";
            }
        }

    } else {

        /*
         * BLOQUEAR BOTÃO
         */

        btnContinuarRecebimento.disabled =
            true;


        btnContinuarRecebimento.classList.add(
            "bloqueado"
        );


        if (
            iconeContinuar
        ) {

            iconeContinuar.textContent =
                "🔒";
        }


        if (
            descricaoContinuar
        ) {

            descricaoContinuar.textContent =
                "Nenhum recebimento em andamento";
        }
    }
}


/* =====================================================
IR PARA RECEBIMENTOS
===================================================== */

function irParaRecebimentos() {

    window.location.href =
        PAGINA_RECEBIMENTOS;
}


/* =====================================================
ABRIR MODAL
===================================================== */

function abrirModal() {

    if (
        !modalConfirmacao
    ) {

        return;
    }


    modalConfirmacao.classList.add(
        "aberto"
    );


    modalConfirmacao.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.style.overflow =
        "hidden";


    if (
        btnCancelarModal
    ) {

        btnCancelarModal.focus();
    }
}


/* =====================================================
FECHAR MODAL
===================================================== */

function fecharModal() {

    if (
        !modalConfirmacao
    ) {

        return;
    }


    modalConfirmacao.classList.remove(
        "aberto"
    );


    modalConfirmacao.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.style.overflow =
        "";
}


/* =====================================================
APAGAR DADOS LOCAIS
===================================================== */

function apagarDadosLocais() {

    /*
     * Recebimento em andamento
     */

    localStorage.removeItem(
        CHAVE_RECEBIMENTO_ATIVO
    );


    /*
     * Pedidos recebidos
     */

    localStorage.removeItem(
        CHAVE_PEDIDOS
    );


    /*
     * Pedido em edição
     */

    localStorage.removeItem(
        CHAVE_PEDIDO_EDICAO
    );


    /*
     * Modo de edição
     */

    localStorage.removeItem(
        CHAVE_MODO_EDICAO
    );


    console.log(
        "Dados locais apagados."
    );
}


/* =====================================================
NOVO RECEBIMENTO
===================================================== */

if (
    btnNovoRecebimento
) {

    btnNovoRecebimento.addEventListener(
        "click",
        function () {

            /*
             * Se houver qualquer dado local,
             * não apagamos imediatamente.
             *
             * Abrimos o modal de confirmação.
             */

            if (
                existemDadosLocais()
            ) {

                abrirModal();

                return;
            }


            /*
             * Não existe nenhum dado.
             *
             * Vai diretamente para a página
             * de recebimentos.
             */

            irParaRecebimentos();
        }
    );
}


/* =====================================================
CONTINUAR RECEBIMENTO
===================================================== */

if (
    btnContinuarRecebimento
) {

    btnContinuarRecebimento.addEventListener(
        "click",
        function () {

            /*
             * Segurança.
             *
             * Se não existir absolutamente
             * nenhum dado, mantém bloqueado.
             */

            if (
                !existemDadosLocais()
            ) {

                atualizarBotaoContinuar();

                return;
            }


            /*
             * Existe algum dado local.
             *
             * Pode ser:
             *
             * - recebimento em andamento
             * - pedidos recebidos
             * - edição
             *
             * Então vai para a tela
             * de recebimentos.
             */

            irParaRecebimentos();
        }
    );
}


/* =====================================================
CONFIRMAR NOVO RECEBIMENTO
===================================================== */

if (
    btnConfirmarModal
) {

    btnConfirmarModal.addEventListener(
        "click",
        function () {

            /*
             * Apaga todos os dados locais.
             */

            apagarDadosLocais();


            /*
             * Fecha o modal.
             */

            fecharModal();


            /*
             * Atualiza o botão.
             */

            atualizarBotaoContinuar();


            /*
             * Abre a página de recebimentos.
             */

            irParaRecebimentos();
        }
    );
}


/* =====================================================
CANCELAR NOVO RECEBIMENTO
===================================================== */

if (
    btnCancelarModal
) {

    btnCancelarModal.addEventListener(
        "click",
        function () {

            /*
             * Não apaga nada.
             */

            fecharModal();
        }
    );
}


/* =====================================================
CLICAR FORA DO MODAL
===================================================== */

if (
    modalConfirmacao
) {

    modalConfirmacao.addEventListener(
        "click",
        function (evento) {

            if (
                evento.target ===
                modalConfirmacao
            ) {

                fecharModal();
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
            modalConfirmacao &&
            modalConfirmacao.classList.contains(
                "aberto"
            )
        ) {

            fecharModal();
        }
    }
);


/* =====================================================
ATUALIZAÇÃO AUTOMÁTICA
===================================================== */

/*
 * Se alguma outra página alterar o
 * localStorage em outra aba, atualiza
 * o botão automaticamente.
 */

window.addEventListener(
    "storage",
    function (evento) {

        if (
            evento.key ===
                CHAVE_RECEBIMENTO_ATIVO ||
            evento.key ===
                CHAVE_PEDIDOS ||
            evento.key ===
                CHAVE_PEDIDO_EDICAO ||
            evento.key ===
                CHAVE_MODO_EDICAO
        ) {

            atualizarBotaoContinuar();
        }
    }
);


/* =====================================================
INICIALIZAÇÃO
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "========================================"
        );

        console.log(
            "Index: JavaScript carregado."
        );

        console.log(
            "Recebimento em andamento:",
            existeRecebimentoAtivo()
        );

        console.log(
            "Pedidos salvos:",
            existemPedidosSalvos()
        );

        console.log(
            "Pedido em edição:",
            existePedidoEmEdicao()
        );

        console.log(
            "Modo de edição:",
            existeModoEdicao()
        );

        console.log(
            "Dados locais:",
            existemDadosLocais()
        );

        console.log(
            "========================================"
        );


        atualizarBotaoContinuar();
    }
);

