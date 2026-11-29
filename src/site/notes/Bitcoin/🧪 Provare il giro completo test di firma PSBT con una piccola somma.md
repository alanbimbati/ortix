---
{"dg-publish":true,"permalink":"/bitcoin/test-firma-psbt-piccola-somma/","title":"🧪 Provare il giro completo: test di firma PSBT con una piccola somma","tags":["psbt","self-custody","hardware-wallet","sparrow-wallet","backup","sicurezza"],"dg-note-properties":{"title":"🧪 Provare il giro completo: test di firma PSBT con una piccola somma","tags":["psbt","self-custody","hardware-wallet","sparrow-wallet","backup","sicurezza"]}}
---

# 🧪 Provare il giro completo: test di firma PSBT con una piccola somma

Il test del giro completo è una prova generale della self-custody. Ricevi una piccola somma sul wallet nuovo, la spendi con una [PSBT](https://ortix.vercel.app/bitcoin/definizioni/blockchain/psbt/) firmata dal dispositivo che custodisce la chiave, poi ripristini tutto dal backup e controlli che torni identico. Solo a quel punto ci metti cifre importanti.

Nelle note sulla [PSBT](https://ortix.vercel.app/bitcoin/definizioni/blockchain/psbt/) e sugli [hardware wallet](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/hardware-wallet/) ripeto spesso: «prova con una piccola somma». Qui spiego come si fa, un passo alla volta.

## 🤔 Perché serve

Lo standard PSBT è uno solo, ma i software non lo applicano tutti allo stesso modo. Un wallet che riceve e non sa spendere è una cassaforte con la combinazione sbagliata, e te ne accorgi proprio quando ti serve.

Il test fa emergere questi problemi:

- **indirizzi diversi** tra computer e dispositivo, perché il tipo di script o il percorso di derivazione non coincidono;
- **QR animati che il dispositivo non legge** o file PSBT rifiutati;
- **resto mostrato come pagamento a terzi**, perché il dispositivo non lo riconosce come tuo;
- **passphrase digitata in modo diverso**, che apre un altro wallet;
- **backup scritto male**: con una parola sbagliata il ripristino non funziona, o restituisce un wallet che non è il tuo.

Meglio scoprirlo con pochi sats che con il patrimonio. È come piantare un seme di prova prima di seminare tutto il campo.

## 🧰 Cosa ti serve

- **Un wallet sul computer** che conosca solo le chiavi pubbliche: [Sparrow](https://ortix.vercel.app/bitcoin/wallet/software-wallet/sparrow-wallet/) oppure [Electrum](https://ortix.vercel.app/bitcoin/wallet/software-wallet/electrum/).
- **Il dispositivo di firma**: [Coldcard](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/coldcard/), [SeedSigner](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/seed-signer/), [BitBox02](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/bit-box02/) o un altro tra quelli dell'[indice](https://ortix.vercel.app/bitcoin/wallet/wallet-index/).
- **La seed già scritta** su carta, generata come spiego in [Come creare una seed phrase in modo sicuro](https://ortix.vercel.app/bitcoin/guide-e-consigli/1-come-creare-una-seed-phrase-in-modo-sicuro/). La copia su [Steelwallet](https://ortix.vercel.app/bitcoin/wallet/steelwallet/) la fai dopo il test, quando sai che le parole sono giuste.
- **Una piccola somma**: deve bastare per due o tre fee e lasciare un resto, ed essere una cifra che accetti di perdere.
- **Mezz'ora senza fretta.** Gli errori nascono quasi sempre dalla fretta.

### 📦 Il canale cambia da dispositivo a dispositivo

| Dispositivo | Come viaggia la PSBT | Air-gapped | Da sapere |
|---|---|---|---|
| [Coldcard](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/coldcard/) | microSD | ✅ | file avanti e indietro a mano |
| [ColdCard Q](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/cold-card-q/) | NFC o microSD | ✅ | conviene provare il canale che userai davvero |
| [SeedSigner](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/seed-signer/) | QR code | ✅ | stateless: reinserisci la seed a ogni sessione |
| [BitBox02](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/bit-box02/) | USB | ❌ | comodo, ma il computer è collegato al dispositivo |
| [Jade](https://ortix.vercel.app/bitcoin/wallet/hardware-wallet/jade/) | USB, o QR nella versione Plus | dipende | scegli una modalità e prova quella |

## 🪜 Il giro completo, passo per passo

### 1. Collega il wallet in sola lettura

Esporta dal dispositivo le chiavi pubbliche e importale in Sparrow: con Coldcard tramite file su microSD, con SeedSigner tramite QR, con BitBox02 via USB. Sparrow diventa un wallet *watch-only*: vede saldo e indirizzi, ma non può spendere.

🔑 Annota il **fingerprint** del wallet (il codice breve che identifica la seed) e il **tipo di script** scelto, per esempio Native SegWit. Ti serviranno al passo 7.

### 2. Verifica il primo indirizzo sul display

Prendi il primo indirizzo di ricezione in Sparrow e controlla sul dispositivo che appartenga davvero al wallet. Coldcard ha un esploratore degli indirizzi, SeedSigner può leggere il QR dell'indirizzo e verificarlo, con BitBox02 Sparrow può chiedere al dispositivo di mostrarlo sul suo schermo.

⚠️ Se gli indirizzi non coincidono, fermati. Di solito cambia il tipo di script o la passphrase. Non mandare fondi finché non tornano uguali.

### 3. Ricevi la piccola somma

Invia la somma di prova a quell'indirizzo e aspetta almeno una conferma. Controlla che Sparrow la veda sull'indirizzo giusto.

### 4. Prepara la PSBT

In Sparrow crea una transazione verso **un altro indirizzo tuo** (un indirizzo nuovo dello stesso wallet o un altro wallet che controlli). Spendi solo **una parte** della somma, così nasce un resto: serve a verificare che il dispositivo lo riconosca come tuo. Poi esporta la PSBT sul canale del tuo dispositivo: microSD, QR, NFC o USB.

### 5. Firma e verifica sul display

È il passo che conta di più. Il computer può essere compromesso, quindi l'unico schermo affidabile è quello del dispositivo che firma. Prima di confermare controlla:

1. **l'indirizzo di destinazione**, tutto e non solo le prime lettere;
2. **l'importo**;
3. **la fee**;
4. **il resto**, che deve risultare tuo e non comparire come pagamento verso un indirizzo esterno.

Se uno di questi punti non torna, non firmare.

### 6. Riporta e trasmetti

Riporta la transazione firmata in Sparrow (file, QR o USB), trasmettila e aspetta la conferma. Controlla che destinazione e resto compaiano dove te li aspetti.

### 7. Ripristina dal backup

Quasi tutti saltano questo passo, ed è quello che ti salva il giorno in cui il dispositivo si rompe o si perde.

1. Resetta il dispositivo, oppure usane un secondo dello stesso tipo.
2. Ripristina la seed **dal foglio**, non dalla memoria, aggiungendo la passphrase se la usi.
3. Controlla che il **fingerprint** sia quello annotato al passo 1.
4. Verifica in Sparrow che i primi indirizzi coincidano e che il saldo rimasto sia visibile.

Con SeedSigner ogni sessione è già un ripristino: qui il test consiste nel reinserire la seed dal backup cartaceo o dal QR stampato, non da appunti di comodo.

⚠️ Non digitare mai la seed su un computer o su un telefono connessi per «verificare più in fretta». Così il test diventerebbe una fuga di chiavi.

### 8. Firma una seconda volta dopo il ripristino

Spendi i sats rimasti con una nuova PSBT, firmata dal dispositivo ripristinato. Con questa seconda firma hai dimostrato tutta la catena: **backup → chiavi → firma → blockchain**.

## 🔐 Se usi passphrase o multisig

**Passphrase (25ª parola).** Una passphrase scritta diversamente non dà errore: apre un wallet diverso, vuoto. Il fingerprint è il tuo controllo. Se cambia, la passphrase non è quella giusta. Prova il ripristino con la passphrase esattamente come l'hai scritta sul backup, maiuscole e spazi compresi.

**[Multisig](https://ortix.vercel.app/bitcoin/definizioni/blockchain/multisig/).** Il test va ripetuto per ogni firmatario:

- verifica il primo indirizzo su **ogni** dispositivo;
- assicurati che ogni dispositivo conosca la configurazione completa del multisig, altrimenti non riconosce il resto;
- in un 2-di-3, firma con una coppia di chiavi (A+B) e poi con un'altra (B+C), così sai che ogni chiave funziona;
- ripristina dal backup almeno un firmatario e conserva anche la configurazione del multisig, non solo le seed.

## ⚠️ Limiti e rischi

- **Il test costa fee.** Due o tre transazioni sono il prezzo della tranquillità.
- **Lascia tracce on-chain.** Gli UTXO di prova restano collegati alla loro origine: se arrivano da un acquisto KYC, quel legame resta. Non riutilizzare gli indirizzi.
- **Non vale per sempre.** Dopo un aggiornamento del firmware, un cambio di software o un dispositivo nuovo, rifai il giro.
- **I resti minuscoli pesano.** Un UTXO molto piccolo, quando le fee salgono, può costare più di quanto vale per essere speso. Chiudi il test con un wallet in ordine.
- **Con USB non sei air-gapped.** BitBox02 e Jade via cavo vanno bene, ma il display del dispositivo resta l'unico controllo affidabile. Per l'isolamento completo vedi [air-gapped](https://ortix.vercel.app/bitcoin/definizioni/blockchain/air-gapped/) e [Airgap Vault](https://ortix.vercel.app/bitcoin/wallet/software-wallet/airgap-vault/).
- **Il test non sostituisce l'attenzione.** La PSBT protegge le chiavi, non la distrazione di chi firma.

## 🌱 Chiusura

Avere un hardware wallet non basta per fare self-custody. Devi sapere di poter spendere e ripristinare senza chiedere niente a nessuno. *Don't trust, verify* vale anche per il tuo backup e per la tua configurazione: il giro completo è il modo di verificarli.

Quando il test è passato, puoi organizzare i fondi con la [piramide dei fondi](https://ortix.vercel.app/bitcoin/guide-e-consigli/gestire-i-bitcoin-in-modo-intelligente/) e spostare il patrimonio nel [cold wallet](https://ortix.vercel.app/bitcoin/definizioni/blockchain/cold-wallet/). Ora sai che le chiavi tornano a fiorire dal foglio su cui le hai scritte.
