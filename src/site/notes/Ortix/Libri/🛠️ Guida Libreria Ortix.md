---
{"dg-publish":true,"permalink":"/ortix/libri/guida-libreria-ortix/","title":"🛠️ Guida: la tua biblioteca digitale in casa con Codexa (o Libreria Ortix)","tags":["Libri","Lettura","OpenSource","SelfHosting","Guida"],"dg-note-properties":{"title":"🛠️ Guida: la tua biblioteca digitale in casa con Codexa (o Libreria Ortix)","tags":["Libri","Lettura","OpenSource","SelfHosting","Guida"],"date":"2026-12-14"}}
---


# 🛠️ Guida: la tua biblioteca digitale in casa con Codexa (o Libreria Ortix)

Questa è la guida pratica che accompagna [[Ortix/Libri/📚 Libreria Ortix\|📚 Libreria Ortix]]: come mettere i tuoi ebook su un server di casa e leggerli da telefono, computer ed e-reader, sempre dalla stessa pagina.

> 💡 Non serve essere programmatori. Serve un po' di pazienza e saper copiare qualche comando nel terminale.

---

## 🧰 Cosa ti serve

- 🖥️ **Un computer sempre acceso in casa**: un Raspberry Pi 4 o 5 va benissimo (io uso un Pi 4), oppure un vecchio PC o un NAS. Ne parlo in [[Ortix/Storage/🛡️ Infrastruttura personale\|🛡️ Infrastruttura personale]].
- 🐳 **Docker** installato su quel computer.
- 📚 **I tuoi libri** in EPUB o PDF. Dove trovarli: [[Ortix/Libri/📚 Leggi libri in libertà\|📚 Leggi libri in libertà]].
- 📱 Telefono, computer ed eventualmente un **e-reader** (meglio se con [[Ortix/Libri/📖 KOReader\|📖 KOReader]]).

---

## 1️⃣ Scegli: Codexa o Libreria Ortix?

- 📦 **Codexa** è il progetto originale, mantenuto e aggiornato: 👉 [codeberg.org/thj/codexa](https://codeberg.org/thj/codexa). **Se parti da zero, parti da qui.**
- 🌱 **Libreria Ortix** è il mio fork, con saghe in fila, filtro EPUB/PDF, swipe tra gli scaffali e i colori di Ortix: 👉 [github.com/alanbimbati/libreria-ortix](https://github.com/alanbimbati/libreria-ortix)

---

## 2️⃣ Installa il server

### Con Codexa (immagine pronta)
Crea una cartella, per esempio `~/codexa`, e dentro un file `docker-compose.yml`:

```yaml
services:
  codexa:
    image: ghcr.io/thehijacker/codexa:latest
    container_name: codexa
    restart: unless-stopped
    ports:
      - "3000:3000"
    volumes:
      - ./data:/data
    environment:
      JWT_SECRET: "incolla-qui-la-chiave"
```

Genera la chiave segreta con:

```bash
openssl rand -hex 64
```

incollala al posto di `incolla-qui-la-chiave` e avvia:

```bash
docker compose up -d
```

### Con Libreria Ortix (dal codice)
```bash
git clone https://github.com/alanbimbati/libreria-ortix.git ~/codexa-src
cd ~/codexa-src
docker build -t codexa:ortix .
```

Poi usa lo stesso `docker-compose.yml` di sopra, cambiando solo la riga `image:` in `image: codexa:ortix`.

> ⚠️ Tieni da parte la chiave `JWT_SECRET`: se la perdi, devi rifare il login su tutti i dispositivi.

---

## 3️⃣ Primo accesso e libri

1. Dal browser apri `http://IP-DEL-SERVER:3000` (per esempio `http://192.168.1.21:3000`).
2. **Registra il primo account**: non c'è una password predefinita.
3. Carica i libri dalla web app e crea gli scaffali (Fantasy, Fantascienza, Saggi…).
4. Se tieni i libri in una cartella sul PC, puoi portarli sul server con [[Ortix/Storage/🔄 Syncthing\|🔄 Syncthing]].

---

## 4️⃣ Telefono: l'app o il browser

- 🌐 **Browser**: apri lo stesso indirizzo e usa "Aggiungi alla schermata Home": diventa un'app (PWA).
- 📱 **App Android Libreria Ortix**: l'APK è nelle [Releases su GitHub](https://github.com/alanbimbati/libreria-ortix/releases) (presto anche su **Zapstore**, lo store open source basato su Nostr). Si installa accanto all'app di Codexa, senza sostituirla.
- 🎛️ Crea due **profili di lettura**: uno *Mobile* (tema scuro) e uno *Eink* (bianco e nero, alto contrasto). Su un telefono con schermo opaco, come il TCL NXTPAPER, il profilo Eink lo trasforma in un secondo e-reader.

---

## 5️⃣ E-reader: sincronizzazione con KOReader

Codexa contiene già un server di sincronizzazione compatibile con KOReader.

1. Su KOReader: menu **Strumenti → Progress sync** (KOReader Sync).
2. **Custom sync server**: l'indirizzo del tuo server (`http://IP-DEL-SERVER:3000`).
3. Accedi con lo **stesso utente e password** della web app.

Da quel momento telefono, computer ed e-reader ripartono dalla stessa pagina.

---

## 6️⃣ Extra (facoltativi)

- 🧠 **Lettura bionica**: si attiva dalle impostazioni del lettore. Cos'è e perché funziona: [[Ortix/Libri/Bionic Reading\|Bionic Reading]].
- 📖 **Dizionari**: file StarDict nella cartella `data/dictionaries/`, oppure caricati come ZIP dalle Impostazioni.
- 🔒 **Indirizzo HTTPS in casa**: con un reverse proxy (io uso Caddy) e un tuo dominio, ottieni un indirizzo tipo `libri.tuodominio.dev` con certificato vero, raggiungibile solo dalla rete di casa.
- 🔄 **Aggiornare**: `docker compose pull && docker compose up -d` (con Libreria Ortix: `git pull` e di nuovo `docker build`).

---

## 🤖 E se vuoi farlo su misura anche tu

Il metodo è quello del video:

1. Installa Codexa.
2. Usalo per qualche giorno e **annota cosa ti manca**.
3. Chiedilo all'intelligenza artificiale, **una modifica alla volta**, e verifica ogni risultato.

---

## 🔗 Lo abbino con…

- [[Ortix/Libri/📚 Libreria Ortix\|📚 Libreria Ortix]] → la storia del fork e cosa ho cambiato
- [[Ortix/Storage/🛡️ Infrastruttura personale\|🛡️ Infrastruttura personale]] → il Raspberry Pi che fa da server di casa
- [[Ortix/Storage/🔄 Syncthing\|🔄 Syncthing]] → per portare i file dei libri sul server
- [[Ortix/Libri/📖 KOReader\|📖 KOReader]] → il lettore per l'e-reader
- [[Ortix/Libri/📚 Leggi libri in libertà\|📚 Leggi libri in libertà]] → dove trovare i libri

📚 **I tuoi libri, sul tuo server, come li vuoi tu.**
