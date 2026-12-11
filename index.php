<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="assets/logo.svg">
    <link rel="prefetch" href="progetti.php">
    <title>Emanuele Ferrara · Nyx</title>

    <!-- Font da Google: Space Grotesk (medium e bold) e Inter (regular) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">

    <!-- Tutto lo stile è in questo file -->
    <link rel="stylesheet" href="css/style.css">

    <!-- Preparo l'intro animata prima che la pagina si veda.
         Parte ogni volta che apri o ricarichi la home,
         tranne quando torni dalla pagina Progetti con il tasto home. -->
    <script>
        if (sessionStorage.getItem("saltaIntro")) {
            sessionStorage.removeItem("saltaIntro");
        } else {
            document.documentElement.classList.add("intro");
        }
    </script>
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
<main class="pagina" data-pagina="home">

    <!-- ===== SOLO TELEFONO: nome a sinistra, avatar a destra ===== -->
    <header class="intestazione">

        <div class="intestazione-testo">
            <p class="saluto">Ciao, sono</p>

            <h1 class="nome">Emanuele<br>Ferrara</h1>

            <p class="soprannome">
                <span class="in-arte">in arte</span>
                <span class="nyx">Nyx</span>
            </p>
        </div>

        <!-- IMMAGINE: il tuo avatar -> assets/avatar.png -->
        <img class="avatar" src="assets/avatar.png" alt="Avatar di Nyx">

    </header>


    <!-- Tutto quello che c'è qui sotto appare dopo l'intro -->
    <div class="resto">

        <!-- ===== Ruolo ===== -->
        <div class="ruolo">
            <p>Game Developer</p>
            <hr class="linea">
        </div>

        <!-- ===== Chi sono ===== -->
        <p class="descrizione">
            Mi chiamo Emanuele Ferrara, studio Informatica all'Università e lavoro come
            Database Engineer e full-stack developer presso un'azienda di sviluppo web.
            Mi sto specializzando nello sviluppo di videogiochi tripla A, alla narrazione
            videoludica e all'ottimizzazione del software.
        </p>

        <!-- ===== Bottoni ===== -->
        <div class="bottoni">
            <a class="bottone-principale cambia-pagina" href="progetti.php">Vedi progetti</a>

            <!-- Solo telefono (su desktop GitHub è nella colonna di sinistra).
                 Cambia l'indirizzo con il link al tuo profilo GitHub -->
            <a class="bottone-icona" href="https://github.com/Nyx55226" target="_blank" rel="noopener" aria-label="Il mio GitHub">
                <img src="assets/icon/github.svg" alt="">
            </a>
        </div>

        <!-- ===== Progetto a cui sto lavorando ora ===== -->
        <section class="sezione">
            <h2 class="sezione-titolo">Progetto Corrente</h2>

            <article class="progetto con-link">
                <div class="progetto-testata">
                    <!-- IMMAGINE: copertina del progetto -> assets/copertina-kingdom-of-bones.png (quadrata, il CSS arrotonda gli angoli) -->
                    <img class="progetto-immagine" src="assets/copertina-kingdom-of-bones.png" alt="Kingdom of Bones">

                    <div>
                        <h3 class="progetto-nome">Kingdom of Bones</h3>
                        <p class="progetto-tecnologia">Unreal Engine</p>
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

        <!-- ===== Stack tecnologico =====
             Per aggiungere una tecnologia copia una riga <li> e cambia il nome. -->
        <section class="stack">
            <h2 class="sezione-titolo">Stack Tecnologico</h2>

            <ul class="stack-box">
                <li class="stack-voce">Unreal Engine</li>
                <li class="stack-voce">C/C++</li>
                <li class="stack-voce">Flutter</li>
                <li class="stack-voce">Assembly arm</li>
                <li class="stack-voce">Laravel</li>
                <li class="stack-voce">PHP</li>
                <li class="stack-voce">Quarkus</li>
                <li class="stack-voce">Level designer</li>
                <li class="stack-voce">React</li>
            </ul>
        </section>

    </div>

</main>

<script src="js/main.js"></script>
</body>
</html>
