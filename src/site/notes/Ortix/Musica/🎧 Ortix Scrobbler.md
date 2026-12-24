---
{"dg-publish":true,"permalink":"/ortix/musica/ortix-scrobbler/","title":"🎧 Ortix Scrobbler: il diario della tua musica, a casa tua","tags":["OrtixScrobbler","Musica","SovranitàDigitale","OpenSource","Android","Syncthing","Offline"],"dg-note-properties":{"title":"🎧 Ortix Scrobbler: il diario della tua musica, a casa tua","tags":["OrtixScrobbler","Musica","SovranitàDigitale","OpenSource","Android","Syncthing","Offline"],"date":"2026-12-24"}}
---


# 🎧 Ortix Scrobbler: il diario della tua musica, a casa tua

Fare *scrobbling* vuol dire tenere un diario di quello che ascolti: brano, artista, ora. Di solito quel diario finisce sul server di qualcuno. **Ortix Scrobbler** lo tiene sul tuo telefono.

È il mio fork [[Bitcoin/🧬 Open Source\|🧬 Open Source]] di [[Ortix/Musica/🎵 Pano Scrobbler\|🎵 Pano Scrobbler]]: quasi tutta l'app è opera di kawaiiDango, io ho aggiunto la parte locale.

> **Prima versione, non ancora provata su un telefono vero.** Finora l'ho provata su un emulatore Android e su Linux.

Si installa da [Zapstore](https://zapstore.dev/apps/dev.ortix.scrobbler). Codice e APK sono su [GitHub](https://github.com/alanbimbati/ortix-scrobbler) ([scarica la 1.0](https://github.com/alanbimbati/ortix-scrobbler/releases/tag/v1.0)).

## 💡 Cosa cambia

- **Nessun account e nessuna rete**: cronologia, classifiche, grafici e preferiti funzionano da soli.
- **Più dispositivi, una cronologia sola**: scegli una cartella e la sincronizzi con [[Ortix/Storage/🔄 Syncthing\|🔄 Syncthing]].
- **File di testo aperti**: ogni ascolto è una riga leggibile anche senza l'app.
- **Nessun servizio Google**: va anche sui telefoni degooglizzati.
- ListenBrainz, Libre.fm e Last.fm restano possibili, ma solo se li colleghi tu.

## 🚀 Come si inizia

1. Installa l'app e dalle il permesso di leggere le notifiche: le serve per vedere cosa sta suonando.
2. Scegli la cartella condivisa. Puoi farlo anche dopo, o mai: gli ascolti si salvano comunque.
3. Condividi quella cartella con Syncthing e sceglila sugli altri dispositivi.

Ogni dispositivo scrive solo i propri file, quindi Syncthing non crea conflitti. Se lo stesso brano viene visto da due dispositivi insieme, conta una volta sola.

## ⚠️ Limiti

Non l'ho ancora provata con Syncthing vero, solo con cartelle copiate fra due dispositivi simulati: tieni una copia della cartella. Non importa lo storico di Last.fm, e per usare Last.fm serve una tua chiave API.

Le altre app sono in [[Ortix/AppStore/📲 Le mie app\|📲 Le mie app]].
