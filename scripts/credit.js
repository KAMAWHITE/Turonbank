document.addEventListener("DOMContentLoaded", () => {
    const mainToggleBtns = document.querySelectorAll(".main-toggle-btn");
    const subTabsContainer = document.getElementById("sub-tabs");
    const subTabs = document.querySelectorAll(".sub-tab");

    const groupBadal = document.getElementById("group-badal");
    const groupFoiz = document.getElementById("group-foiz");
    const sliderBadal = document.getElementById("slider-badal");
    const sliderMiqdor = document.getElementById("slider-miqdor");
    const sliderMuddat = document.getElementById("slider-muddat");

    const valBadal = document.getElementById("val-badal");
    const displayMiqdor = document.getElementById("display-miqdor");
    const valMuddat = document.getElementById("val-muddat");
    const valFoiz = document.getElementById("val-foiz");

    const labelMiqdor = document.getElementById("label-miqdor");
    const labelMuddat = document.getElementById("label-muddat");
    const minMiqdor = document.getElementById("min-miqdor");
    const maxMiqdor = document.getElementById("max-miqdor");
    const minMuddat = document.getElementById("min-muddat");
    const maxMuddat = document.getElementById("max-muddat");

    const resOylik = document.getElementById("res-oylik");
    const resFoiz = document.getElementById("res-foiz");
    const resJami = document.getElementById("res-jami");
    const resGroupJami = document.getElementById("res-group-jami");
    const resLabelOylik = document.getElementById("res-label-oylik");
    const btnMainAction = document.getElementById("btn-main-action");
    const btnSubAction = document.getElementById("btn-sub-action");
    const disclaimerText = document.getElementById("disclaimer-text");
    const bigTitle = document.getElementById("big-title");
    const resBigTitleBlock = document.getElementById("res-big-title-block");

    const config = {
        kredit: {
            mikro: { minM: 1000000, maxM: 100000000, defM: 50000000, minMonth: 6, maxMonth: 48, defMonth: 24, interest: 27.9, hasBadal: false },
            roodell: { minM: 10000000, maxM: 824000000, defM: 150000000, minMonth: 12, maxMonth: 60, defMonth: 36, interest: 26.0, hasBadal: true },
            uzauto: { minM: 10000000, maxM: 500000000, defM: 120000000, minMonth: 12, maxMonth: 56, defMonth: 36, interest: 25.5, hasBadal: true },
            deepal: { minM: 20000000, maxM: 824000000, defM: 200000000, minMonth: 12, maxMonth: 60, defMonth: 48, interest: 24.0, hasBadal: true },
            start: { minM: 10000000, maxM: 400000000, defM: 90000000, minMonth: 12, maxMonth: 60, defMonth: 24, interest: 26.5, hasBadal: true }
        },
        omonat: { minM: 1000000, maxM: 500000000, defM: 50000000, minMonth: 3, maxMonth: 36, defMonth: 12, interest: 22.0 }
    };

    let activeType = "kredit";
    let activeSub = "mikro";

    function updateSliderColor(slider) {
        const min = parseFloat(slider.min) || 0;
        const max = parseFloat(slider.max) || 100;
        const val = parseFloat(slider.value);
        const pct = ((val - min) / (max - min)) * 100;
        slider.style.background = `linear-gradient(to right, #003978 0%, #003978 ${pct}%, #cbd5e1 ${pct}%, #cbd5e1 100%)`;
    }

    function formatNum(n) {
        return Math.round(n).toLocaleString('uz-UZ');
    }

    function calculate() {
        const miqdor = parseInt(sliderMiqdor.value);
        const muddat = parseInt(sliderMuddat.value);

        if (activeType === "kredit") {
            const foiz = config.kredit[activeSub].interest;
            const r = (foiz / 100) / 12;
            const oylik = miqdor * (r * Math.pow(1 + r, muddat)) / (Math.pow(1 + r, muddat) - 1);
            resOylik.innerText = formatNum(oylik);
            resFoiz.innerText = foiz.toString().replace(".", ",");
        } else {
            const foiz = config.omonat.interest;
            const daromad = Math.round(miqdor * (foiz / 100) * (muddat / 12));
            const jami = miqdor + daromad;
            resOylik.innerText = formatNum(daromad);
            resJami.innerText = formatNum(jami);
            resFoiz.innerText = foiz.toString().replace(".", ",");
        }

        updateSliderColor(sliderMiqdor);
        updateSliderColor(sliderMuddat);
        updateSliderColor(sliderBadal);
    }

    function initUI() {
        if (activeType === "kredit") {
            subTabsContainer.classList.remove("hidden");
            groupFoiz.classList.remove("hidden");
            resGroupJami.classList.add("hidden");
            resBigTitleBlock.classList.remove("hidden");
            resLabelOylik.innerText = "O'rtacha oylik to'lov*";
            btnMainAction.innerHTML = `<i class="fa-solid fa-pen"></i> Ariza qoldirish`;
            btnSubAction.classList.remove("hidden");
            disclaimerText.classList.remove("hidden");
            labelMiqdor.innerText = "Kredit miqdori";
            labelMuddat.innerText = "Kredit muddati";

            const titles = { mikro: "Mikroqarz", roodell: '"Roodell avto" Avtokrediti', uzauto: '"UzAuto Motors" Avtokrediti', deepal: '"Deepal" Avtokrediti', start: '"Avto Start" Avtokrediti' };
            bigTitle.innerText = titles[activeSub] || "Kredit";

            const cur = config.kredit[activeSub];
            cur.hasBadal ? groupBadal.classList.remove("hidden") : groupBadal.classList.add("hidden");

            sliderMiqdor.min = cur.minM;
            sliderMiqdor.max = cur.maxM;
            sliderMiqdor.value = cur.defM;
            displayMiqdor.value = cur.defM.toLocaleString('uz-UZ');
            minMiqdor.innerText = `${(cur.minM / 1000000).toLocaleString()} mln so'mdan`;
            maxMiqdor.innerText = `${(cur.maxM / 1000000).toLocaleString()} mln so'mgacha`;

            sliderMuddat.min = cur.minMonth;
            sliderMuddat.max = cur.maxMonth;
            sliderMuddat.value = cur.defMonth;
            valMuddat.innerText = cur.defMonth;
            minMuddat.innerText = `${cur.minMonth} oydan`;
            maxMuddat.innerText = `${cur.maxMonth} oygacha`;

            valFoiz.innerText = cur.interest;

        } else {
            subTabsContainer.classList.add("hidden");
            groupBadal.classList.add("hidden");
            groupFoiz.classList.add("hidden");
            resGroupJami.classList.remove("hidden");
            resBigTitleBlock.classList.add("hidden");
            resLabelOylik.innerText = "Omonat daromadi";
            btnMainAction.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Omonat ochish`;
            btnSubAction.classList.add("hidden");
            disclaimerText.classList.add("hidden");
            labelMiqdor.innerText = "Omonat miqdori";
            labelMuddat.innerText = "Muddati";

            const cur = config.omonat;
            sliderMiqdor.min = cur.minM;
            sliderMiqdor.max = cur.maxM;
            sliderMiqdor.value = cur.defM;
            displayMiqdor.value = cur.defM.toLocaleString('uz-UZ');
            minMiqdor.innerText = `${(cur.minM / 1000000).toLocaleString()} mln so'mdan`;
            maxMiqdor.innerText = `${(cur.maxM / 1000000).toLocaleString()} mln so'mgacha`;

            sliderMuddat.min = cur.minMonth;
            sliderMuddat.max = cur.maxMonth;
            sliderMuddat.value = cur.defMonth;
            valMuddat.innerText = cur.defMonth;
            minMuddat.innerText = `${cur.minMonth} oydan`;
            maxMuddat.innerText = `${cur.maxMonth} oygacha`;
        }

        calculate();
    }

    mainToggleBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            mainToggleBtns.forEach(b => b.classList.remove("active"));
            e.currentTarget.classList.add("active");
            activeType = e.currentTarget.dataset.type;
            initUI();
        });
    });

    subTabs.forEach(tab => {
        tab.addEventListener("click", (e) => {
            subTabs.forEach(t => t.classList.remove("active"));
            e.currentTarget.classList.add("active");
            activeSub = e.currentTarget.dataset.sub;
            initUI();
        });
    });

    sliderMiqdor.addEventListener("input", (e) => {
        displayMiqdor.value = parseInt(e.target.value).toLocaleString('uz-UZ');
        calculate();
    });

    sliderMuddat.addEventListener("input", (e) => {
        valMuddat.innerText = e.target.value;
        calculate();
    });

    sliderBadal.addEventListener("input", (e) => {
        valBadal.innerText = e.target.value;
        calculate();
    });

    displayMiqdor.addEventListener("input", (e) => {
        const raw = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '');
        const num = parseInt(raw) || 0;
        const clamped = Math.max(parseInt(sliderMiqdor.min), Math.min(parseInt(sliderMiqdor.max), num));
        sliderMiqdor.value = clamped;
        calculate();
    });

    initUI();
});