---
{"dg-publish":true,"permalink":"/bitcoin/wallet/hardware-wallet/tangem/","title":"🔘 Tangem: la chiave in una carta o in un anello","tags":["Bitcoin","Wallet","Hardware","NFC","SelfCustody"],"dg-note-properties":{"title":"🔘 Tangem: la chiave in una carta o in un anello","tags":["Bitcoin","Wallet","Hardware","NFC","SelfCustody"],"date":"2026-12-16"}}
---


# 🔘 Tangem: la chiave in una carta o in un anello

📡 **Un hardware wallet senza batteria, senza cavo e senza schermo: lo avvicini al telefono e firma via NFC.**

---

## 🔐 Come funziona

La chiave privata sta in un chip, dentro una carta o un anello. Il telefono manda l'impronta della transazione e il chip risponde con la firma. La chiave non esce.

Di solito si usa con la sua app. Io lo uso con [[Bitcoin/Wallet/Software Wallet/🟩 Wallet Ortix\|🟩 Wallet Ortix]], il mio fork di [[Bitcoin/Wallet/Software Wallet/🔵 BlueWallet\|🔵 BlueWallet]]: il codice è aperto, quindi puoi leggere cosa va alla carta e cosa torna.

---

## ✅ Cosa mi piace

- **Comodissimo**: un tocco e hai firmato
- **Niente da ricaricare o aggiornare**
- **Più carte con la stessa chiave**, che si fanno da backup a vicenda (si configurano con l'app Tangem)
- **Oppure un wallet diverso per ogni carta o anello**, con [[Bitcoin/Wallet/Software Wallet/🟩 Wallet Ortix\|🟩 Wallet Ortix]]: ognuno con la sua chiave. In quel caso però le carte non si fanno più da backup, e serve una [[Bitcoin/Definizioni/Blockchain/🧠 Seed Phrase\|🧠 Seed Phrase]] su carta per ogni wallet

---

## ⚠️ I limiti

- **Nessuno schermo.** L'indirizzo lo controlli sul telefono: se è infetto, puoi firmare la transazione sbagliata.
- **Il firmware della carta non è verificabile da te.** Ti fidi di Tangem, che dichiara un [chip certificato EAL6+](https://developers.tangem.com/about-tangem-card) e audit esterni.
- **Non si aggiorna**, quindi un difetto resta. Nel 2026 il laboratorio di Ledger, un concorrente, ha [azzerato la password di una carta con un laser](https://donjon.ledger.com/blog/bypassing-tangem-card-security-with-laser-attack/): servono la carta in mano e un'attrezzatura da circa 250.000 dollari. Per Tangem il rischio per gli utenti comuni è [praticamente inesistente](https://www.theblock.co/amp/post/407871/ledger-researchers-disclose-tangem-card-flaw-tangem-says-risk-to-everyday-users-is-virtually-non-existent).
- **Niente Taproot** con Wallet Ortix.

---

## 🎯 Per chi è

✅ Per i fondi di tutti i giorni, al posto di un [[Bitcoin/Definizioni/Blockchain/Hot Wallet\|Hot Wallet]].
❌ Per il lungo periodo preferisco un [[Bitcoin/Wallet/Hardware Wallet/✍️ SeedSigner\|✍️ SeedSigner]]: verificabile, scollegato e con uno schermo.

Non sono affiliato a Tangem e non guadagno nulla a parlarne: è solo il dispositivo che uso.

---

🔗 _Vedi anche: [[Bitcoin/Wallet/Software Wallet/🟩 Wallet Ortix\|🟩 Wallet Ortix]], [[Bitcoin/Wallet/Hardware Wallet/Hardware Wallet\|Hardware Wallet]], [[Bitcoin/Wallet/Hardware Wallet/✍️ SeedSigner\|✍️ SeedSigner]], [[Bitcoin/Definizioni/Blockchain/Cold Wallet\|Cold Wallet]], [[Bitcoin/Definizioni/Blockchain/🔐 Self-custody\|🔐 Self-custody]]_
