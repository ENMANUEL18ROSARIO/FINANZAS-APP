const API_KEY = 'f1afd7c40fb676bce3b3597c';
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;

let exchangeRates = {};

// INIT
async function initCyberApp() {
    try {
        const response = await fetch(BASE_URL);
        const data = await response.json();

        exchangeRates = data.conversion_rates;

        populateSelects();
        setupCalculator();
        renderCards();

    } catch (error) {
        console.error("Error:", error);
    }
}

// SELECTS
function populateSelects() {
    const from = document.getElementById('fromCurrency');
    const to = document.getElementById('toCurrency');

    Object.keys(exchangeRates).forEach(code => {
        const opt1 = document.createElement('option');
        opt1.value = code;
        opt1.textContent = code;

        const opt2 = opt1.cloneNode(true);

        from.appendChild(opt1);
        to.appendChild(opt2);
    });

    from.value = 'USD';
    to.value = 'DOP';
}

// CALCULADORA
function setupCalculator() {
    const input = document.getElementById('inputAmount');
    const output = document.getElementById('outputResult');
    const from = document.getElementById('fromCurrency');
    const to = document.getElementById('toCurrency');
    const swapBtn = document.getElementById('swapBtn');

    function convert() {
        const amount = parseFloat(input.value);

        if (!amount) {
            output.value = '';
            return;
        }

        const fromRate = exchangeRates[from.value];
        const toRate = exchangeRates[to.value];

        const result = (amount / fromRate) * toRate;

        output.value = result.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    input.addEventListener('input', convert);
    from.addEventListener('change', convert);
    to.addEventListener('change', convert);

    swapBtn.addEventListener('click', () => {
        const temp = from.value;
        from.value = to.value;
        to.value = temp;
        convert();
    });
}

// TARJETAS
function renderCards() {
    const grid = document.getElementById('currencies-grid');
    const dopRate = exchangeRates['DOP'];

    const monedas = ['USD','EUR','GBP','CAD','JPY','CHF','BRL','MXN','COP','CNY','RUB','AED'];

    monedas.forEach((code, index) => {
        const rate = (dopRate / exchangeRates[code]).toFixed(2);

        const card = document.createElement('div');
        card.className = 'col-md-4 col-lg-3';

        card.innerHTML = `
            <div class="cyber-card p-3">
                <h5 class="neon-text-blue">${code}</h5>
                <h3 class="neon-text-pink">RD$ ${rate}</h3>
                <div id="chart-${index}"></div>
            </div>
        `;

        grid.appendChild(card);
        createChart(`chart-${index}`);
    });
}

// GRÁFICAS
function createChart(id) {
    const options = {
        chart: { type: 'area', height: 120, sparkline: { enabled: true } },
        series: [{ data: Array.from({length: 6}, () => Math.random() * 100) }],
        stroke: { curve: 'smooth' },
        fill: { type: 'gradient' }
    };

    new ApexCharts(document.getElementById(id), options).render();
}

// START
initCyberApp();