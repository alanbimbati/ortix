---
{"dg-publish":true,"permalink":"/bitcoin/definizioni/lightning/stato-dei-canali/","title":"💾 Stato dei Canali: la veridicità contabile","tags":["Bitcoin","Lightning","Definizione","Backup"],"dg-note-properties":{"title":"💾 Stato dei Canali: la veridicità contabile","tags":["Bitcoin","Lightning","Definizione","Backup"],"aliases":["Stato dei canali","channel state","backup dei canali","static channel backup","SCB"]}}
---


# 💾 Stato dei Canali: la veridicità contabile

⚡ In [[Bitcoin/Lightning Network/⚡ Lightning Network\|Lightning Network]], lo **Stato dei Canali** (Channel State) è il registro crittografico costantemente aggiornato che specifica quanti satoshi appartengono a ciascuna delle parti all'interno di un [[Bitcoin/Definizioni/Lightning/Canale di Pagamento\|Canale di Pagamento]].

A differenza delle normali transazioni Bitcoin on-chain, dove basta la [[Bitcoin/Definizioni/Blockchain/🧠 Seed Phrase\|Seed Phrase]] per recuperare l'intero saldo, su Lightning **la sola seed phrase non basta a recuperare la liquidità bloccata nei canali attivi.** Serve l'ultimo stato registrato.

---

## ⚠️ Il rischio di recupero e la frode

Poiché le transazioni si muovono fuori dalla blockchain principale, se perdi il telefono o l'app si distrugge, il tuo wallet ha bisogno di sapere qual era l'ultimo stato concordato con i vari nodi per poter chiudere i canali on-chain e recuperare i fondi.

* **Se usi uno stato vecchio**: Se provi a pubblicare on-chain uno stato del canale non aggiornato (magari una versione in cui avevi più bitcoin rispetto a quelli attuali), la controparte può pubblicare una transazione di penalizzazione (Justice Transaction) e **sequestrarti l'intero saldo del canale**. Questo previene le frodi nel protocollo, ma punisce gli errori accidentali di ripristino.

---

## 🎯 Il Framework di Responsabilità

1. **Chi decide?** Il software del wallet gestisce lo stato ad ogni singolo pagamento inviato o ricevuto, scrivendo un nuovo record crittografato.
2. **Quali incentivi ha?** L'utente ha l'incentivo cruciale di avere sempre un backup aggiornato all'ultimo millisecondo per evitare la perdita di fondi in caso di guasto hardware.
3. **Chi è responsabile?** Nei wallet custodial (Livello 1), la responsabilità è delegata al provider. Nei wallet non-custodial:
   * [[Bitcoin/Lightning Network/Phoenix\|Phoenix]] (Livello 2) gestisce i backup al posto tuo. I dati del canale sono salvati cifrati sui server di ACINQ e al ripristino bastano le 12 parole della seed: non c'è nessun file da conservare a parte, ma il recupero passa da ACINQ.
   * [[Bitcoin/Lightning Network/Blixt\|Blixt]] (Livello 3) costringe l'utente a configurare un backup dello stato dei canali (Static Channel Backup - SCB). Il backup fotografa i canali esistenti nel momento in cui lo crei, quindi **va rinnovato dopo ogni apertura di canale**. Può stare su Google Drive o su un supporto locale, con le riserve che trovi sotto.
4. **Cosa si rischia di perdere?**
   * Wallet custodial ([Wallet of Satoshi](https://ortix.vercel.app/bitcoin/wallet/software-wallet/wallet-of-satoshi/)): se il provider chiude o ti blocca, perdi tutto il saldo. Not your keys, not your coins.
   * [Phoenix](https://ortix.vercel.app/bitcoin/wallet/software-wallet/phoenix-wallet/): se perdi la seed perdi tutto. Con la seed recuperi, ma il ripristino senza sforzo dipende da un servizio di terzi.
   * Blixt: se il backup statico è più vecchio dell'ultimo canale, i fondi di quel canale non si recuperano con quel file. Se ripristini copiando una vecchia cartella dati dell'app al posto del backup statico, rischi di pubblicare uno stato superato e di subire la penalizzazione. Il recupero tramite backup statico chiede inoltre al peer di chiudere il canale: se il peer sparisce, i fondi restano bloccati e nel caso peggiore li perdi.
   * In tutti i casi: un backup senza seed non serve a nulla, e la seed è l'unica cosa che non puoi delegare.

---

## 🛡️ Il Backup su Google Drive è sicuro?

Per le chiavi sì, ma la risposta completa è più sfumata. Molti si chiedono se salvare il backup dei canali su un cloud esterno metta a rischio i fondi. Chi trova il file non può spostare i tuoi sats, però restano due punti deboli: la privacy e l'aggiornamento del file.
> [!NOTE]
> Il backup dello stato dei canali **non contiene le tue chiavi private**. È una mappa cifrata che dice con quali nodi hai aperto canali e come contattarli. Non contiene i saldi aggiornati né l'ultimo stato del canale. Senza la tua [[Bitcoin/Definizioni/Blockchain/🧠 Seed Phrase\|Seed Phrase]], nessuno può rubare un singolo satoshi da quel file di backup. Serve unicamente a ripristinare la comunicazione e forzare la chiusura unilaterale dei canali per rimetterti i bitcoin on-chain.

⚠️ **Privacy.** Il file è cifrato, ma vive su un account Google legato alla tua identità. Google sa che usi un wallet Lightning e vede quando il file cambia, cioè quando apri o chiudi canali. Se un giorno qualcuno ottiene anche la seed, quel file gli consegna la mappa completa dei tuoi canali e dei nodi con cui li hai aperti. Per ridurre l'esposizione puoi salvarlo in locale e copiarlo su un altro dispositivo tuo, senza cloud, come descritto in [Backup sovrano con 3 dispositivi e Syncthing](https://ortix.vercel.app/ortix/storage/backup-sovrano-con-3-dispositivi-e-syncthing/).

⚠️ **Aggiornamento.** Un backup statico contiene solo i canali che esistevano quando l'hai creato. Se apri un canale nuovo e il telefono si rompe prima del backup successivo, quel canale nel file non c'è. Controlla sempre che l'ultimo backup sia successivo all'ultima apertura.

In sintesi, il cloud non mette a rischio le chiavi, ma costa qualcosa in privacy e protegge davvero solo se il file è recente. 🔑

---

🔗 _Vedi anche: [[Bitcoin/Lightning Network/00 - Come Essere Sovrano su LN (Step-by-Step)\|00 - Come Essere Sovrano su LN (Step-by-Step)]], [[Bitcoin/Definizioni/Lightning/Canale di Pagamento\|Canale di Pagamento]], [[Bitcoin/Definizioni/Blockchain/🧠 Seed Phrase\|🧠 Seed Phrase]], [[Bitcoin/Lightning Network/Blixt\|Blixt]], [[Bitcoin/Lightning Network/Phoenix\|Phoenix]], [[Bitcoin/Lightning Network/Zeus\|Zeus]]_
