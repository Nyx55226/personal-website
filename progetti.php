<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="assets/logo.svg">
    <title>I miei progetti · Nyx</title>

    <!-- Font da Google: Space Grotesk (medium e bold) e Inter (regular) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<!-- ===== SOLO DESKTOP: colonna di sinistra =====
     Resta sempre ferma: quando passi tra Home e Progetti cambia solo
     la parte di destra. È uguale in index.php e progetti.php:
     se modifichi qualcosa qui, fallo anche nell'altro file. -->
<aside class="profilo">
    <!-- Si vede solo nella pagina Progetti -->
    <p class="profilo-titolo">I miei progetti</p>

    <div class="profilo-corpo">
        <!-- IMMAGINE: il tuo avatar -> assets/avatar.png -->
        <img class="avatar" src="assets/avatar.png" alt="Avatar di Nyx">

        <p class="saluto">Ciao, sono</p>
        <p class="nome">Emanuele<br>Ferrara</p>
        <p class="in-arte">in arte</p>
        <p class="nyx">Nyx</p>

        <!-- Cambia l'indirizzo con il link al tuo profilo GitHub -->
        <a class="bottone-icona profilo-github" href="https://github.com/Nyx55226" target="_blank" rel="noopener" aria-label="Il mio GitHub">
            <img src="assets/icon/github.svg" alt="">
        </a>
    </div>
</aside>


<!-- ===== Il contenuto della pagina =====
     Su telefono è tutta la pagina; su desktop è la parte di destra. -->
<main class="pagina" data-pagina="progetti">

    <!-- ===== Barra in alto: profilo a sinistra, tasto home a destra =====
         Su desktop si vede solo il tasto home, accanto alla ricerca. -->
    <nav class="barra-progetti">
        <div class="profilo-mini">
            <!-- IMMAGINE: il tuo avatar -> assets/avatar.png (il CSS lo fa tondo) -->
            <img src="assets/avatar.png" alt="">
            <span>Nyx</span>
        </div>

        <a class="bottone-icona cambia-pagina" href="index.php" aria-label="Torna alla home">
            <!-- IMMAGINE: icona home -> assets/icon/home.svg -->
            <img src="assets/icon/home.svg" alt="">
        </a>
    </nav>


    <!-- ===== Titolo (solo telefono: su desktop è in cima alla colonna di sinistra) ===== -->
    <h1 class="titolo-pagina">I miei progetti</h1>


    <!-- ===== Ricerca =====
         Mentre scrivi, il file js/main.js nasconde i progetti che non c'entrano.
         Cerca nel nome, nella tecnologia e nella descrizione. -->
    <label class="ricerca">
        <!-- IMMAGINE: icona lente -> assets/icon/search.svg -->
        <img src="assets/icon/search.svg" alt="">
        <input type="search" id="cerca-progetti" placeholder="Cerca tra i progetti" autocomplete="off">
    </label>

    <!-- Compare solo se la ricerca non trova niente -->
    <p class="nessun-risultato" hidden>Nessun progetto trovato.</p>


    <!-- ===== Progetto corrente ===== -->
    <section class="gruppo-progetti">
        <h2 class="sezione-titolo">Progetto corrente</h2>

        <article class="progetto con-link">
            <div class="progetto-testata">
                <!-- IMMAGINE: copertina -> assets/copertina-kingdom-of-bones.png (quadrata, il CSS arrotonda gli angoli) -->
                <img class="progetto-immagine" src="assets/copertina-kingdom-of-bones.png" alt="Kingdom of Bones">

                <div>
                    <h3 class="progetto-nome">Kingdom of Bones</h3>
                    <p class="progetto-tecnologia">Unreal Engine</p>
                    <p class="progetto-stato">In sviluppo</p>
                </div>
            </div>

            <p class="progetto-descrizione">
                Un reame dimenticato, un'orda di scheletri e un dungeon che nasconde la verità.
                Esplora, combatti e libera il reame dal passato in questo RPG top-down,
                da solo o in cooperativa.
            </p>

            <!-- Metti qui il link al progetto -->
            <a class="bottone-icona progetto-link" href="#" target="_blank" rel="noopener" aria-label="Apri Kingdom of Bones">
                <!-- IMMAGINE: icona link -> assets/icon/link.svg -->
                <img src="assets/icon/link.svg" alt="">
            </a>
        </article>
    </section>


    <!-- ===== Tutti i miei progetti =====
         Su telefono si scorrono in orizzontale col dito,
         su desktop sono una griglia a due colonne.
         Per aggiungere un progetto copia tutto un blocco <article> ... </article>
         dentro "carosello" e cambia testi, immagine e link. -->
    <section class="gruppo-progetti">
        <h2 class="sezione-titolo">I miei progetti</h2>

        <div class="carosello">

            <!-- ---------- Progetto 1 ---------- -->
            <article class="progetto con-link">
                <div class="progetto-testata">
                    <!-- IMMAGINE: copertina -> assets/copertina-kingdom-of-bones.png -->
                    <img class="progetto-immagine" src="assets/copertina-kingdom-of-bones.png" alt="Kingdom of Bones">

                    <div>
                        <h3 class="progetto-nome">Kingdom of Bones</h3>
                        <p class="progetto-tecnologia">Unreal Engine</p>
                        <p class="progetto-stato">In sviluppo</p>
                    </div>
                </div>

                <p class="progetto-descrizione">
                    Un reame dimenticato, un'orda di scheletri e un dungeon che nasconde la verità.
                    Esplora, combatti e libera il reame dal passato in questo RPG top-down,
                    da solo o in cooperativa.
                </p>

                <a class="bottone-icona progetto-link" href="#" target="_blank" rel="noopener" aria-label="Apri Kingdom of Bones">
                    <!-- IMMAGINE: icona link -> assets/icon/link.svg -->
                    <img src="assets/icon/link.svg" alt="">
                </a>
            </article>

            <!-- ---------- Progetto 2 ---------- -->
            <article class="progetto con-link">
                <div class="progetto-testata">
                    <!-- IMMAGINE: copertina -> assets/copertina-kingdom-of-bones.png -->
                    <img class="progetto-immagine" src="assets/copertina-kingdom-of-bones.png" alt="Kingdom of Bones">

                    <div>
                        <h3 class="progetto-nome">Kingdom of Bones</h3>
                        <p class="progetto-tecnologia">Unreal Engine</p>
                        <p class="progetto-stato">In sviluppo</p>
                    </div>
                </div>

                <p class="progetto-descrizione">
                    Un reame dimenticato, un'orda di scheletri e un dungeon che nasconde la verità.
                    Esplora, combatti e libera il reame dal passato in questo RPG top-down,
                    da solo o in cooperativa.
                </p>

                <a class="bottone-icona progetto-link" href="#" target="_blank" rel="noopener" aria-label="Apri Kingdom of Bones">
                    <!-- IMMAGINE: icona link -> assets/icon/link.svg -->
                    <img src="assets/icon/link.svg" alt="">
                </a>
            </article>

            <!-- ---------- Progetto 3 ---------- -->
            <article class="progetto con-link">
                <div class="progetto-testata">
                    <!-- IMMAGINE: copertina -> assets/copertina-kingdom-of-bones.png -->
                    <img class="progetto-immagine" src="assets/copertina-kingdom-of-bones.png" alt="Kingdom of Bones">

                    <div>
                        <h3 class="progetto-nome">Kingdom of Bones</h3>
                        <p class="progetto-tecnologia">Unreal Engine</p>
                        <p class="progetto-stato">In sviluppo</p>
                    </div>
                </div>

                <p class="progetto-descrizione">
                    Un reame dimenticato, un'orda di scheletri e un dungeon che nasconde la verità.
                    Esplora, combatti e libera il reame dal passato in questo RPG top-down,
                    da solo o in cooperativa.
                </p>

                <a class="bottone-icona progetto-link" href="#" target="_blank" rel="noopener" aria-label="Apri Kingdom of Bones">
                    <!-- IMMAGINE: icona link -> assets/icon/link.svg -->
                    <img src="assets/icon/link.svg" alt="">
                </a>
            </article>

            <!-- ---------- Progetto 4 ---------- -->
            <article class="progetto con-link">
                <div class="progetto-testata">
                    <!-- IMMAGINE: copertina -> assets/copertina-kingdom-of-bones.png -->
                    <img class="progetto-immagine" src="assets/copertina-kingdom-of-bones.png" alt="Kingdom of Bones">

                    <div>
                        <h3 class="progetto-nome">Kingdom of Bones</h3>
                        <p class="progetto-tecnologia">Unreal Engine</p>
                        <p class="progetto-stato">In sviluppo</p>
                    </div>
                </div>

                <p class="progetto-descrizione">
                    Un reame dimenticato, un'orda di scheletri e un dungeon che nasconde la verità.
                    Esplora, combatti e libera il reame dal passato in questo RPG top-down,
                    da solo o in cooperativa.
                </p>

                <a class="bottone-icona progetto-link" href="#" target="_blank" rel="noopener" aria-label="Apri Kingdom of Bones">
                    <!-- IMMAGINE: icona link -> assets/icon/link.svg -->
                    <img src="assets/icon/link.svg" alt="">
                </a>
            </article>

        </div>
    </section>

</main>

<script src="js/main.js"></script>
</body>
</html>
