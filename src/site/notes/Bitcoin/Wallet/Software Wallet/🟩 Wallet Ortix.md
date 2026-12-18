---
{"dg-publish":true,"permalink":"/bitcoin/wallet/software-wallet/wallet-ortix/","title":"🟩 Wallet Ortix: firmi con un tocco, e un nodo Lightning tutto tuo","tags":["Bitcoin","Wallet","Mobile","NFC","SelfCustody","OpenSource","Lightning"],"dg-note-properties":{"title":"🟩 Wallet Ortix: firmi con un tocco, e un nodo Lightning tutto tuo","tags":["Bitcoin","Wallet","Mobile","NFC","SelfCustody","OpenSource","Lightning"],"date":"2026-12-16"}}
---


# 🟩 Wallet Ortix: firmi con un tocco, e un nodo Lightning tutto tuo

📱 **Un [[Bitcoin/Definizioni/Blockchain/Hot Wallet\|hot wallet]] è comodo, ma le chiavi restano su un telefono sempre connesso.**
Wallet Ortix le sposta su un oggetto che tieni in tasca: il telefono vede il saldo, ma per spendere serve avvicinare l'NFC.

🌱 **È ottimo se stai mettendo da parte i tuoi primi sats:** con un adesivo da pochi centesimi parti già un gradino sopra un hot wallet.

⚡ **E da questa settimana c'è anche Lightning:** non un conto presso qualcuno, ma un nodo vero che gira dentro l'app.

---

## 🌱 Perché l'ho fatto

Ho un [[Bitcoin/Wallet/Hardware Wallet/🔘 Tangem\|🔘 Tangem]] e volevo usarlo con [[Bitcoin/Wallet/Software Wallet/🔵 BlueWallet\|🔵 BlueWallet]], uno dei wallet [[Bitcoin/🧬 Open Source\|🧬 Open Source]] che preferisco. Così ne ho fatto un **fork**: una copia modificata, non ufficiale.

Poi mi sono chiesto: e chi un Tangem non ce l'ha? Da lì l'idea dell'**adesivo NFC**, che costa pochi centesimi.

---

## 🔑 Due modi di firmare

| | 🔘 Tangem (carta o anello) | 🏷️ Adesivo NFC + password |
|---|---|---|
| **Dove sta la chiave** | nel chip, anche mentre firma | cifrata sull'adesivo |
| **Passa dal telefono?** | no, se è nata nel chip | sì, per un attimo, mentre firmi |
| **Cosa serve per spendere** | la carta (e il suo codice, se impostato) | l'adesivo **e** la password |
| **È un hardware wallet?** | sì, ma senza schermo | no |

![WalletOrtix_aggiungi.png](/img/user/Immagini/WalletOrtix_aggiungi.png)

### 💳 Un wallet per ogni carta o anello
Hai due o tre carte Tangem, o una carta e un anello? Con Wallet Ortix **ognuno può avere il suo wallet, con la sua chiave**: uno per le spese, uno per i regali, uno per chi vuoi tu. Nell'app li vedi tutti insieme e ognuno si firma solo con la sua carta.

Nell'app ufficiale il percorso consigliato è un altro: le carte del set diventano **copie della stessa chiave**, quindi un solo wallet. Puoi [gestire più wallet](https://tangem.com/en/blog/post/remove-add-wallet/), ma di norma ognuno è un set di carte.

⚠️ Se ogni carta ha la sua chiave, **le carte non si fanno più da backup a vicenda**: serve una [[Bitcoin/Definizioni/Blockchain/🧠 Seed Phrase\|🧠 Seed Phrase]] su carta per ogni wallet. E parti da carte vuote: riscrivere una carta che ha già un wallet cancella la sua chiave per sempre.

### 🏷️ Come funziona l'adesivo
1. L'app cifra il segreto del wallet con la tua password (scrypt + AES-256-GCM).
2. Lo scrive sull'adesivo, lo rilegge e controlla che sia giusto.
3. Lo toglie dal telefono, che tiene solo le chiavi pubbliche ([[Bitcoin/Definizioni/Blockchain/xpub\|xpub]]).

![WalletOrtix_sposta_nfc.png](/img/user/Immagini/WalletOrtix_sposta_nfc.png)

📏 Serve un **NTAG215, NTAG216 o compatibile**, con almeno 500 byte di memoria. L'NTAG213 (144 byte) è troppo piccolo.

### 🧰 Tutto quello che fa un hot wallet, ma firmi col tocco
Invio, invio a più indirizzi, scelta delle monete, accelerare o annullare una transazione (RBF e CPFP), firmare messaggi e PSBT, payjoin. Il telefono prepara tutto, la firma arriva solo quando avvicini la carta o l'adesivo.

---

## ⚡ Un nodo Lightning sul telefono

Quasi tutti i wallet Lightning "facili" tengono i tuoi sats su un loro server: comodi, ma è una banca ([[Bitcoin/Wallet/Software Wallet/🟠 Wallet of Satoshi\|🟠 Wallet of Satoshi]] ne è l'esempio più famoso). Wallet Ortix fa girare dentro l'app un **nodo vero** (LND), con le chiavi solo sul telefono.

- 🔓 **Apri i tuoi canali**, privati, verso un nodo suggerito come [[Ortix/Social/Nostr/🏺 Barattolo\|🏺 Barattolo]] o verso uno a tua scelta. Nessun intermediario che prende una percentuale su ogni pagamento.
- 🧅 **[[Ortix/Navigazione/Web/Tor\|Tor]] sempre acceso** accanto al nodo: i nodi `.onion` funzionano subito, e un interruttore manda tutto il traffico del nodo dentro Tor.
- ➕ **Canale più grande?** Ne apri un secondo verso lo stesso nodo: i pagamenti grandi si dividono su tutti e due.

⚠️ **Il nodo vive solo mentre l'app è aperta:** aprila almeno una volta a settimana. E **un nodo sta su un telefono solo**: mai le stesse 24 parole su due telefoni, altrimenti uno dei due può usare uno stato vecchio dei canali e il nodo dall'altra parte si prende tutto il canale come penalità.

### 💾 Il backup dei canali
Le 24 parole recuperano i bitcoin on-chain. Per i soldi nei canali serve anche un **file di backup**, che dice quali canali hai e con chi. È cifrato con le tue 24 parole, quindi da solo non vale niente per un ladro.

L'app lo scrive da sola ogni volta che un canale si apre o si chiude:
- 📂 **in una cartella del telefono a tua scelta.** Se è una cartella di [[Ortix/Storage/🔄 Syncthing\|🔄 Syncthing]], il backup arriva da solo sul PC o su un vecchio telefono, senza nessun cloud: è lo schema del [[Ortix/Storage/🛡️ Backup sovrano con 3 dispositivi e Syncthing\|🛡️ Backup sovrano con 3 dispositivi e Syncthing]];
- ☁️ **su Google Drive o Nextcloud**, se preferisci, scegliendo il file una volta sola;
- ✉️ **ogni giorno in un tuo canale Telegram**, anche ad app chiusa.

Su un telefono nuovo: 24 parole, aspetti che il nodo sia online, poi ripristini dal file. Il ripristino non resuscita i canali: chiede agli altri nodi di chiuderli, e i sats tornano on-chain.

---

## 🕳️ E se me lo rubano?

- 📱 **Il telefono:** dentro non ci sono le chiavi.
- 🏷️ **L'adesivo:** ci sono solo dati cifrati. Chi lo ruba però può copiarlo e **provare password senza limiti**.

Una password non ha la sicurezza di una [[Bitcoin/Definizioni/Blockchain/🧠 Seed Phrase\|🧠 Seed Phrase]]. Sceglila **lunga e mai usata altrove** (il metodo Diceware, con i dadi, va benissimo): ti fa guadagnare tempo.

Con quel tempo recuperi il wallet dal backup e sposti i fondi su un wallet **nuovo, con una seed nuova**. Con la commissione giusta di solito bastano uno o pochi blocchi, e un blocco arriva in media ogni 10 minuti.

⚠️ **Senza backup, se perdi l'adesivo perdi i bitcoin.** Prima la carta, poi l'adesivo.

---

## 🎯 Quando usarlo, e quando no

- ✅ **I tuoi primi sats**, quando un hardware wallet ti sembra ancora troppo.
- ✅ **Fondi di tutti i giorni**, al posto di un hot wallet.
- ❌ **Risparmi di lungo periodo.** Lì per me la scelta migliore è un [[Bitcoin/Wallet/Hardware Wallet/✍️ SeedSigner\|✍️ SeedSigner]]: open source, scollegato da internet e con uno schermo su cui controllare cosa firmi. Il perché è in [[Bitcoin/Definizioni/Blockchain/Cold Wallet\|Cold Wallet]].

📌 Né il Tangem né l'adesivo hanno uno schermo: l'indirizzo lo leggi sul telefono. Se il telefono è infetto, potresti firmare verso un indirizzo sbagliato.

---

## 🧪 È sperimentale

- **Con il Tangem** ho provato io a inviare: senza avvicinare l'NFC, i sats non partono.
- **Con l'adesivo** la scrittura e la firma **non sono ancora state confermate su un chip vero**: per ora sono provate solo con test automatici.
- **Il nodo Lightning** l'ho provato su una rete di test e con un canale vero verso Barattolo, ma è giovane: anche qui, pochi sats.
- Inizia con **pochi sats** e tieni sempre un backup su carta.
- Solo Android (arm64).

---

## 📲 Dove lo trovi

- **App:** 👉 [Wallet Ortix su Zapstore](https://zapstore.dev/apps/dev.ortix.wallet), lo store open source basato su [[Bitcoin/📡 Nostr\|📡 Nostr]]. Si aggiorna da lì.
- **Codice:** 👉 [github.com/alanbimbati/wallet-ortix](https://github.com/alanbimbati/wallet-ortix)


Non sono affiliato a Tangem né a BlueWallet e non guadagno nulla a proporli.

---

🔗 _Vedi anche: [[Bitcoin/Wallet/Hardware Wallet/🔘 Tangem\|🔘 Tangem]], [[Bitcoin/Wallet/Software Wallet/🔵 BlueWallet\|🔵 BlueWallet]], [[Bitcoin/Wallet/Hardware Wallet/✍️ SeedSigner\|✍️ SeedSigner]], [[Bitcoin/Definizioni/Blockchain/Hot Wallet\|Hot Wallet]], [[Bitcoin/Definizioni/Blockchain/🔐 Self-custody\|🔐 Self-custody]], [[Bitcoin/Guide e consigli/Gestire i Bitcoin in modo intelligente\|Gestire i Bitcoin in modo intelligente]]_
