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

// Solo desktop: scarico l'altra pagina e ne prendo solo il contenuto di destra
async function cambiaParteDestra(indirizzo, aggiungiAllaCronologia) {
    const vecchia = paginaAttuale();
    vecchia.classList.add("in-uscita");

    try {
        const [risposta] = await Promise.all([
            fetch(indirizzo),
            aspetta(300), // lascio finire l'animazione di uscita
        ]);
        if (!risposta.ok) throw new Error("pagina non trovata");

        const html = await risposta.text();
        const documento = new DOMParser().parseFromString(html, "text/html");
        const nuova = documento.querySelector(".pagina");

        vecchia.replaceWith(nuova); // la nuova parte entra con l'animazione "entra"
        document.title = documento.title;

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
            [{ opacity: 0 }, { opacity: 1 }],
            { duration: 500, delay: 700, easing: "ease", fill: "backwards" }
        );
    }
}

function chiudiIntro() {
    paginaAttuale().style.animation = "none"; // evita che riparta la dissolvenza della pagina
    radice.classList.remove("intro");
}

// Piccolo aiuto: aspetta un certo numero di millisecondi
function aspetta(millisecondi) {
    return new Promise(function (fine) {
        setTimeout(fine, millisecondi);
    });
}
