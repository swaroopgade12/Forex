let togglebtn = document.getElementById("toggle");

let inputcurr = document.getElementById("incurr");
let outputcurr = document.getElementById("outcurr");

let num = document.getElementById("num");
let output = document.getElementById("output");

let rate = document.getElementById("rate");
let updated = document.getElementById("updated");

[inputcurr, outputcurr].forEach(function (select) {
    let seen = [];
    [...select.options].forEach(function (option) {
        if (option.value === "") return;
        if (seen.includes(option.value)) return option.remove();
        seen.push(option.value);
        option.text = option.value + " – " + option.text.split("— ")[1].split(" (")[0];
    });
});

inputcurr.value = "USD";
outputcurr.value = "INR";

function showFlag(id, code) {
    let img = document.getElementById(id);
    img.hidden = code === "";
    if (code) img.src = "https://flagcdn.com/w80/" + code.slice(0, 2).toLowerCase() + ".png";
}

function formatMoney(value, code) {
    return new Intl.NumberFormat(code === "INR" ? "en-IN" : "en-US", { style: "currency", currency: code }).format(value);
}

async function convertCurrency() {

    let amount = Number(num.value);

    let from = inputcurr.value;
    let to = outputcurr.value;

    showFlag("inflag", from);
    showFlag("outflag", to);
    rate.innerText = "";
    updated.innerText = "";

    if (num.value === "" || amount < 0) {
        output.innerText = "";
        return;
    }

    if (from === "" || to === "") {
        output.innerText = "Select currencies";
        return;
    }

    if (from === to) {
        output.innerText = formatMoney(amount, to);
        rate.innerText = "1 " + from + " = 1.00 " + to;
        return;
    }

    output.innerText = "Converting...";

    try {

        let url = `https://api.frankfurter.dev/v2/rate/${from}/${to}`;

        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("Currency rate unavailable");
        }

        let data = await response.json();

        let convertedAmount = amount * data.rate;

        output.innerText = formatMoney(convertedAmount, to);
        rate.innerText = "1 " + from + " = " + Number(data.rate.toPrecision(4)) + " " + to;
        updated.innerText = "Rate date: " + data.date;

    }

    catch (error) {
        output.innerText = "Unable to get exchange rate";
        console.log(error);
    }
}

num.addEventListener("input", convertCurrency);

inputcurr.addEventListener("change", convertCurrency);

outputcurr.addEventListener("change", convertCurrency);

togglebtn.addEventListener("click", function () {

    let temp = inputcurr.value;

    inputcurr.value = outputcurr.value;
    outputcurr.value = temp;

    convertCurrency();

});

document.getElementById("convert").addEventListener("click", convertCurrency);

convertCurrency();
let themebtn = document.getElementById("theme");

themebtn.addEventListener("click", function () {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themebtn.innerText = "Dark mode";
    } else {
        themebtn.innerText = "Light mode";
    }
});