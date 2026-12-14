---
{"dg-publish":true,"permalink":"/ortix/libri/libreria-ortix/","title":"📚 Libreria Ortix: la mia biblioteca su misura, costruita con l'AI","tags":["Libri","Lettura","OpenSource","SovranitàDigitale","SelfHosting","IA"],"dg-note-properties":{"title":"📚 Libreria Ortix: la mia biblioteca su misura, costruita con l'AI","tags":["Libri","Lettura","OpenSource","SovranitàDigitale","SelfHosting","IA"],"date":"2026-12-14"}}
---


# 📚 Libreria Ortix: la mia biblioteca su misura, costruita con l'AI

📖 Trecento libri, nessuno su Amazon.
Li leggo dal telefono, dal computer e dall'e-reader, e ognuno riparte esattamente dalla pagina in cui mi ero fermato sull'altro. Tutto passa da un piccolo server in casa mia, non dai server di qualcun altro.

---

## 🧩 Codexa e Libreria Ortix: chi è chi

- 📦 **Codexa** è il **progetto originale**: una libreria digitale [[Bitcoin/🧬 Open Source\|🧬 Open Source]] (licenza AGPL) creata da Andrej Kralj. La installi sul tuo computer o su un Raspberry Pi e ti dà una web app per gestire e leggere i tuoi ePub e PDF. 👉 [codeberg.org/thj/codexa](https://codeberg.org/thj/codexa)
- 🌱 **Libreria Ortix** è il **mio fork**: una copia di Codexa che ho modificato secondo le mie esigenze, lavorando insieme all'intelligenza artificiale. 👉 [github.com/alanbimbati/libreria-ortix](https://github.com/alanbimbati/libreria-ortix), con l'app Android nelle [Releases](https://github.com/alanbimbati/libreria-ortix/releases).

💡 Se vuoi replicare l'esperimento, **parti da Codexa**: è il progetto mantenuto, con aggiornamenti e documentazione. Il fork è la dimostrazione di cosa puoi farci sopra.

---

## ❤️ Perché Codexa mi piace

### 🔄 Sincronizzazione tra telefono, PC ed e-reader
Codexa ricorda dove sei arrivato in ogni libro. Il telefono e il computer usano la web app; l'e-reader usa **[[Ortix/Libri/📖 KOReader\|KOReader]]**, che si sincronizza con lo stesso server. Inizi in treno, continui alla scrivania, finisci a letto sull'e-ink.

Se ti piace l'idea di sincronizzare senza cloud, è la stessa filosofia di [[Ortix/Storage/🔄 Syncthing\|🔄 Syncthing]], che uso per portare i file dei libri sul server.

### 📱 E-ink e NXTPAPER: leggere sul telefono come sulla carta
A sinistra un e-reader e-ink, a destra il mio telefono TCL con schermo **NXTPAPER**: un display opaco, senza riflessi, pensato per imitare la carta. Su entrambi c'è l'app di Codexa.

![LibreriaOrtix_nxtpaper_app.jpg](/img/user/Immagini/LibreriaOrtix_nxtpaper_app.jpg)

Apro lo stesso libro e sono sulla stessa pagina, con la lettura bionica attiva su tutti e due. Con il profilo giusto il telefono diventa un secondo e-reader: niente luce sparata negli occhi, e la sera posso continuare a leggere da lì.

![LibreriaOrtix_nxtpaper_pagina.jpg](/img/user/Immagini/LibreriaOrtix_nxtpaper_pagina.jpg)

![LibreriaOrtix_nxtpaper_pagina2.jpg](/img/user/Immagini/LibreriaOrtix_nxtpaper_pagina2.jpg)

### 🧠 Lettura bionica
Evidenzia l'inizio di ogni parola e l'occhio scorre più veloce: il cervello completa il resto da solo. Ne ho parlato in [[Ortix/Libri/Bionic Reading\|Bionic Reading]].

![LibreriaOrtix_bionic.jpg](/img/user/Immagini/LibreriaOrtix_bionic.jpg)

### 📜 Scorrimento verticale infinito
Niente pagine da girare: il libro scorre come un feed, con il pollice. Da smartphone è la cosa più comoda che abbia provato.

![LibreriaOrtix_scroll.jpg](/img/user/Immagini/LibreriaOrtix_scroll.jpg)

### 🎛️ Profili di lettura
Salvi una combinazione di tema, carattere e impaginazione e la richiami con un tocco: io ho un profilo **Eink** (bianco e nero, alto contrasto) e uno **Mobile** (tema scuro).

![LibreriaOrtix_profilo_eink.jpg](/img/user/Immagini/LibreriaOrtix_profilo_eink.jpg)

---

## 🛠️ Il fork: cosa ho cambiato (senza essere uno sviluppatore esperto)

Non ho scritto il codice riga per riga. Ho fatto la parte che conta davvero: **decidere cosa volevo**, descriverlo all'AI e **controllare il risultato**.

- 📚 **Saghe raggruppate**: aprendo uno scaffale vedi Harry Potter dal primo all'ultimo volume, poi la saga successiva, e in fondo i libri singoli.
- 🗂️ **Filtro PDF / EPUB** con un tocco.
- 👆 **Swipe tra gli scaffali**: arrivato in fondo a uno scaffale, tiri ancora e passi al successivo, come i canali su Telegram.
- 📖 **Dizionari** italiano e inglese (da Wiktionary) per tradurre una parola tenendola premuta.
- 🎨 **Identità Ortix**: colori verdi, tema scuro e un logo nuovo.
- 🔒 **Indirizzo HTTPS in casa** (`libri.alanbimbati.dev`), con certificato vero, raggiungibile solo dalla rete di casa.

![LibreriaOrtix_saghe.jpg](/img/user/Immagini/LibreriaOrtix_saghe.jpg)

🧠 Questo è il punto: l'open source non serve solo a **usare** software gratis, ma a **modificarlo**. E con l'AI la distanza tra "mi piacerebbe che facesse…" e "adesso lo fa" si è accorciata tantissimo. È lo stesso approccio con cui ho costruito [[Data Career/🧠 Ho creato una IA privata per Ortix\|l'IA privata di Ortix]].

---

## 🔗 Lo abbino con…

- [[Ortix/Storage/🛡️ Infrastruttura personale\|🛡️ Infrastruttura personale]] → il Raspberry Pi che fa da server di casa
- [[Ortix/Storage/🔄 Syncthing\|🔄 Syncthing]] → per portare i file dei libri dal PC al server
- [[Ortix/Libri/🛠️ Guida Libreria Ortix\|🛠️ Guida Libreria Ortix]] → come configurare tutto, passo passo
- [[Ortix/Libri/📖 KOReader\|📖 KOReader]] → il lettore open source per l'e-reader
- [[Ortix/Libri/📚 Leggi libri in libertà\|📚 Leggi libri in libertà]] → dove trovare i libri e quali app usare
- [[Ortix/Libri/📚 Kindle il pompiere silenzioso del XXI secolo\|📚 Kindle il pompiere silenzioso del XXI secolo]] → perché non affidare la tua biblioteca ad Amazon
- [[Ortix/Filosofia/🔓 Evitare il Lock-In Digitale\|🔓 Evitare il Lock-In Digitale]] → il principio dietro tutto questo

---

📚 **I tuoi libri, sul tuo server, come li vuoi tu.**

#Codexa #LibreriaOrtix #SelfHosting #KOReader #BionicReading #OpenSource #SovranitàDigitale
