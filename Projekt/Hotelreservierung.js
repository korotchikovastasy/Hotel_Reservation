
   /*BASIS: SPEICHERN & LADEN (localStorage)*/
if (
    window.location.pathname.includes("Hotelreservierung-1.html") &&
    performance.navigation.type === 1
) {
    localStorage.clear();
}

function saveField(id) {

    const el = document.getElementById(id);
    if (!el) return;

    if (el.type === "checkbox") {
        localStorage.setItem(id, el.checked);
    } else if (el.type === "radio") {
        if (el.checked) {
            localStorage.setItem(el.name, el.value);
        }
    } else {
        localStorage.setItem(id, el.value);
    }
}

function loadField(id) {
    const el = document.getElementById(id);
    if (!el) return;

    const value = localStorage.getItem(id);
    if (value === null) return;

    if (el.type === "checkbox") {
        el.checked = value === "true";
    } else {
        el.value = value;
    }
}

/* SEITE 1 – NÄCHTE + PREIS */

function calculateNights() {
    const anreise = document.getElementById("Anreise")?.value;
    const abreise = document.getElementById("Abreise")?.value;
    if (!anreise || !abreise) return;

    const start = new Date(anreise);
    const end = new Date(abreise);

    if (end <= start) {
        alert("Abreise muss nach der Anreise liegen.");
        return;
    }

    const nights = Math.round((end - start) / (1000 * 60 * 60 * 24));

    localStorage.setItem("naechte", nights);

    const out = document.getElementById("nightsCount");
    if (out) {
        out.textContent = nights === 1 ? "1 Nacht" : nights + " Nächte";
    }

    calculatePrice();
}

function calculatePrice() {
    let nights = Number(localStorage.getItem("naechte"));
    if (!nights || nights < 1) {
        nights = 1;
 }
    const adults = Number(document.getElementById("erwachsene")?.value) || 0;
    const children = Number(document.getElementById("kinder")?.value) || 0;

    const roomPrice = Number(document.getElementById("roomType")?.value) || 0;
    const roomCount = Number(document.getElementById("roomCount")?.value) || 1;

    let total = nights * roomPrice * roomCount;


    const breakfastAdultsChecked = document.getElementById("breakfastAdults")?.checked;
const breakfastChildrenChecked = document.getElementById("breakfastChildren")?.checked;



    if (document.getElementById("breakfastAdults")?.checked) {
        total += adults * 13 * nights;
    }

    if (document.getElementById("breakfastChildren")?.checked) {
        total += children * 8 * nights;

    }
    localStorage.setItem("preis", total.toFixed(2));
    localStorage.setItem("breakfastAdults", breakfastAdultsChecked);
localStorage.setItem("breakfastChildren", breakfastChildrenChecked);

    console.log(
        `PREIS: ${total} € | Nächte: ${nights} | Erw: ${adults} | Kinder: ${children}`
    );

    const roomSelect = document.getElementById("roomType");

    if (roomSelect && roomSelect.value) {
        const roomName =
            roomSelect.options[roomSelect.selectedIndex].dataset.name;

        localStorage.setItem("roomName", roomName);
        localStorage.setItem("roomCount", document.getElementById("roomCount").value);
    }


}

function enablePriceAutoUpdate() {
    const ids = [
        "erwachsene", "kinder",
        "roomCount", "roomType",
        "breakfastAdults", "breakfastChildren"
    ];

    ids.forEach(id => {
        document.getElementById(id)?.addEventListener("change", calculatePrice);
    });
}

let breakfastAdults = localStorage.getItem("breakfastAdults");
let breakfastChildren = localStorage.getItem("breakfastChildren");

let adultsElement = document.getElementById("sum_breakfastAdults");
let childrenElement = document.getElementById("sum_breakfastChildren");

if (adultsElement !== null) {

    if (breakfastAdults === "true") {
        adultsElement.textContent = "Ja";
    } else {
        adultsElement.textContent = "Nein";
    }
}

if (childrenElement !== null) {

    if (breakfastChildren === "true") {
        childrenElement.textContent = "Ja";
    } else {
        childrenElement.textContent = "Nein";
    }
}

function goFromPage1() {
    [
        "ziel", "Anreise", "Abreise", "zeit",
        "erwachsene", "kinder", "roomCount", "roomType",
        "breakfastAdults", "breakfastChildren"
    ].forEach(saveField);

    window.location.href = "Hotelreservierung-2.html";
}
/* SEITE 2 – PERSONENDATEN */

function goToPayment() {
    const required = ["vorname", "nachname", "staat", "telefon", "email"];
    for (let id of required) {
        if (!document.getElementById(id).value) {
            alert("Bitte alle Pflichtfelder ausfüllen.");
            return;
        }
    }

    if (!document.getElementById("agb").checked) {
        alert("Bitte AGB akzeptieren.");
        return;
    }

    document.querySelectorAll("input, textarea, select").forEach(el => {
        if (el.type === "radio") {
            if (el.checked) localStorage.setItem(el.name, el.value);
        } else {
            saveField(el.id);
        }
    });

    window.location.href = "Hotelreservierung-3.html";
}

/* SEITE 3 – ZAHLUNG */

function goToSummary() {
    const required = ["kontoinhaber", "kartennummer", "ablaufdatum"];
    for (let id of required) {
        if (!document.getElementById(id)?.value) {
            alert("Bitte alle Zahlungsdaten ausfüllen.");
            return;
        }
    }

    document.querySelectorAll("input, select").forEach(el => {
        if (el.type === "radio") {
            if (el.checked) localStorage.setItem(el.name, el.value);
        } else {
            saveField(el.id);
        }
    });

    window.location.href = "Hotelreservierung-4.html";
}

/*SEITE 4 – ZUSAMMENFASSUNG */

function loadSummary() {
    const fields = [
        "ziel", "Anreise", "Abreise", "nightsCount", "zeit",
        "erwachsene", "kinder", "roomType", "roomCount",
        "vorname", "nachname", "geburtsort", "staat", "strasse", "hausnummer", "plz", "stadt", "land", "beruf", "telefon", "email", "ewsletter", "agb", "experience", "kommentar",
        "gender", "reason",
        "zahlart", "kartentyp", "kontoinhaber", "kartennummer", "ablaufdatum", "preis",
    ];

    fields.forEach(key => {
        const el = document.getElementById("sum_" + key);
        if (el) {
            el.textContent = localStorage.getItem(key) || "-";
        }
// Bewertung (range)
const ratingEl = document.getElementById("sum_range");
if (ratingEl) {
    const value = localStorage.getItem("range");
    ratingEl.textContent = value !== null ? value: "-";
}
// Newsletter
const newsEl = document.getElementById("sum_newsletter");
if (newsEl) {
    newsEl.textContent =
        localStorage.getItem("newsletter") === "true"
            ? "Ja"
            : "Nein";
}

    });
    
const roomEl = document.getElementById("sum_roomType");
if (roomEl) {
    const name = localStorage.getItem("roomName");
    const count = localStorage.getItem("roomCount");

    if (name && count) {
        roomEl.textContent = count + " × " + name;
    } else {
        roomEl.textContent = "-";
    }
}


    const nightsEl = document.getElementById("sum_naechte");
    if (nightsEl) {
        nightsEl.textContent = localStorage.getItem("naechte") || "0";
    }


    const priceEl = document.getElementById("sum_preis");
    if (priceEl) {
        priceEl.textContent = localStorage.getItem("preis") || "€";
    }
}


function goBack() {
    window.history.back();
}

/*DOMContentLoaded*/

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("input, select, textarea").forEach(el => {
        if (el.id) loadField(el.id);
    });

    document.getElementById("Anreise")?.addEventListener("change", calculateNights);
    document.getElementById("Abreise")?.addEventListener("change", calculateNights);

    enablePriceAutoUpdate();

   calculateNights();
    
    if (document.getElementById("sum_preis")) {
        loadSummary();

    }
});