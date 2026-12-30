const primeiroValor = document.getElementById("primeiroValor");
const segundoValor = document.getElementById("segundoValor");
const operacao = document.getElementById("operacao");
const calcular = document.getElementById("calcular");
const limparCampos = document.getElementById("limparCampos");
const resultado = document.getElementById("resultado");
const labelSegundoValor = document.getElementById("labelSegundoValor");

const listaHistorico = document.getElementById("listaHistorico");
const historicoVazio = document.getElementById("historicoVazio");
const limparHistorico = document.getElementById("limparHistorico");

let calculoRealizado = false;

const LIMITE_HISTORICO = 10;

// Formata os números no padrão brasileiro
function formatarNumero(numero) {
    return numero.toLocaleString("pt-BR", {
        maximumFractionDigits: 10
    });
}

// Adiciona um cálculo ao histórico
function adicionarAoHistorico(expressao) {
    const item = document.createElement("li");

    item.textContent = expressao;

    listaHistorico.prepend(item);

    while (listaHistorico.children.length > LIMITE_HISTORICO) {
        listaHistorico.lastElementChild.remove();
    }

    historicoVazio.style.display = "none";
    limparHistorico.disabled = false;
}

// Limpa o histórico
limparHistorico.addEventListener("click", function () {
    listaHistorico.innerHTML = "";

    historicoVazio.style.display = "block";
    limparHistorico.disabled = true;
});

// Prepara a calculadora para uma nova operação
function prepararNovoCalculo() {
    calculoRealizado = false;
    resultado.textContent = "Aguardando cálculo";
}

// Limpa os campos sem apagar o histórico
limparCampos.addEventListener("click", function () {
    primeiroValor.value = "";
    segundoValor.value = "";

    prepararNovoCalculo();

    primeiroValor.focus();
});

// Permite calcular pressionando Enter
function executarComEnter(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        calcular.click();
    }
}

primeiroValor.addEventListener("keydown", executarComEnter);
segundoValor.addEventListener("keydown", executarComEnter);

// Ajusta o segundo campo conforme a operação escolhida
operacao.addEventListener("change", function () {
    const usaSegundoValor = operacao.value !== "raiz";

    segundoValor.disabled = !usaSegundoValor;

    labelSegundoValor.style.opacity = usaSegundoValor ? "1" : "0.5";

    segundoValor.placeholder = usaSegundoValor
        ? "Digite um valor"
        : "Não necessário";

    prepararNovoCalculo();
});

// Detecta alterações nos valores
primeiroValor.addEventListener("input", prepararNovoCalculo);
segundoValor.addEventListener("input", prepararNovoCalculo);

// Executa o cálculo
calcular.addEventListener("click", function () {

    if (calculoRealizado) {
        return;
    }

    const valor1 = primeiroValor.valueAsNumber;
    const valor2 = segundoValor.valueAsNumber;

    if (primeiroValor.value === "" || !Number.isFinite(valor1)) {
        resultado.textContent = "Digite o primeiro valor.";
        return;
    }

    let resposta;
    let expressao;

    switch (operacao.value) {

        case "somar":
            if (segundoValor.value === "") {
                resultado.textContent = "Digite o segundo valor.";
                return;
            }

            resposta = valor1 + valor2;
            expressao = `${formatarNumero(valor1)} + ${formatarNumero(valor2)}`;
            break;

        case "subtrair":
            if (segundoValor.value === "") {
                resultado.textContent = "Digite o segundo valor.";
                return;
            }

            resposta = valor1 - valor2;
            expressao = `${formatarNumero(valor1)} − ${formatarNumero(valor2)}`;
            break;

        case "multiplicar":
            if (segundoValor.value === "") {
                resultado.textContent = "Digite o segundo valor.";
                return;
            }

            resposta = valor1 * valor2;
            expressao = `${formatarNumero(valor1)} × ${formatarNumero(valor2)}`;
            break;

        case "dividir":
            if (segundoValor.value === "") {
                resultado.textContent = "Digite o segundo valor.";
                return;
            }

            if (valor2 === 0) {
                resultado.textContent = "Não é possível dividir por zero.";
                return;
            }

            resposta = valor1 / valor2;
            expressao = `${formatarNumero(valor1)} ÷ ${formatarNumero(valor2)}`;
            break;

        case "raiz":
            if (valor1 < 0) {
                resultado.textContent = "Não existe raiz real de número negativo.";
                return;
            }

            resposta = Math.sqrt(valor1);
            expressao = `√${formatarNumero(valor1)}`;
            break;

        case "potencia":
            if (segundoValor.value === "") {
                resultado.textContent = "Digite o segundo valor.";
                return;
            }

            resposta = Math.pow(valor1, valor2);
            expressao = `${formatarNumero(valor1)} ^ ${formatarNumero(valor2)}`;
            break;
    }

    if (!Number.isFinite(resposta)) {
        resultado.textContent = "Resultado fora do intervalo permitido.";
        return;
    }

    const respostaFormatada = formatarNumero(resposta);

    resultado.textContent = respostaFormatada;

    adicionarAoHistorico(`${expressao} = ${respostaFormatada}`);

    calculoRealizado = true;
});
