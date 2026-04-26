const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");

const convertValues = async () => {
    const inputCurrencyValue = document.querySelector(".input-currency").value;
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert"); // Valor em Real
    const currencyValueConverted = document.querySelector(".currency-value"); // Outras moedas

    // 1. PRIMEIRO: Buscamos os dados da API
    const response = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,KRW-BRL,GBP-BRL");
    const data = await response.json();

    // 2. SEGUNDO: Agora que 'data' existe, extraímos os valores
    const dolarToday = data.USDBRL.high;
    const euroToday = data.EURBRL.high;
    const wonToday = data.KRWBRL.high;
    const libraToday = data.GBPBRL.high;

    // 3. TERCEIRO: Fazemos as verificações e cálculos
    if (currencySelect.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(inputCurrencyValue / dolarToday);
    }

    if (currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
        }).format(inputCurrencyValue / euroToday);
    }

    if (currencySelect.value == "won") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("ko-KR", {
            style: "currency",
            currency: "KRW",
        }).format(inputCurrencyValue / wonToday);
    }

    if (currencySelect.value == "libra") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP",
        }).format(inputCurrencyValue / libraToday);
    }

    // Atualiza o valor digitado em Real na tela
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(inputCurrencyValue);
}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name");
    const currencyImage = document.querySelector(".currency-img");

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar americano";
        currencyImage.src = "./assets/dolar.png";
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro";
        currencyImage.src = "./assets/euro.png";
    }

    if (currencySelect.value == "won") {
        currencyName.innerHTML = "Won sul-coreano";
        currencyImage.src = "./assets/won.png";
    }

    if (currencySelect.value == "libra") {
        currencyName.innerHTML = "Libra esterlina";
        currencyImage.src = "./assets/libra.png";
    }

    convertValues();
}

currencySelect.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValues);