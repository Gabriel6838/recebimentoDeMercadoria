"use strict";

/* =====================================================
   LEITORES DEDICADOS
   QR CODE + CÓDIGO DE BARRAS
===================================================== */

let leitorAtivo = null;
let tipoLeitorAtivo = null;


/* =====================================================
   ELEMENTOS
===================================================== */

const btnLerPedido =
    document.getElementById("btnLerPedido");

const btnLerBarras =
    document.getElementById("btnLerBarras");

const campoNumeroPedido =
    document.getElementById("numeroPedido");

const campoCodigoBarras =
    document.getElementById("codigoBarras");


/* =====================================================
   CRIAR MODAL DO LEITOR
===================================================== */

function criarModalLeitor() {

    if (
        document.getElementById(
            "modalLeitorCamera"
        )
    ) {
        return;
    }


    const modal =
        document.createElement("div");

    modal.id =
        "modalLeitorCamera";

    modal.className =
        "modal-overlay";


    modal.innerHTML = `

        <div class="modal modal-leitor">

            <div class="modal-icone">
                ▣
            </div>

            <h2 id="tituloLeitor">
                Ler código
            </h2>

            <p id="descricaoLeitor">
                Aponte a câmera para o código.
            </p>

            <div class="area-camera">

                <div id="cameraLeitor"></div>

                <div class="mira-camera">
                    <span></span>
                </div>

            </div>

            <div
                class="feedback-leitor"
                id="feedbackLeitor"
            >
                Aguardando leitura...
            </div>

            <div class="modal-acoes">

                <button
                    type="button"
                    class="btn-cancelar"
                    id="btnFecharLeitor"
                >
                    Cancelar
                </button>

            </div>

        </div>

    `;


    document.body.appendChild(modal);


    document
        .getElementById(
            "btnFecharLeitor"
        )
        .addEventListener(
            "click",
            fecharLeitor
        );


    modal.addEventListener(
        "click",
        evento => {

            if (
                evento.target === modal
            ) {

                fecharLeitor();

            }

        }
    );
}


/* =====================================================
   ABRIR QR CODE
===================================================== */

function abrirLeitorQR() {

    criarModalLeitor();

    tipoLeitorAtivo = "qr";


    const modal =
        document.getElementById(
            "modalLeitorCamera"
        );

    const titulo =
        document.getElementById(
            "tituloLeitor"
        );

    const descricao =
        document.getElementById(
            "descricaoLeitor"
        );

    const feedback =
        document.getElementById(
            "feedbackLeitor"
        );


    titulo.textContent =
        "Ler QR Code do pedido";

    descricao.textContent =
        "Aponte a câmera para o QR Code do pedido.";

    feedback.textContent =
        "Aguardando leitura do QR Code...";


    modal.classList.add("aberto");

    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    iniciarLeitorQR();

}


/* =====================================================
   ABRIR CÓDIGO DE BARRAS
===================================================== */

function abrirLeitorBarras() {

    criarModalLeitor();

    tipoLeitorAtivo = "barras";


    const modal =
        document.getElementById(
            "modalLeitorCamera"
        );

    const titulo =
        document.getElementById(
            "tituloLeitor"
        );

    const descricao =
        document.getElementById(
            "descricaoLeitor"
        );

    const feedback =
        document.getElementById(
            "feedbackLeitor"
        );


    titulo.textContent =
        "Ler código de barras";

    descricao.textContent =
        "Aponte a câmera para o código de barras do produto.";

    feedback.textContent =
        "Aguardando leitura do código de barras...";


    modal.classList.add("aberto");

    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    iniciarLeitorBarras();

}


/* =====================================================
   INICIAR LEITOR QR
===================================================== */

function iniciarLeitorQR() {

    if (
        typeof Html5Qrcode ===
        "undefined"
    ) {

        mostrarErroLeitor(
            "Biblioteca de leitura de QR Code não carregada."
        );

        return;
    }


    pararLeitor();


    leitorAtivo =
        new Html5Qrcode(
            "cameraLeitor"
        );


    const configuracao = {

        fps: 15,

        qrbox: function (
            largura,
            altura
        ) {

            const tamanho =
                Math.min(
                    largura,
                    altura
                ) * 0.70;

            return {
                width: tamanho,
                height: tamanho
            };

        },

        aspectRatio: 1.0

    };


    leitorAtivo
        .start(

            {
                facingMode: "environment"
            },

            configuracao,

            codigo => {

                processarResultadoQR(
                    codigo
                );

            },

            erro => {

                /*
                 * Erros de tentativa de leitura
                 * são ignorados.
                 */

            }

        )
        .catch(
            erro => {

                console.error(
                    "Erro ao iniciar câmera:",
                    erro
                );

                mostrarErroLeitor(
                    "Não foi possível acessar a câmera."
                );

            }
        );
}


/* =====================================================
   INICIAR LEITOR DE BARRAS
===================================================== */

function iniciarLeitorBarras() {

    if (
        typeof Html5Qrcode ===
        "undefined"
    ) {

        mostrarErroLeitor(
            "Biblioteca de leitura não carregada."
        );

        return;
    }


    pararLeitor();


    leitorAtivo =
        new Html5Qrcode(
            "cameraLeitor"
        );


    const configuracao = {

        fps: 15,

        qrbox: function (
            largura,
            altura
        ) {

            return {

                width:
                    Math.floor(
                        largura * 0.85
                    ),

                height:
                    Math.floor(
                        Math.min(
                            altura * 0.35,
                            180
                        )
                    )

            };

        },

        aspectRatio: 1.7777778,

        formatsToSupport: [

            Html5QrcodeSupportedFormats.EAN_13,

            Html5QrcodeSupportedFormats.EAN_8,

            Html5QrcodeSupportedFormats.UPC_A,

            Html5QrcodeSupportedFormats.UPC_E,

            Html5QrcodeSupportedFormats.CODE_128,

            Html5QrcodeSupportedFormats.CODE_39,

            Html5QrcodeSupportedFormats.ITF,

            Html5QrcodeSupportedFormats.CODABAR

        ]

    };


    leitorAtivo
        .start(

            {
                facingMode: "environment"
            },

            configuracao,

            codigo => {

                processarResultadoBarras(
                    codigo
                );

            },

            erro => {

                /*
                 * Ignora tentativas
                 * sem leitura.
                 */

            }

        )
        .catch(
            erro => {

                console.error(
                    "Erro ao iniciar câmera:",
                    erro
                );

                mostrarErroLeitor(
                    "Não foi possível acessar a câmera."
                );

            }
        );
}


/* =====================================================
   PROCESSAR QR CODE
===================================================== */

function processarResultadoQR(
    codigo
) {

    codigo =
        String(
            codigo || ""
        ).trim();


    if (!codigo) {
        return;
    }


    console.log(
        "QR Code lido:",
        codigo
    );


    if (
        campoNumeroPedido
    ) {

        campoNumeroPedido.value =
            codigo;


        campoNumeroPedido.dispatchEvent(
            new Event(
                "input",
                {
                    bubbles: true
                }
            )
        );

    }


    mostrarSucessoLeitor(
        "QR Code lido com sucesso!"
    );


    setTimeout(
        fecharLeitor,
        500
    );
}


/* =====================================================
   PROCESSAR CÓDIGO DE BARRAS
===================================================== */

function processarResultadoBarras(
    codigo
) {

    codigo =
        String(
            codigo || ""
        ).trim();


    if (!codigo) {
        return;
    }


    console.log(
        "Código de barras lido:",
        codigo
    );


    if (
        campoCodigoBarras
    ) {

        campoCodigoBarras.value =
            codigo;


        campoCodigoBarras.dispatchEvent(
            new Event(
                "input",
                {
                    bubbles: true
                }
            )
        );

    }


    mostrarSucessoLeitor(
        "Código de barras lido!"
    );


    setTimeout(
        fecharLeitor,
        500
    );
}


/* =====================================================
   FECHAR LEITOR
===================================================== */

async function fecharLeitor() {

    await pararLeitor();


    const modal =
        document.getElementById(
            "modalLeitorCamera"
        );


    if (!modal) {
        return;
    }


    modal.classList.remove(
        "aberto"
    );


    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    tipoLeitorAtivo =
        null;


    /*
     * Retira o foco do botão
     * antes de esconder o modal.
     */

    if (
        document.activeElement
    ) {

        document.activeElement.blur();

    }

}


/* =====================================================
   PARAR CÂMERA
===================================================== */

async function pararLeitor() {

    if (!leitorAtivo) {
        return;
    }


    try {

        const estado =
            leitorAtivo.getState?.();


        if (
            estado ===
            Html5QrcodeScannerState.SCANNING
        ) {

            await leitorAtivo.stop();

        }

    } catch (erro) {

        console.warn(
            "Erro ao parar leitor:",
            erro
        );

    }


    try {

        leitorAtivo.clear();

    } catch (erro) {

        console.warn(
            "Erro ao limpar leitor:",
            erro
        );

    }


    leitorAtivo =
        null;
}


/* =====================================================
   FEEDBACK
===================================================== */

function mostrarErroLeitor(
    mensagem
) {

    const feedback =
        document.getElementById(
            "feedbackLeitor"
        );


    if (!feedback) {
        return;
    }


    feedback.textContent =
        mensagem;


    feedback.classList.add(
        "erro"
    );

}


function mostrarSucessoLeitor(
    mensagem
) {

    const feedback =
        document.getElementById(
            "feedbackLeitor"
        );


    if (!feedback) {
        return;
    }


    feedback.textContent =
        mensagem;


    feedback.classList.remove(
        "erro"
    );

}


/* =====================================================
   BOTÕES
===================================================== */

if (
    btnLerPedido
) {

    btnLerPedido.addEventListener(
        "click",
        function () {

            abrirLeitorQR();

        }
    );

}


if (
    btnLerBarras
) {

    btnLerBarras.addEventListener(
        "click",
        function () {

            abrirLeitorBarras();

        }
    );

}


/* =====================================================
   ESC FECHA O LEITOR
===================================================== */

document.addEventListener(
    "keydown",
    function (evento) {

        if (
            evento.key === "Escape" &&
            tipoLeitorAtivo
        ) {

            fecharLeitor();

        }

    }
);