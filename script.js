const perguntasPorCategoria = {
    Hardware: [
        {
            texto: "Qual componente executa instruções e realiza cálculos?",
            opcoes: ["Monitor", "Teclado", "Processador (CPU)", "Impressora"],
            correta: 2,
            justificativa: "A CPU interpreta instruções e realiza cálculos."
        },
        {
            texto: "Qual tecnologia de memória é volátil?",
            opcoes: ["RAM", "SSD", "DVD", "Pendrive"],
            correta: 0,
            justificativa: "A RAM perde o conteúdo quando o computador é desligado."
        },
        {
            texto: "Qual interface liga um SSD moderno diretamente à motherboard?",
            opcoes: ["NVMe/M.2", "PS/2", "VGA", "RJ-11"],
            correta: 0,
            justificativa: "Os SSDs NVMe usam geralmente o formato M.2 e o protocolo NVMe."
        },
        {
            texto: "Qual unidade mede a frequência de um processador?",
            opcoes: ["GHz", "GB", "dpi", "RPM"],
            correta: 0,
            justificativa: "A frequência do processador é normalmente indicada em gigahertz (GHz)."
        },
        {
            texto: "Que componente fornece energia aos outros componentes?",
            opcoes: ["Fonte de alimentação", "RAM", "Cooler", "Gabinete"],
            correta: 0,
            justificativa: "A fonte de alimentação converte a energia elétrica e alimenta os componentes."
        },
        {
            texto: "Qual tipo de RAM é usado em computadores atuais?",
            opcoes: ["DDR4 ou DDR5", "DDR1 ou SDR", "ROM", "Cache L1"],
            correta: 0,
            justificativa: "DDR4 e DDR5 são padrões atuais de memória RAM para computadores."
        },
        {
            texto: "Qual componente armazena a BIOS/UEFI?",
            opcoes: ["Chip de memória flash", "RAM", "Cache da CPU", "Disco ótico"],
            correta: 0,
            justificativa: "A BIOS ou UEFI fica guardada numa memória flash da motherboard."
        },
        {
            texto: "Qual é a função da pasta térmica?",
            opcoes: ["Melhorar a transferência de calor.", "Aumentar a RAM.", "Criar mais núcleos.", "Bloquear vírus."],
            correta: 0,
            justificativa: "A pasta térmica preenche pequenas falhas e melhora a condução de calor."
        },
        {
            texto: "Que conector liga a alimentação principal da motherboard?",
            opcoes: ["ATX 24 pinos", "HDMI", "USB-C", "RJ-45"],
            correta: 0,
            justificativa: "O conector ATX de 24 pinos fornece a alimentação principal à motherboard."
        },
        {
            texto: "Qual cache da CPU costuma ser a mais rápida e pequena?",
            opcoes: ["L1", "L2", "L3", "Cache do disco"],
            correta: 0,
            justificativa: "A cache L1 fica mais próxima dos núcleos e é a mais rápida."
        }
    ],
    Software: [
        {
            texto: "Qual programa gere recursos e executa aplicações?",
            opcoes: ["Sistema operativo", "Navegador", "Editor de imagens", "Antivírus"],
            correta: 0,
            justificativa: "O sistema operativo gere recursos e permite executar aplicações."
        },
        {
            texto: "Qual linguagem descreve a estrutura de páginas web?",
            opcoes: ["HTML", "Python", "SQL", "C++"],
            correta: 0,
            justificativa: "HTML define a estrutura e o conteúdo de uma página web."
        },
        {
            texto: "Qual comando Git envia alterações para um repositório remoto?",
            opcoes: ["git push", "git pull", "git clone", "git status"],
            correta: 0,
            justificativa: "O comando git push envia commits locais para o repositório remoto."
        },
        {
            texto: "Que linguagem é usada para estilizar páginas web?",
            opcoes: ["CSS", "HTML", "SQL", "JSON"],
            correta: 0,
            justificativa: "CSS controla cores, tamanhos, posições e outros estilos."
        },
        {
            texto: "Qual estrutura permite repetir ações em programação?",
            opcoes: ["Ciclo ou loop", "Variável", "Comentário", "Ficheiro"],
            correta: 0,
            justificativa: "Ciclos executam um bloco de código várias vezes enquanto uma condição é válida."
        },
        {
            texto: "Qual método HTTP é usado para criar um recurso?",
            opcoes: ["POST", "GET", "DELETE", "HEAD"],
            correta: 0,
            justificativa: "POST envia dados para criar ou processar um recurso num servidor."
        },
        {
            texto: "Qual palavra-chave JavaScript declara uma constante?",
            opcoes: ["const", "let", "var", "static"],
            correta: 0,
            justificativa: "const declara uma variável cujo identificador não pode ser reassociado."
        },
        {
            texto: "O que faz o operador === em JavaScript?",
            opcoes: ["Compara valor e tipo.", "Compara só o valor.", "Concatena textos.", "Cria uma função."],
            correta: 0,
            justificativa: "=== compara valor e tipo sem conversão automática."
        },
        {
            texto: "Qual linguagem é usada para consultar bases de dados relacionais?",
            opcoes: ["SQL", "CSS", "HTML", "Markdown"],
            correta: 0,
            justificativa: "SQL permite consultar, inserir, atualizar e remover dados."
        },
        {
            texto: "Qual ferramenta ajuda a encontrar erros no código?",
            opcoes: ["Depurador", "Compilador", "Navegador", "Sistema operativo"],
            correta: 0,
            justificativa: "Um depurador permite executar o código passo a passo e inspeccionar valores."
        }
    ],
    "Hardware & Software": [
        {
            texto: "Como o software usa o hardware?",
            opcoes: ["Envia instruções ao hardware.", "Substitui peças.", "Cria energia.", "Remove a memória."],
            correta: 0,
            justificativa: "O software envia instruções para que o hardware execute tarefas."
        },
        {
            texto: "Qual componente executa instruções de um programa?",
            opcoes: ["CPU", "Monitor", "Teclado", "Impressora"],
            correta: 0,
            justificativa: "A CPU interpreta e executa instruções dos programas."
        },
        {
            texto: "Qual memória guarda dados temporariamente durante um programa?",
            opcoes: ["RAM", "SSD", "ROM", "DVD"],
            correta: 0,
            justificativa: "A RAM guarda temporariamente dados e instruções usados pelo processador."
        },
        {
            texto: "O que acontece ao instalar uma aplicação?",
            opcoes: ["Ficheiros são colocados no armazenamento.", "A CPU é substituída.", "O monitor é apagado.", "A RAM torna-se permanente."],
            correta: 0,
            justificativa: "A instalação coloca ficheiros no armazenamento e configura a aplicação."
        },
        {
            texto: "Que software permite ao sistema comunicar com um dispositivo?",
            opcoes: ["Driver", "Navegador", "Editor", "Compilador"],
            correta: 0,
            justificativa: "O driver traduz comandos do sistema operativo para o hardware."
        },
        {
            texto: "Que recurso pode limitar o desempenho quando muitos programas estão abertos?",
            opcoes: ["Memória RAM", "Monitor", "Teclado", "Colunas"],
            correta: 0,
            justificativa: "Pouca RAM pode obrigar o sistema a usar armazenamento como memória virtual."
        },
        {
            texto: "Qual combinação permite um sistema operativo usar uma impressora?",
            opcoes: ["Driver e ligação funcional.", "Só um monitor.", "Só uma pasta.", "Só uma imagem."],
            correta: 0,
            justificativa: "A aplicação usa o driver e uma ligação válida para comunicar com a impressora."
        },
        {
            texto: "Qual combinação representa hardware e software?",
            opcoes: ["Teclado e sistema operativo.", "Monitor e cabo.", "CPU e energia.", "Rato e mesa."],
            correta: 0,
            justificativa: "O teclado é hardware e o sistema operativo é software."
        },
        {
            texto: "Porque uma atualização do sistema operativo pode exigir reinício?",
            opcoes: ["Substituir ficheiros usados pelo sistema.", "Trocar o teclado.", "Apagar o monitor.", "Aumentar o tamanho da caixa."],
            correta: 0,
            justificativa: "Algumas atualizações alteram ficheiros usados pelo sistema e precisam de reinício."
        },
        {
            texto: "Qual função do sistema operativo gere a memória para os processos?",
            opcoes: ["Gestor de memória", "Driver de vídeo", "Editor de texto", "Servidor web"],
            correta: 0,
            justificativa: "O gestor de memória aloca e controla a memória usada pelos processos."
        }
    ]
};

const chaveRanking = "quizlearn-ranking";
const chaveConfiguracao = "quizlearn-configuracao";

function lerConfiguracao() {
    try {
        return JSON.parse(sessionStorage.getItem(chaveConfiguracao)) || {};
    } catch {
        return {};
    }
}

function lerRanking() {
    try {
        const ranking = JSON.parse(localStorage.getItem(chaveRanking));
        return Array.isArray(ranking) ? ranking : [];
    } catch {
        return [];
    }
}

function guardarRanking(ranking) {
    localStorage.setItem(chaveRanking, JSON.stringify(ranking));
}

function iniciarTema() {
    const botaoTema = document.querySelector(".botao-tema");
    if (!botaoTema) {
        return;
    }

    const temaGuardado = localStorage.getItem("quizlearn-tema");
    const temaSistema = window.matchMedia("(prefers-color-scheme: light)").matches
        ? "claro"
        : "escuro";

    function aplicarTema(tema) {
        document.documentElement.dataset.tema = tema;
        const modoClaro = tema === "claro";
        botaoTema.innerHTML = modoClaro
            ? '<i class="fa-solid fa-sun" aria-hidden="true"></i><span>Modo claro</span>'
            : '<i class="fa-solid fa-moon" aria-hidden="true"></i><span>Modo escuro</span>';
        botaoTema.setAttribute("aria-label", modoClaro ? "Ativar modo escuro" : "Ativar modo claro");
    }

    aplicarTema(temaGuardado || temaSistema);
    botaoTema.addEventListener("click", () => {
        const novoTema = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
        aplicarTema(novoTema);
        localStorage.setItem("quizlearn-tema", novoTema);
    });
}

function iniciarPainelLateral() {
    const botaoConfiguracao = document.querySelector(".config-toggle");
    const painel = document.querySelector(".painel-lateral");
    if (!botaoConfiguracao || !painel) {
        return;
    }

    const fecharPainel = () => {
        painel.classList.remove("aberto");
        botaoConfiguracao.setAttribute("aria-expanded", "false");
    };

    botaoConfiguracao.addEventListener("click", () => {
        const aberto = painel.classList.toggle("aberto");
        botaoConfiguracao.setAttribute("aria-expanded", String(aberto));
    });

    painel.addEventListener("click", (evento) => {
        if (evento.target.closest("button") && evento.target.closest("button") !== botaoConfiguracao) {
            fecharPainel();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            fecharPainel();
        }
    });
}

function atualizarRanking() {
    const lista = document.querySelector(".lista-ranking");
    if (!lista) {
        return;
    }

    const ranking = lerRanking()
        .sort((a, b) => b.pontos - a.pontos || a.data - b.data)
        .slice(0, 3);
    lista.replaceChildren();

    ranking.forEach((jogador, indice) => {
        const item = document.createElement("li");
        const posicao = document.createElement("span");
        const nome = document.createElement("span");
        const pontos = document.createElement("strong");
        posicao.className = `posicao ${["ouro", "prata", "bronze"][indice]}`;
        posicao.textContent = String(indice + 1);
        const categoria = document.createElement("small");
        nome.textContent = jogador.nome;
        categoria.textContent = jogador.categoria || "Sem categoria";
        nome.append(categoria);
        pontos.textContent = `${jogador.pontos} pts`;
        item.append(posicao, nome, pontos);
        lista.append(item);
    });
}

function iniciarConfiguracaoDoJogo() {
    const dialogo = document.querySelector("#painel-configuracao");
    const formulario = document.querySelector("#formulario-configuracao");
    const categoriaSelecionada = document.querySelector("#categoria-selecionada");
    const nomeJogador = document.querySelector("#nome-jogador");
    const botoesCategoria = document.querySelectorAll("[data-categoria]");
    if (!dialogo || !formulario || !categoriaSelecionada || !nomeJogador) {
        return;
    }

    botoesCategoria.forEach((botao) => {
        botao.addEventListener("click", () => {
            categoriaSelecionada.textContent = botao.dataset.categoria;
            dialogo.dataset.categoria = botao.dataset.categoria;
            nomeJogador.value = "";
            dialogo.showModal();
            nomeJogador.focus();
        });
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const dados = new FormData(formulario);
        const nivel = dados.get("nivel");
        const tempos = { facil: 30, medio: 20, dificil: 10 };
        const configuracao = {
            categoria: dialogo.dataset.categoria,
            nome: nomeJogador.value.trim(),
            nivel,
            tempo: tempos[nivel]
        };
        sessionStorage.setItem(chaveConfiguracao, JSON.stringify(configuracao));
        window.location.href = "bloco-de-jogo.html";
    });

    const botaoFechar = dialogo.querySelector("[data-fechar]");
    botaoFechar?.addEventListener("click", () => dialogo.close());
}

function mostrarMensagemCancelado() {
    const mensagem = sessionStorage.getItem("quizlearn-mensagem");
    if (!mensagem) {
        return;
    }

    const alerta = document.querySelector("#mensagem-sistema");
    if (!alerta) {
        return;
    }

    alerta.textContent = mensagem;
    alerta.hidden = false;
    sessionStorage.removeItem("quizlearn-mensagem");
    setTimeout(() => {
        alerta.hidden = true;
    }, 4000);
}

function iniciarPaginaInicial() {
    iniciarTema();
    iniciarPainelLateral();
    atualizarRanking();
    iniciarConfiguracaoDoJogo();
    mostrarMensagemCancelado();

    const menuToggle = document.querySelector(".menu-toggle");
    const navegacao = document.querySelector(".navegacao");
    menuToggle?.addEventListener("click", () => {
        const aberto = navegacao.classList.toggle("aberto");
        menuToggle.setAttribute("aria-expanded", String(aberto));
    });
}

function iniciarPaginaDoJogo() {
    const elementoPergunta = document.querySelector("#pergunta");
    if (!elementoPergunta) {
        return;
    }

    const elementoNumeroPergunta = document.querySelector("#numero-pergunta");
    const progresso = document.querySelector("#progresso");
    const botoes = Array.from(document.querySelectorAll(".botoes"));
    const elementoResposta = document.querySelector("#resposta");
    const elementoJustificativa = document.querySelector("#justificativa");
    const botaoSeguinte = document.querySelector(".btn-proxima-pergunta");
    const elementoPontos = document.querySelector("#pontos");
    const elementoTempo = document.querySelector("#tempo");
    const botaoSair = document.querySelector("#sair-jogo");
    const botaoRepetir = document.querySelector("#repetir-jogo");
    const botaoTerminar = document.querySelector("#terminar-jogo");
    const mensagemCancelamento = document.querySelector("#mensagem-cancelamento");
    const feedbackResposta = document.querySelector("#feedback-resposta");
    const painelDesempenho = document.querySelector("#painel-desempenho");
    const mensagemDesempenho = document.querySelector("#mensagem-desempenho");
    const totalAcertos = document.querySelector("#total-acertos");
    const pontuacaoFinal = document.querySelector("#pontuacao-final");
    const aproveitamento = document.querySelector("#aproveitamento");
    const configuracao = lerConfiguracao();
    const perguntas = perguntasPorCategoria[configuracao.categoria]
        || perguntasPorCategoria.Hardware;
    const tempoPorPergunta = Number(configuracao.tempo) || 20;
    const letras = ["A", "B", "C", "D"];
    let indiceAtual = 0;
    let pontuacao = 0;
    let acertos = 0;
    let respondida = false;
    let cancelado = false;
    let tempoRestante = tempoPorPergunta;
    let cronometro;

    progresso.max = perguntas.length;
    const ordemPerguntas = perguntas.map((_, indice) => indice);
    for (let indice = ordemPerguntas.length - 1; indice > 0; indice -= 1) {
        const indiceAleatorio = Math.floor(Math.random() * (indice + 1));
        [ordemPerguntas[indice], ordemPerguntas[indiceAleatorio]] =
            [ordemPerguntas[indiceAleatorio], ordemPerguntas[indice]];
    }

    function pararCronometro() {
        clearInterval(cronometro);
    }

    function terminarTempo() {
        if (respondida || cancelado) {
            return;
        }
        respondida = true;
        pararCronometro();
        botoes.forEach((botao) => {
            botao.disabled = true;
        });
        const pergunta = perguntas[ordemPerguntas[indiceAtual]];
        botoes[pergunta.correta].classList.add("correta");
        elementoResposta.textContent = "Tempo esgotado.";
        elementoResposta.className = "estado-incorreto";
        elementoJustificativa.textContent = pergunta.justificativa;
        botaoSeguinte.disabled = false;
    }

    function iniciarCronometro() {
        pararCronometro();
        tempoRestante = tempoPorPergunta;
        elementoTempo.textContent = `⏱${tempoRestante}s`;
        cronometro = setInterval(() => {
            tempoRestante -= 1;
            elementoTempo.textContent = `⏱${tempoRestante}s`;
            if (tempoRestante <= 0) {
                terminarTempo();
            }
        }, 1000);
    }

    function mostrarPergunta() {
        const pergunta = perguntas[ordemPerguntas[indiceAtual]];
        feedbackResposta.hidden = false;
        painelDesempenho.hidden = true;
        elementoPergunta.textContent = pergunta.texto;
        elementoNumeroPergunta.textContent = `Pergunta ${indiceAtual + 1}/${perguntas.length}`;
        elementoResposta.textContent = "Escolhe uma alternativa para veres o resultado.";
        elementoResposta.className = "";
        elementoJustificativa.textContent = "A explicação da resposta aparecerá aqui.";
        botaoSeguinte.disabled = true;
        botaoSeguinte.innerHTML = 'Próxima pergunta <i class="fa-solid fa-arrow-right"></i>';
        respondida = false;

        botoes.forEach((botao, indice) => {
            botao.querySelector(".letras").textContent = letras[indice];
            botao.querySelector(".texto-opcao").textContent = pergunta.opcoes[indice];
            botao.disabled = false;
            botao.classList.remove("correta", "incorreta");
        });
        iniciarCronometro();
    }

    function finalizarJogo() {
        pararCronometro();
        elementoNumeroPergunta.textContent = `Quiz concluído: ${perguntas.length}/${perguntas.length}`;
        progresso.value = perguntas.length;
        const percentagem = Math.round((acertos / perguntas.length) * 100);
        mensagemDesempenho.textContent = percentagem >= 80
            ? "Excelente desempenho!"
            : percentagem >= 60
                ? "Bom trabalho! Continua a praticar."
                : "Continua a praticar: cada tentativa ajuda a aprender.";
        totalAcertos.textContent = `${acertos} de ${perguntas.length}`;
        pontuacaoFinal.textContent = pontuacao;
        aproveitamento.textContent = `${percentagem}%`;
        feedbackResposta.hidden = true;
        painelDesempenho.hidden = false;
        botaoSeguinte.textContent = "Quiz concluído";
        botaoSeguinte.disabled = true;

        const ranking = lerRanking();
        ranking.push({
            nome: configuracao.nome || "Jogador",
            categoria: configuracao.categoria || "Hardware",
            pontos: pontuacao,
            data: Date.now()
        });
        ranking.sort((a, b) => b.pontos - a.pontos || a.data - b.data);
        guardarRanking(ranking.slice(0, 3));
    }

    botoes.forEach((botao, indiceSelecionado) => {
        botao.addEventListener("click", () => {
            if (respondida || cancelado) {
                return;
            }

            respondida = true;
            pararCronometro();
            const pergunta = perguntas[ordemPerguntas[indiceAtual]];
            const acertou = indiceSelecionado === pergunta.correta;
            botoes.forEach((opcao) => {
                opcao.disabled = true;
            });
            botoes[pergunta.correta].classList.add("correta");
            if (!acertou) {
                botao.classList.add("incorreta");
            } else {
                pontuacao += 10;
                acertos += 1;
                elementoPontos.textContent = pontuacao;
            }

            elementoResposta.textContent = acertou
                ? "Resposta correta! +10 pontos"
                : "Resposta incorreta.";
            elementoResposta.className = acertou ? "estado-correto" : "estado-incorreto";
            elementoJustificativa.textContent = pergunta.justificativa;
            botaoSeguinte.disabled = false;
        });
    });

    botaoSeguinte.addEventListener("click", () => {
        if (!respondida || cancelado) {
            return;
        }
        indiceAtual += 1;
        if (indiceAtual === perguntas.length) {
            finalizarJogo();
            return;
        }
        progresso.value = indiceAtual;
        mostrarPergunta();
    });

    botaoSair.addEventListener("click", () => {
        if (cancelado) {
            return;
        }
        cancelado = true;
        pararCronometro();
        document.body.classList.add("jogo-cancelado");
        botoes.forEach((botao) => {
            botao.disabled = true;
        });
        botaoSeguinte.disabled = true;
        botaoSair.disabled = true;
        mensagemCancelamento.hidden = false;
        sessionStorage.setItem("quizlearn-mensagem", "Jogo cancelado.");
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1800);
    });

    botaoRepetir?.addEventListener("click", () => {
        window.location.reload();
    });

    botaoTerminar?.addEventListener("click", () => {
        window.location.href = "index.html";
    });

    mostrarPergunta();
}

if (document.querySelector(".lista-ranking")) {
    iniciarPaginaInicial();
}
iniciarPaginaDoJogo();
