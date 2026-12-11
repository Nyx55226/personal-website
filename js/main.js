// =========================================================
// main.js — le animazioni del sito
// Lo usano tutte e due le pagine.
// =========================================================

const radice = document.documentElement; // il tag <html>

// Vero quando si usa la versione desktop: PC e tablet in orizzontale.
// Deve essere uguale alla regola della sezione DESKTOP in css/style.css.
const desktop = window.matchMedia("(orientation: landscape) and (min-width: 900px) and (min-height: 500px)");

// La parte che cambia tra Home e Progetti
function paginaAttuale() {
    return document.querySelector(".pagina");
}


// ---------- 1. Cambio pagina ----------
// I link con la classe "cambia-pagina":
// - sul TELEFONO fanno sparire la pagina e poi aprono quella nuova;
// - sul DESKTOP cambiano solo la parte di destra: la colonna di
//   sinistra (avatar, nome, GitHub) resta ferma dov'è.

document.addEventListener("click", function (evento) {
    const link = evento.target.closest(".cambia-pagina");
    if (!link) return;

    // Ctrl+click / click centrale: lascio fare al browser (nuova scheda)
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.button !== 0) return;

    evento.preventDefault();

    if (desktop.matches) {
        cambiaParteDestra(link.href, true);
        return;
    }

    paginaAttuale().classList.add("in-uscita");

    // Se sto tornando alla home, le dico di non rifare l'intro
    if (link.getAttribute("href") === "index.php") {
        sessionStorage.setItem("saltaIntro", "si");
    }

    setTimeout(function () {
        window.location.href = link.href;
    }, 300); // stessa durata dell'animazione "esci" nel CSS
});

// Pagine già scaricate: le tengo in memoria, così passare di nuovo
// da una all'altra non le riscarica dal server.
const pagineScaricate = new Map();

async function scaricaPagina(indirizzo) {
    if (!pagineScaricate.has(indirizzo)) {
        const risposta = await fetch(indirizzo);
        if (!risposta.ok) throw new Error("pagina non trovata");
        pagineScaricate.set(indirizzo, await risposta.text());
    }
    return pagineScaricate.get(indirizzo);
}

// Solo desktop: scarico l'altra pagina e ne prendo solo il contenuto di destra
async function cambiaParteDestra(indirizzo, aggiungiAllaCronologia) {
    const vecchia = paginaAttuale();
    vecchia.classList.add("in-uscita");

    try {
        const [html] = await Promise.all([
            scaricaPagina(indirizzo),
            aspetta(300), // lascio finire l'animazione di uscita
        ]);

        const documento = new DOMParser().parseFromString(html, "text/html");
        const nuova = documento.querySelector(".pagina");

        vecchia.replaceWith(nuova); // la nuova parte entra con l'animazione "entra"
        document.title = documento.title;
        adattaStack(); // se è arrivata la home, sistemo il box Stack Tecnologico

        if (aggiungiAllaCronologia) {
            history.pushState(null, "", indirizzo);
        }
        window.scrollTo(0, 0);
    } catch (errore) {
        // Se qualcosa va storto (es. sito aperto senza server) apro la pagina normalmente
        window.location.href = indirizzo;
    }
}

// Tasti "indietro" e "avanti" del browser dopo un cambio su desktop
window.addEventListener("popstate", function () {
    if (desktop.matches) {
        cambiaParteDestra(window.location.href, false);
    } else {
        window.location.reload();
    }
});

// Se torni indietro con il tasto "indietro" del browser,
// la pagina potrebbe essere ancora nascosta: la rimostro.
window.addEventListener("pageshow", function () {
    paginaAttuale().classList.remove("in-uscita");
});


// ---------- 2. Ricerca nella pagina Progetti ----------
// Mentre scrivi, nasconde i progetti che non contengono il testo cercato
// (nel nome, nella tecnologia o nella descrizione).
// Funziona anche quando la pagina Progetti arriva col cambio su desktop.

document.addEventListener("input", function (evento) {
    if (evento.target.id !== "cerca-progetti") return;

    const cercato = evento.target.value.trim().toLowerCase();
    let trovatiInTotale = 0;

    // Ogni gruppo ("Progetto corrente", "I miei progetti") va controllato a parte
    document.querySelectorAll(".gruppo-progetti").forEach(function (gruppo) {
        let trovatiNelGruppo = 0;

        gruppo.querySelectorAll(".progetto").forEach(function (progetto) {
            const testo = progetto.textContent.toLowerCase();
            const corrisponde = testo.includes(cercato);

            progetto.hidden = !corrisponde;
            if (corrisponde) trovatiNelGruppo++;
        });

        // Se nel gruppo non è rimasto niente, nascondo anche il suo titolo
        gruppo.hidden = trovatiNelGruppo === 0;
        trovatiInTotale += trovatiNelGruppo;
    });

    // Messaggio "Nessun progetto trovato"
    document.querySelector(".nessun-risultato").hidden = trovatiInTotale > 0;
});


// ---------- 3. Intro della home ----------
// Parte solo se nel <head> della home è stata aggiunta la classe "intro".
// Sul telefono usa il nome in alto, su desktop la colonna di sinistra.

if (radice.classList.contains("intro")) {
    avviaIntro();
}

async function avviaIntro() {
    // Salto l'intro se chi visita ha chiesto meno animazioni nelle impostazioni
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        chiudiIntro();
        return;
    }

    const suDesktop = desktop.matches;

    // Aspetto che i font siano caricati, poi lascio l'intro visibile un attimo
    await document.fonts.ready;
    await aspetta(suDesktop ? 1600 : 2300);

    // I pezzi che si spostano dalla posizione dell'intro a quella finale
    const contenitore = document.querySelector(suDesktop ? ".profilo" : ".intestazione");
    const pezzi = [".saluto", ".nome", ".in-arte", ".nyx", ".avatar"].map(function (classe) {
        return contenitore.querySelector(classe);
    });

    // Tecnica "FLIP":
    // 1) guardo dove sono i pezzi adesso
    const posizioniPrima = pezzi.map(function (pezzo) {
        return pezzo.getBoundingClientRect();
    });

    // 2) passo al layout finale
    chiudiIntro();

    // 3) guardo dove sono finiti
    const posizioniDopo = pezzi.map(function (pezzo) {
        return pezzo.getBoundingClientRect();
    });

    // 4) li riporto per un istante dov'erano e li faccio scivolare a destinazione
    pezzi.forEach(function (pezzo, i) {
        const prima = posizioniPrima[i];
        const dopo = posizioniDopo[i];

        const spostamentoX = prima.left - dopo.left;
        const spostamentoY = prima.top - dopo.top;
        const scala = prima.width / dopo.width;

        pezzo.animate(
            [
                { transformOrigin: "top left", transform: `translate(${spostamentoX}px, ${spostamentoY}px) scale(${scala})` },
                { transformOrigin: "top left", transform: "none" },
            ],
            { duration: 900, easing: "cubic-bezier(0.65, 0, 0.35, 1)" }
        );
    });

    // Il resto della pagina compare mentre i pezzi finiscono di spostarsi
    document.querySelector(".resto").animate(
        [
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "none" },
        ],
        { duration: 600, delay: 600, easing: "ease", fill: "backwards" }
    );

    // Su desktop compaiono anche il bottone GitHub e la linea verticale
    if (suDesktop) {
        document.querySelector(".profilo-github").animate(
            [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
            { duration: 500, delay: 700, easing: "ease", fill: "backwards" }
        );
    }
}

function chiudiIntro() {
    paginaAttuale().style.animation = "none"; // evita che riparta la dissolvenza della pagina
    radice.classList.remove("intro");
    adattaStack(); // ora il box Stack è visibile e si può misurare
}


// ---------- 4. Box "Stack Tecnologico" (solo desktop) ----------
// Il box ha una grandezza MINIMA (larghezza --stack-min nel CSS e
// altezza della card "Progetto Corrente"). Se aggiungi tecnologie
// e non ci stanno più:
//   1) prima si allarga verso destra, finché c'è spazio;
//   2) poi, se ancora non bastasse, cresce in altezza (lo fa il CSS da solo).

function adattaStack() {
    const box = document.querySelector(".stack-box");
    if (!box) return; // non sono nella home

    // Sul telefono e sul tablet in verticale il box resta com'era
    if (!desktop.matches) {
        box.style.removeProperty("--stack-larghezza");
        box.style.removeProperty("--stack-testo");
        box.style.minHeight = "";
        return;
    }

    const resto = box.closest(".resto");
    if (!resto || resto.offsetWidth === 0) return; // nascosto (es. durante l'intro)

    const rem = parseFloat(getComputedStyle(radice).fontSize);
    const larghezzaMinima = parseFloat(getComputedStyle(box.closest(".stack")).getPropertyValue("--stack-min")) * rem;

    // Card e Stack sono uno accanto all'altro? (sugli schermi stretti lo Stack va sotto)
    const affiancati = getComputedStyle(resto).gridTemplateColumns.split(" ").length > 1;
    const card = resto.querySelector(".sezione .progetto");

    // Spazio massimo: tutta la larghezza, meno la card e lo spazio tra le due colonne
    const larghezzaMassima = Math.max(
        larghezzaMinima,
        affiancati ? resto.clientWidth - 45.6 * rem - parseFloat(getComputedStyle(resto).columnGap) : resto.clientWidth
    );

    // Altezza da non superare: quella della card (se sono affiancati)
    const altezzaMassima = affiancati && card ? card.offsetHeight : 0;

    // Misuro quanto sarebbe alto il box con una certa larghezza
    box.classList.add("in-misura");
    function altezzaCon(larghezza) {
        box.style.setProperty("--stack-larghezza", larghezza + "px");
        return box.offsetHeight;
    }

    let larghezza;
    if (!affiancati) {
        // Schermo stretto: lo Stack è sotto la card ed è largo come lei
        larghezza = card ? Math.max(larghezzaMinima, card.offsetWidth) : larghezzaMinima;
    } else if (altezzaCon(larghezzaMinima) <= altezzaMassima) {
        // Ci sta già con la larghezza minima
        larghezza = larghezzaMinima;
    } else if (altezzaCon(larghezzaMassima) > altezzaMassima) {
        // Non ci sta nemmeno allargandolo al massimo: largo al massimo, poi cresce in altezza
        larghezza = larghezzaMassima;
    } else {
        // Cerco la larghezza più piccola con cui ci sta (ricerca "a metà")
        let piccola = larghezzaMinima;
        let grande = larghezzaMassima;
        while (grande - piccola > 2) {
            const meta = (piccola + grande) / 2;
            if (altezzaCon(meta) <= altezzaMassima) grande = meta;
            else piccola = meta;
        }
        larghezza = grande;
    }

    box.style.setProperty("--stack-larghezza", Math.ceil(larghezza) + "px");
    box.classList.remove("in-misura");

    // Altezza minima: quella della card (se le tecnologie sono di più, cresce da solo)
    box.style.minHeight = card ? card.offsetHeight + "px" : "";

    // Grandezza del testo: la più grande (tra 0.8rem e 1.35rem) con cui
    // tutti i nomi stanno su una riga dentro la loro casella.
    // Ricerca "a metà": bastano pochi tentativi invece di provarle tutte.
    const voci = Array.from(box.children);
    function testoCiSta(dimensione) {
        box.style.setProperty("--stack-testo", dimensione + "px");
        return voci.every(function (voce) {
            return voce.scrollWidth <= voce.clientWidth;
        });
    }

    let testo;
    if (testoCiSta(1.35 * rem)) {
        testo = 1.35 * rem;
    } else {
        let piccolo = 0.8 * rem;
        let grande = 1.35 * rem;
        while (grande - piccolo > 0.5) {
            const meta = (piccolo + grande) / 2;
            if (testoCiSta(meta)) piccolo = meta;
            else grande = meta;
        }
        testo = piccolo;
    }
    box.style.setProperty("--stack-testo", testo + "px");
}

// Al primo caricamento (quando i font sono pronti) e quando cambia la finestra.
// Mentre ridimensioni, il browser lancia "resize" decine di volte al secondo:
// ricalcolo al massimo una volta per fotogramma.
document.fonts.ready.then(adattaStack);

let ricalcoloInAttesa = false;
window.addEventListener("resize", function () {
    if (ricalcoloInAttesa) return;
    ricalcoloInAttesa = true;
    requestAnimationFrame(function () {
        ricalcoloInAttesa = false;
        adattaStack();
    });
});

// Piccolo aiuto: aspetta un certo numero di millisecondi
function aspetta(millisecondi) {
    return new Promise(function (fine) {
        setTimeout(fine, millisecondi);
    });
}
