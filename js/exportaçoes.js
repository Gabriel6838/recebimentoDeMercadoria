"use strict";

/* =========================================================
   EXPORTAÇÕES — RECEBIMENTOS
   Responsável exclusivamente por:
   - PDF
   - Excel
   - JSON
========================================================= */

const CHAVE_PEDIDOS_EXPORTACAO =
    "pedidosRecebimento";


/* =========================================================
   FUNÇÕES AUXILIARES
========================================================= */

function obterPedidosExportacao() {

    try {

        const dados =
            localStorage.getItem(
                CHAVE_PEDIDOS_EXPORTACAO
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
            "Erro ao carregar pedidos para exportação:",
            erro
        );

        return [];
    }
}


function obterProdutosExportacao(pedido) {

    if (
        pedido &&
        Array.isArray(pedido.produtos)
    ) {

        return pedido.produtos;
    }

    return [];
}


function escaparTextoExportacao(valor) {

    if (
        valor === null ||
        valor === undefined
    ) {

        return "";
    }

    return String(valor);
}


/* =========================================================
   DATA
========================================================= */

function obterDataExportacao(pedido) {

    if (
        pedido &&
        pedido.data
    ) {

        return String(
            pedido.data
        );
    }


    const valor =
        pedido &&
        (
            pedido.recebidoEm ||
            pedido.dataHora ||
            pedido.criadoEm
        );


    if (!valor) {
        return "-";
    }


    const data =
        new Date(valor);


    if (
        Number.isNaN(
            data.getTime()
        )
    ) {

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


function obterHoraExportacao(pedido) {

    if (
        pedido &&
        pedido.hora
    ) {

        return String(
            pedido.hora
        );
    }


    const valor =
        pedido &&
        (
            pedido.recebidoEm ||
            pedido.dataHora ||
            pedido.criadoEm
        );


    if (!valor) {
        return "";
    }


    const data =
        new Date(valor);


    if (
        Number.isNaN(
            data.getTime()
        )
    ) {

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


function obterDataOrdenacaoExportacao(
    pedido
) {

    const valor =
        pedido &&
        (
            pedido.recebidoEm ||
            pedido.dataHora ||
            pedido.criadoEm
        );


    if (!valor) {
        return 0;
    }


    const data =
        new Date(valor);


    if (
        Number.isNaN(
            data.getTime()
        )
    ) {

        return 0;
    }


    return data.getTime();
}


function obterDataArquivoExportacao() {

    const agora =
        new Date();


    return (
        agora.getFullYear() +
        "-" +
        String(
            agora.getMonth() + 1
        ).padStart(2, "0") +
        "-" +
        String(
            agora.getDate()
        ).padStart(2, "0")
    );
}


function obterDataHoraAtualExportacao() {

    return new Date()
        .toLocaleString(
            "pt-BR"
        );
}


/* =========================================================
   FEEDBACK
========================================================= */

function mostrarFeedbackExportacao(
    mensagem
) {

    const feedback =
        document.getElementById(
            "feedback"
        );


    if (!feedback) {
        return;
    }


    feedback.textContent =
        mensagem;


    feedback.classList.add(
        "visivel"
    );


    clearTimeout(
        window.__timeoutFeedbackExportacao
    );


    window.__timeoutFeedbackExportacao =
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
   DOWNLOAD
========================================================= */

function baixarBlobExportacao(
    blob,
    nomeArquivo
) {

    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;

    link.download =
        nomeArquivo;


    document.body.appendChild(
        link
    );


    link.click();


    link.remove();


    setTimeout(
        () => {

            URL.revokeObjectURL(
                url
            );

        },
        1000
    );
}


/* =========================================================
   JSON
========================================================= */

function gerarJSON() {

    const pedidos =
        obterPedidosExportacao();


    if (
        pedidos.length === 0
    ) {

        mostrarFeedbackExportacao(
            "Não existem recebimentos para exportar."
        );

        return;
    }


    /*
     * Mantém exatamente os dados
     * existentes no localStorage.
     *
     * Não modifica os objetos.
     */

    const conteudo =
        JSON.stringify(
            {
                pedidos: pedidos
            },
            null,
            4
        );


    const blob =
        new Blob(
            [
                conteudo
            ],
            {
                type:
                    "application/json;charset=utf-8"
            }
        );


    baixarBlobExportacao(
        blob,
        `recebimentos-${obterDataArquivoExportacao()}.json`
    );


    mostrarFeedbackExportacao(
        "JSON gerado com sucesso."
    );
}


/* =========================================================
   EXCEL
========================================================= */

function gerarExcel() {

    const pedidos =
        obterPedidosExportacao();


    if (
        pedidos.length === 0
    ) {

        mostrarFeedbackExportacao(
            "Não existem recebimentos para exportar."
        );

        return;
    }


    /*
     * Verifica SheetJS.
     */

    if (
        typeof XLSX === "undefined"
    ) {

        console.error(
            "SheetJS não encontrado."
        );


        mostrarFeedbackExportacao(
            "A biblioteca do Excel não foi carregada."
        );

        return;
    }


    const linhas =
        [];


    /*
     * Cada produto ocupa uma linha.
     *
     * Isso facilita pesquisar:
     *
     * número do pedido
     * cliente
     * produto
     * código
     */

    pedidos.forEach(
        pedido => {

            const produtos =
                obterProdutosExportacao(
                    pedido
                );


            const cliente =
                String(
                    pedido.cliente ||
                    pedido.nomeCliente ||
                    ""
                ).toUpperCase();


            const numeroPedido =
                pedido.numeroPedido ||
                pedido.pedido ||
                "";


            const data =
                obterDataExportacao(
                    pedido
                );


            const hora =
                obterHoraExportacao(
                    pedido
                );


            /*
             * Pedido sem produtos.
             */

            if (
                produtos.length === 0
            ) {

                linhas.push({

                    "Número do Pedido":
                        numeroPedido,

                    "Cliente":
                        cliente,

                    "Data de Recebimento":
                        data,

                    "Hora":
                        hora,

                    "Código de Barras":
                        "",

                    "Código Reduzido":
                        "",

                    "Produto":
                        "",

                    "Quantidade":
                        0
                });

                return;
            }


            /*
             * Produtos.
             */

            produtos.forEach(
                produto => {

                    linhas.push({

                        "Número do Pedido":
                            numeroPedido,

                        "Cliente":
                            cliente,

                        "Data de Recebimento":
                            data,

                        "Hora":
                            hora,

                        "Código de Barras":
                            produto.codigoBarras ||
                            "",

                        "Código Reduzido":
                            produto.codigoReduzido ||
                            "",

                        "Produto":
                            produto.nome ||
                            "",

                        "Quantidade":
                            Number(
                                produto.quantidade || 1
                            )
                    });
                }
            );
        }
    );


    const planilha =
        XLSX.utils.json_to_sheet(
            linhas
        );


    /*
     * Largura das colunas.
     */

    planilha["!cols"] = [

        {
            wch: 20
        },

        {
            wch: 40
        },

        {
            wch: 20
        },

        {
            wch: 10
        },

        {
            wch: 22
        },

        {
            wch: 20
        },

        {
            wch: 60
        },

        {
            wch: 12
        }

    ];


    /*
     * Congela o cabeçalho.
     */

    planilha["!freeze"] = {
        xSplit: 0,
        ySplit: 1
    };


    const livro =
        XLSX.utils.book_new();


    XLSX.utils.book_append_sheet(
        livro,
        planilha,
        "Recebimentos"
    );


    XLSX.writeFile(
        livro,
        `recebimentos-${obterDataArquivoExportacao()}.xlsx`
    );


    mostrarFeedbackExportacao(
        "Excel gerado com sucesso."
    );
}


/* =========================================================
   PDF — LOGO
========================================================= */

function desenharLogoPDF(
    doc
) {

    const logoX = 15;
    const logoY = 7;
    const tamanho = 20;


    /*
     * Fundo da logo.
     */

    doc.setFillColor(
        255,
        255,
        255
    );


    doc.roundedRect(
        logoX,
        logoY,
        tamanho,
        tamanho,
        4,
        4,
        "F"
    );


    /*
     * Caixa.
     */

    doc.setDrawColor(
        18,
        27,
        45
    );


    doc.setLineWidth(
        1.2
    );


    /*
     * Parte superior.
     */

    doc.line(
        logoX + 5,
        logoY + 9,
        logoX + 10,
        logoY + 6
    );


    doc.line(
        logoX + 10,
        logoY + 6,
        logoX + 15,
        logoY + 9
    );


    /*
     * Corpo.
     */

    doc.line(
        logoX + 5,
        logoY + 9,
        logoX + 5,
        logoY + 15
    );


    doc.line(
        logoX + 15,
        logoY + 9,
        logoX + 15,
        logoY + 15
    );


    doc.line(
        logoX + 5,
        logoY + 15,
        logoX + 10,
        logoY + 18
    );


    doc.line(
        logoX + 15,
        logoY + 15,
        logoX + 10,
        logoY + 18
    );


    /*
     * Linha central.
     */

    doc.line(
        logoX + 10,
        logoY + 12,
        logoX + 10,
        logoY + 18
    );


    /*
     * Check de conferência.
     */

    doc.setDrawColor(
        35,
        150,
        90
    );


    doc.setLineWidth(
        1.5
    );


    doc.line(
        logoX + 7.5,
        logoY + 13,
        logoX + 9.5,
        logoY + 15
    );


    doc.line(
        logoX + 9.5,
        logoY + 15,
        logoX + 13.5,
        logoY + 10.5
    );
}


/* =========================================================
   PDF — CABEÇALHO
========================================================= */

function desenharCabecalhoPDF(
    doc
) {

    const largura =
        doc.internal.pageSize.getWidth();


    /*
     * Fundo.
     */

    doc.setFillColor(
        18,
        27,
        45
    );


    doc.rect(
        0,
        0,
        largura,
        34,
        "F"
    );


    /*
     * Linha verde inferior.
     */

    doc.setFillColor(
        35,
        150,
        90
    );


    doc.rect(
        0,
        32,
        largura,
        2,
        "F"
    );


    /*
     * Logo.
     */

    desenharLogoPDF(
        doc
    );


    /*
     * Nome.
     */

    doc.setTextColor(
        255,
        255,
        255
    );


    doc.setFont(
        "helvetica",
        "bold"
    );


    doc.setFontSize(
        18
    );


    doc.text(
        "RECEBIMENTOS",
        40,
        15
    );


    /*
     * Subtítulo.
     */

    doc.setFont(
        "helvetica",
        "normal"
    );


    doc.setFontSize(
        9
    );


    doc.setTextColor(
        220,
        225,
        235
    );


    doc.text(
        "Controle de pedidos recebidos",
        40,
        22
    );
}


/* =========================================================
   PDF — RESUMO
========================================================= */

function calcularTotalProdutosPDF(
    pedidos
) {

    let total = 0;


    pedidos.forEach(
        pedido => {

            obterProdutosExportacao(
                pedido
            ).forEach(
                produto => {

                    total +=
                        Number(
                            produto.quantidade || 1
                        );
                }
            );
        }
    );


    return total;
}


function desenharResumoPDF(
    doc,
    pedidos,
    y
) {

    const largura =
        doc.internal.pageSize.getWidth();


    const totalProdutos =
        calcularTotalProdutosPDF(
            pedidos
        );


    doc.setTextColor(
        35,
        35,
        35
    );


    doc.setFont(
        "helvetica",
        "bold"
    );


    doc.setFontSize(
        11
    );


    doc.text(
        "Resumo geral",
        15,
        y
    );


    y += 7;


    /*
     * Caixa do resumo.
     */

    doc.setDrawColor(
        220,
        220,
        220
    );


    doc.setFillColor(
        248,
        249,
        251
    );


    doc.roundedRect(
        15,
        y,
        largura - 30,
        16,
        3,
        3,
        "FD"
    );


    doc.setFont(
        "helvetica",
        "bold"
    );


    doc.setFontSize(
        9
    );


    doc.setTextColor(
        18,
        27,
        45
    );


    doc.text(
        `Pedidos: ${pedidos.length}`,
        22,
        y + 10
    );


    doc.text(
        `Itens: ${totalProdutos}`,
        80,
        y + 10
    );


    doc.setFont(
        "helvetica",
        "normal"
    );


    doc.setTextColor(
        100,
        100,
        100
    );


    doc.text(
        `Gerado em: ${obterDataHoraAtualExportacao()}`,
        125,
        y + 10
    );


    return y + 25;
}


/* =========================================================
   PDF — ALTURA DO PEDIDO
========================================================= */

function calcularAlturaPedidoPDF(
    pedido,
    largura
) {

    const produtos =
        obterProdutosExportacao(
            pedido
        );


    let altura = 43;


    if (
        produtos.length === 0
    ) {

        return altura + 10;
    }


    produtos.forEach(
        produto => {

            const nome =
                String(
                    produto.nome ||
                    "Produto sem nome"
                );


            const codigo =
                produto.codigoReduzido ||
                "";


            const texto =
                codigo
                    ? `${nome} — Código: ${codigo}`
                    : nome;


            const linhas =
                Math.ceil(
                    texto.length / 70
                );


            altura +=
                Math.max(
                    5,
                    linhas * 4.5
                );
        }
    );


    return altura + 12;
}


/* =========================================================
   PDF — PEDIDO
========================================================= */

function desenharPedidoPDF(
    doc,
    pedido,
    y
) {

    const largura =
        doc.internal.pageSize.getWidth();


    const produtos =
        obterProdutosExportacao(
            pedido
        );


    const cliente =
        String(
            pedido.cliente ||
            pedido.nomeCliente ||
            "CLIENTE NÃO INFORMADO"
        ).toUpperCase();


    const numero =
        pedido.numeroPedido ||
        pedido.pedido ||
        "-";


    const data =
        obterDataExportacao(
            pedido
        );


    const hora =
        obterHoraExportacao(
            pedido
        );


    /*
     * Linha divisória.
     */

    doc.setDrawColor(
        190,
        190,
        190
    );


    doc.setLineWidth(
        0.5
    );


    doc.line(
        15,
        y,
        largura - 15,
        y
    );


    y += 8;


    /*
     * Pedido.
     */

    doc.setTextColor(
        18,
        27,
        45
    );


    doc.setFont(
        "helvetica",
        "bold"
    );


    doc.setFontSize(
        13
    );


    doc.text(
        `PEDIDO #${numero}`,
        15,
        y
    );


    y += 6;


    /*
     * Cliente.
     */

    doc.setTextColor(
        55,
        55,
        55
    );


    doc.setFontSize(
        10
    );


    doc.text(
        `Cliente: ${cliente}`,
        15,
        y
    );


    y += 5;


    /*
     * Data.
     */

    doc.setFont(
        "helvetica",
        "normal"
    );


    doc.setFontSize(
        9
    );


    doc.setTextColor(
        90,
        90,
        90
    );


    doc.text(
        `Recebimento: ${data}${
            hora
                ? " às " + hora
                : ""
        }`,
        15,
        y
    );


    y += 8;


    /*
     * Título dos produtos.
     */

    doc.setFont(
        "helvetica",
        "bold"
    );


    doc.setFontSize(
        10
    );


    doc.setTextColor(
        18,
        27,
        45
    );


    doc.text(
        "Produtos",
        15,
        y
    );


    y += 6;


    /*
     * Lista.
     */

    if (
        produtos.length === 0
    ) {

        doc.setFont(
            "helvetica",
            "normal"
        );


        doc.setFontSize(
            9
        );


        doc.setTextColor(
            100,
            100,
            100
        );


        doc.text(
            "Nenhum produto registrado.",
            20,
            y
        );


        y += 8;

    } else {

        produtos.forEach(
            produto => {

                const nome =
                    String(
                        produto.nome ||
                        "Produto sem nome"
                    );


                const codigo =
                    produto.codigoReduzido ||
                    "";


                const quantidade =
                    Number(
                        produto.quantidade || 1
                    );


                const texto =
                    codigo
                        ? `${nome} — Código: ${codigo}`
                        : nome;


                const linhas =
                    doc.splitTextToSize(
                        texto,
                        largura - 48
                    );


                /*
                 * Quantidade.
                 */

                doc.setFont(
                    "helvetica",
                    "bold"
                );


                doc.setFontSize(
                    9
                );


                doc.setTextColor(
                    18,
                    27,
                    45
                );


                doc.text(
                    `${quantidade}x`,
                    20,
                    y
                );


                /*
                 * Nome.
                 */

                doc.setFont(
                    "helvetica",
                    "normal"
                );


                doc.setTextColor(
                    55,
                    55,
                    55
                );


                doc.text(
                    linhas,
                    32,
                    y
                );


                y +=
                    Math.max(
                        5,
                        linhas.length * 4.5
                    );
            }
        );


        y += 4;
    }


    /*
     * Total.
     */

    const totalPedido =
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


    doc.setFont(
        "helvetica",
        "bold"
    );


    doc.setFontSize(
        9
    );


    doc.setTextColor(
        18,
        27,
        45
    );


    doc.text(
        `Total de itens: ${totalPedido}`,
        largura - 65,
        y
    );


    return y + 10;
}


/* =========================================================
   PDF
========================================================= */

async function gerarPDF() {

    const pedidos =
        obterPedidosExportacao();


    if (
        pedidos.length === 0
    ) {

        mostrarFeedbackExportacao(
            "Não existem recebimentos para exportar."
        );

        return;
    }


    /*
     * Verificação robusta do jsPDF.
     */

    if (
        !window.jspdf ||
        typeof window.jspdf.jsPDF !== "function"
    ) {

        console.error(
            "jsPDF não encontrado."
        );


        mostrarFeedbackExportacao(
            "A biblioteca do PDF não foi carregada."
        );

        return;
    }


    mostrarFeedbackExportacao(
        "Gerando PDF..."
    );


    const {
        jsPDF
    } = window.jspdf;


    const doc =
        new jsPDF(
            {
                orientation:
                    "portrait",

                unit:
                    "mm",

                format:
                    "a4"
            }
        );


    const largura =
        doc.internal.pageSize.getWidth();


    const altura =
        doc.internal.pageSize.getHeight();


    /*
     * Cabeçalho.
     */

    desenharCabecalhoPDF(
        doc
    );


    let y = 46;


    /*
     * Resumo.
     */

    y =
        desenharResumoPDF(
            doc,
            pedidos,
            y
        );


    /*
     * Mais recentes primeiro.
     */

    const pedidosOrdenados =
        [...pedidos].sort(
            (
                a,
                b
            ) => {

                return (
                    obterDataOrdenacaoExportacao(b) -
                    obterDataOrdenacaoExportacao(a)
                );
            }
        );


    /*
     * Pedidos.
     */

    pedidosOrdenados.forEach(
        (
            pedido,
            indice
        ) => {

            const alturaPedido =
                calcularAlturaPedidoPDF(
                    pedido,
                    largura
                );


            /*
             * Nova página se necessário.
             */

            if (
                y + alturaPedido >
                altura - 20
            ) {

                doc.addPage();


                y = 20;
            }


            y =
                desenharPedidoPDF(
                    doc,
                    pedido,
                    y
                );


            /*
             * Espaçamento.
             */

            if (
                indice <
                pedidosOrdenados.length - 1
            ) {

                y += 3;
            }
        }
    );


    /*
     * Rodapé de todas as páginas.
     */

    const totalPaginas =
        doc.internal.getNumberOfPages();


    for (
        let pagina = 1;
        pagina <= totalPaginas;
        pagina++
    ) {

        doc.setPage(
            pagina
        );


        doc.setDrawColor(
            215,
            215,
            215
        );


        doc.setLineWidth(
            0.3
        );


        doc.line(
            15,
            altura - 12,
            largura - 15,
            altura - 12
        );


        doc.setFont(
            "helvetica",
            "normal"
        );


        doc.setFontSize(
            8
        );


        doc.setTextColor(
            120,
            120,
            120
        );


        doc.text(
            "Sistema de Recebimentos",
            15,
            altura - 7
        );


        doc.text(
            `Página ${pagina} de ${totalPaginas}`,
            largura - 43,
            altura - 7
        );
    }


    /*
     * Salvar.
     */

    doc.save(
        `recebimentos-${obterDataArquivoExportacao()}.pdf`
    );


    mostrarFeedbackExportacao(
        "PDF gerado com sucesso."
    );
}


/* =========================================================
   EVENTOS
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        /*
         * PDF
         */

        const btnPDF =
            document.getElementById(
                "btnPDF"
            );

        if (btnPDF) {

            btnPDF.addEventListener(
                "click",
                gerarPDF
            );
        }


        /*
         * Excel
         */

        const btnExcel =
            document.getElementById(
                "btnExcel"
            );

        if (btnExcel) {

            btnExcel.addEventListener(
                "click",
                gerarExcel
            );
        }


        /*
         * JSON
         */

        const btnJSON =
            document.getElementById(
                "btnJSON"
            );

        if (btnJSON) {

            btnJSON.addEventListener(
                "click",
                gerarJSON
            );
        }


        /*
         * Diagnóstico.
         */

        console.log(
            "Exportações: JavaScript carregado."
        );

        console.log(
            "Pedidos disponíveis:",
            obterPedidosExportacao().length
        );

        console.log(
            "jsPDF:",
            window.jspdf &&
            typeof window.jspdf.jsPDF === "function"
                ? "carregado"
                : "NÃO carregado"
        );

        console.log(
            "XLSX:",
            typeof XLSX !== "undefined"
                ? "carregado"
                : "NÃO carregado"
        );
    }
);