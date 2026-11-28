# Portfolio — Filippo Barbagelata

Portfolio statico bilingue (**Italiano / Inglese**) di Ingegneria Meccanica, progettato per la pubblicazione gratuita su **GitHub Pages** senza dipendenze esterne né passaggi di build.

## Struttura del progetto

- `index.html` — Homepage bilingue (`IT | EN`) con Hero, Tesi in evidenza, Esperienze, Galleria Progetti a doppio filtro (Ambito + Accademici/Hobbistici), Sezione Certificazioni & Lingue, Percorso & Competenze, Contatti.
- `project.html` — Pagina dinamica dei 16 Case Study completi (13 Accademici + 3 Hobbistici: 4 card KPI, narrativa strutturata, griglie immagini ad alta risoluzione con lightbox zoom, link diretti ai PDF delle relazioni tecniche, sidebar metadati e indice).
- `cv.html` — Versione web-safe del CV (IT/EN) priva di telefono e indirizzo di casa, pronta per `Stampa / Salva PDF`.
- `en/index.html` — Redirect diretto alla versione inglese (`tuosito.github.io/en/`) comodo per candidature internazionali e PhD.
- `assets/js/portfolio-data.js` — **Unico file dati** con tutti i testi IT/EN, esperienze, progetti, certificazioni, relazioni PDF e competenze.
- `assets/css/style.css` — Foglio di stile custom responsivo (tema chiaro e scuro).
- `assets/cv/` — CV PDF scaricabili in italiano (`CV_Filippo_Barbagelata_IT.pdf`) e inglese (`CV_Filippo_Barbagelata_EN.pdf`). Per aggiornarli in futuro basta sovrascrivere i due file mantenendo lo stesso nome.
- `assets/reports/` — 15 relazioni tecniche e tesi originali in PDF ottimizzati per il web, apribili direttamente da ogni pagina progetto.
- `assets/img/` & `assets/certs/` — Fotografie reali, grafici MATLAB/FEM, render CAD originali e certificati PDF ufficiali SolidWorks (CSWA, CSWA-S, CSWA-AM) e MathWorks.

## Come aggiornare i contenuti

1. Apri `assets/js/portfolio-data.js`.
2. Per aggiungere un'esperienza lavorativa (es. futura esperienza o dottorato), aggiungi un blocco dentro `experiences`.
3. Per aggiungere un progetto o una certificazione, aggiungi un oggetto in `projects` o `certifications` (copiando la struttura esistente con `it` e `en`).
4. Per collegare un link di verifica ufficiale alle certificazioni SolidWorks (dal portale 3DEXPERIENCE VirtualTester), sostituisci `pdf: null` con l'URL o il percorso del PDF.

## Pubblicazione gratuita su GitHub Pages (5 minuti)

1. Crea un account GitHub (se non lo hai già) e crea un nuovo repository **pubblico** chiamato esattamente `<tuousername>.github.io` (es. `filippobarbagelata.github.io`).
2. Carica tutti i file di questa cartella nel ramo `main` del repository (via Git oppure tramite *Add file → Upload files* su GitHub).
3. Vai su **Settings → Pages**, verifica che la sorgente sia **Deploy from a branch** → `main` / `/ (root)` e salva.
4. Dopo 1–2 minuti il tuo portfolio sarà online su:
   - Italiano: `https://<tuousername>.github.io/`
   - Inglese: `https://<tuousername>.github.io/en/`
