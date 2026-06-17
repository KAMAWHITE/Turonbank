const currencyData = {
    shoxobcha: {
        date: "03.06.2026 11:00:00",
        rates: {
            USD: { name: "AQSh dollari", buy: 11930, sell: 12020, mb: 11934.64, trendBuy: "none", trendSell: "up", trendMb: "down" },
            EUR: { name: "Evro", buy: 13000, sell: 14500, mb: 13896.69, trendBuy: "none", trendSell: "none", trendMb: "down" },
            GBP: { name: "Angliya funt sterlingi", buy: 15000, sell: 17500, mb: 16121.65, trendBuy: "none", trendSell: "none", trendMb: "down" },
            JPY: { name: "Yaponiya iyenasi", buy: 50, sell: 120, mb: 75.05, trendBuy: "none", trendSell: "none", trendMb: "down" },
            CHF: { name: "Shveytsariya franki", buy: 14000, sell: 16500, mb: 15188.26, trendBuy: "none", trendSell: "none", trendMb: "down" },
            RUB: { name: "Rossiya rubli", buy: 100, sell: 175, mb: 164.14, trendBuy: "none", trendSell: "none", trendMb: "down" },
            KZT: { name: "Qozog‘iston tengesi", buy: 15, sell: 30, mb: 24.69, trendBuy: "none", trendSell: "none", trendMb: "down" }
        }
    },
    ilova: {
        date: "08.06.2026 09:00:00",
        rates: {
            USD: { name: "AQSh dollari", buy: 12040, sell: 12100, mb: 11997.21, trendBuy: "up", trendSell: "down", trendMb: "up" }
        }
    },
    bankomat: {
        date: "08.06.2026 09:00:00",
        rates: {
            USD: { name: "AQSh dollari", buy: 11930, sell: 12020, mb: 11934.64, trendBuy: "none", trendSell: "up", trendMb: "down" },
            EUR: { name: "Evro", buy: 13000, sell: 14500, mb: 13896.69, trendBuy: "none", trendSell: "none", trendMb: "down" },
            GBP: { name: "Angliya funt sterlingi", buy: 15000, sell: 17500, mb: 16121.65, trendBuy: "none", trendSell: "none", trendMb: "down" },
            JPY: { name: "Yaponiya iyenasi", buy: 50, sell: 120, mb: 75.05, trendBuy: "none", trendSell: "none", trendMb: "down" },
            CHF: { name: "Shveytsariya franki", buy: 14000, sell: 16500, mb: 15188.26, trendBuy: "none", trendSell: "none", trendMb: "down" },
            KZT: { name: "Qozog‘iston tengesi", buy: 15, sell: 30, mb: 24.69, trendBuy: "none", trendSell: "none", trendMb: "down" }
        }
    }
};

let currentTableSource = 'shoxobcha';
let currentCalcSource = 'shoxobcha';
let currentTab = 'sotish';

function initDropdowns() {
    document.querySelectorAll('.conver-selector .lang-btn, .calc-selector .lang-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            const menu = this.nextElementSibling;
            document.querySelectorAll('.lang-menu').forEach(m => { if (m !== menu) m.classList.remove('show'); });
            if (menu) menu.classList.toggle('show');
        });
    });

    document.querySelectorAll('.conver-selector .lang-menu, .calc-selector .lang-menu').forEach(menu => {
        menu.addEventListener('click', function (e) {
            const item = e.target.closest('.lang-item');
            if (!item) return;
            e.preventDefault();
            e.stopPropagation();

            menu.querySelectorAll('.lang-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const valueSpan = this.previousElementSibling.querySelector('.dropdown-value');
            if (valueSpan) valueSpan.textContent = item.textContent.trim();
            this.classList.remove('show');

            const isConverterBlock = item.closest('.converter');
            const isCalcBlock = item.closest('.calc');

            if (item.hasAttribute('data-lang')) {
                const source = item.getAttribute('data-lang');
                if (isConverterBlock) {
                    currentTableSource = source;
                    updateTable();
                } else if (isCalcBlock) {
                    currentCalcSource = source;
                    updateCalcCurrencyLists();
                    calculate('from');
                }
            }
        });
    });

    const calcInputsContainer = document.querySelector('.calc-inputs');
    if (calcInputsContainer) {
        calcInputsContainer.addEventListener('click', function (e) {
            const btn = e.target.closest('.input-selector .lang-btn');
            if (btn) {
                e.preventDefault();
                e.stopPropagation();
                const menu = btn.nextElementSibling;
                document.querySelectorAll('.lang-menu').forEach(m => { if (m !== menu) m.classList.remove('show'); });
                if (menu) menu.classList.toggle('show');
                return;
            }

            const item = e.target.closest('.input-selector .lang-item');
            if (item) {
                e.preventDefault();
                e.stopPropagation();
                const menu = item.closest('.lang-menu');
                const selector = item.closest('.input-selector');
                const valueSpan = selector.querySelector('.dropdown-value');

                if (valueSpan) valueSpan.textContent = item.textContent.trim();
                menu.classList.remove('show');

                updateCalcCurrencyLists();
                calculate('from');
            }
        });
    }
}

function updateCalcCurrencyLists() {
    const availableRates = Object.keys(currencyData[currentCalcSource].rates);
    const allCurrencies = ['UZS', ...availableRates];

    const fromSpan = document.querySelector('.input-from .dropdown-value');
    const toSpan = document.querySelector('.input-to .dropdown-value');

    let currentFromValue = fromSpan ? fromSpan.textContent.trim() : 'UZS';
    let currentToValue = toSpan ? toSpan.textContent.trim() : 'USD';

    if (!allCurrencies.includes(currentFromValue)) currentFromValue = 'UZS';
    if (!allCurrencies.includes(currentToValue)) currentToValue = 'USD';

    if (currentFromValue === currentToValue) {
        if (currentFromValue === 'UZS') {
            currentToValue = availableRates[0] || 'USD';
        } else {
            currentToValue = 'UZS';
        }
        if (toSpan) toSpan.textContent = currentToValue;
    }

    if (fromSpan) fromSpan.textContent = currentFromValue;
    if (toSpan) toSpan.textContent = currentToValue;

    const fromList = document.querySelector('.input-from .lang-list');
    const toList = document.querySelector('.input-to .lang-list');

    if (fromList) {
        const allowedFrom = allCurrencies.filter(cur => cur !== currentToValue);
        fromList.innerHTML = allowedFrom.map(cur => `
            <li><a href="#" class="lang-item ${cur === currentFromValue ? 'active' : ''}" data-currency="${cur}">${cur}</a></li>
        `).join('');
    }

    if (toList) {
        const allowedTo = allCurrencies.filter(cur => cur !== currentFromValue);
        toList.innerHTML = allowedTo.map(cur => `
            <li><a href="#" class="lang-item ${cur === currentToValue ? 'active' : ''}" data-currency="${cur}">${cur}</a></li>
        `).join('');
    }
}

function updateTable() {
    const tbody = document.getElementById('currency-rows');
    const dateText = document.querySelector('.conver-info p');
    if (!tbody) return;

    const data = currencyData[currentTableSource];
    if (dateText) dateText.textContent = `${data.date} dan ma’lumotlar`;

    tbody.innerHTML = '';

    Object.keys(data.rates).forEach(code => {
        const row = data.rates[code];
        const tr = document.createElement('tr');

        let buyTrend = row.trendBuy === 'up' ? 'upward' : (row.trendBuy === 'down' ? 'downward' : '');
        let sellTrend = row.trendSell === 'up' ? 'upward' : (row.trendSell === 'down' ? 'downward' : '');
        let mbTrend = row.trendMb === 'up' ? 'upward' : (row.trendMb === 'down' ? 'downward' : '');

        tr.innerHTML = `
            <td>
                <div class="currency-info">
                    <span class="currency-code">${code}</span>
                    <span class="currency-name">${row.name}</span>
                </div>
            </td>
            <td><span class="rate ${buyTrend}">${row.buy ? row.buy.toLocaleString() : '—'} </span></td>
            <td><span class="rate ${sellTrend}">${row.sell ? row.sell.toLocaleString() : '—'} </span></td>
            <td><span class="rate cb-rate ${mbTrend}">${row.mb.toLocaleString()} </span></td>
        `;
        tbody.appendChild(tr);
    });
}

const inputFrom = document.getElementById('calc-input-from');
const inputTo = document.getElementById('calc-input-to');
const calcInfo = document.querySelector('.calc-info p');

function calculate(direction) {
    if (!inputFrom || !inputTo) return;

    const spanFrom = document.querySelector('.input-from .dropdown-value');
    const spanTo = document.querySelector('.input-to .dropdown-value');

    const curFrom = spanFrom ? spanFrom.textContent.trim() : 'UZS';
    const curTo = spanTo ? spanTo.textContent.trim() : 'USD';

    const rates = currencyData[currentCalcSource].rates;

    let rateFrom = curFrom === 'UZS' ? 1 : (currentTab === 'sotish' ? (rates[curFrom]?.sell || 1) : (rates[curFrom]?.buy || 1));
    let rateTo = curTo === 'UZS' ? 1 : (currentTab === 'sotish' ? (rates[curTo]?.sell || 1) : (rates[curTo]?.buy || 1));

    if (direction === 'from') {
        let val = parseFloat(inputFrom.value) || 0;
        let res = (val * rateFrom) / rateTo;
        inputTo.value = res === 0 ? '' : (res % 1 === 0 ? res : res.toFixed(2));
    } else {
        let val = parseFloat(inputTo.value) || 0;
        let res = (val * rateTo) / rateFrom;
        inputFrom.value = res === 0 ? '' : (res % 1 === 0 ? res : res.toFixed(2));
    }

    if (calcInfo) {
        if (curFrom === 'UZS' && curTo === 'UZS') {
            calcInfo.textContent = `1 UZS = 1 so‘m`;
        }
        else if (curFrom === 'UZS') {
            calcInfo.textContent = `1 ${curTo} = ${rateTo.toLocaleString()} so‘m`;
        }
        else if (curTo === 'UZS') {
            calcInfo.textContent = `1 ${curFrom} = ${rateFrom.toLocaleString()} so‘m`;
        }
        else {
            let crossRate = rateFrom / rateTo;
            let formattedCrossRate = crossRate % 1 === 0 ? crossRate : crossRate.toFixed(4);
            calcInfo.textContent = `1 ${curFrom} = ${formattedCrossRate} ${curTo}`;
        }
    }
}

function initTabs() {
    const tabs = document.querySelectorAll('.calc-switch-button button');
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => {
                t.style.background = 'transparent';
                t.style.color = '#475569';
            });

            tab.style.background = '#003978';
            tab.style.color = '#ffffff';

            currentTab = index === 0 ? 'sotish' : 'sotib';
            calculate('from');
        });
    });
}

document.addEventListener('click', () => {
    document.querySelectorAll('.lang-menu').forEach(m => m.classList.remove('show'));
});

document.addEventListener('DOMContentLoaded', () => {
    updateCalcCurrencyLists(); 
    initDropdowns();           
    initTabs();               
    updateTable();             

    if (inputFrom && inputTo) {
        inputFrom.value = 1202000;
        calculate('from');
        inputFrom.addEventListener('input', () => calculate('from'));
        inputTo.addEventListener('input', () => calculate('to'));
    }
});