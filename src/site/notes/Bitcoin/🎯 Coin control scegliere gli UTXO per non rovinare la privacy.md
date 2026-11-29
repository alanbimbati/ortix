---
{"dg-publish":true,"permalink":"/bitcoin/coin-control/","title":"🎯 Coin control: scegliere gli UTXO per non rovinare la privacy","tags":["coin-control","utxo","privacy","sparrow-wallet","coinjoin"],"dg-note-properties":{"title":"🎯 Coin control: scegliere gli UTXO per non rovinare la privacy","tags":["coin-control","utxo","privacy","sparrow-wallet","coinjoin"]}}
---

# 🎯 Coin control: scegliere gli UTXO per non rovinare la privacy

Il **coin control** è la scelta manuale degli UTXO da spendere in una transazione. Il wallet non pesca a caso dal mucchio: sei tu a decidere quali «banconote digitali» escono dal portafoglio e quali restano dove sono.

Ne parlano già le note su [🌀 CoinJoin](https://ortix.vercel.app/bitcoin/definizioni/blockchain/coin-join/) e su [✍️ PSBT](https://ortix.vercel.app/bitcoin/definizioni/blockchain/psbt/), ma mancava una nota tutta sua. Eccola.

## 🧾 Prima un passo indietro: niente saldi, solo UTXO

Come spiego nella nota sugli [UTXO](https://ortix.vercel.app/bitcoin/definizioni/blockchain/utxo/), in Bitcoin non esiste un saldo. Esistono output non spesi, ognuno con la sua storia: chi te l'ha mandato, da dove arriva, quali indirizzi ha toccato.

Il numero che vedi in alto nel wallet è solo una somma comoda. Sotto ci sono monete separate, e **ogni moneta si porta dietro la sua provenienza**.

## ⚠️ Perché conta: la transazione parla

Quando spendi più UTXO insieme, la blockchain registra per sempre che quegli input sono stati firmati nella stessa transazione. Chi analizza la catena parte da un'ipotesi semplice: **input spesi insieme appartengono alla stessa persona**.

Un esempio concreto:

- hai un UTXO comprato su un exchange con KYC, quindi legato al tuo nome;
- hai un UTXO comprato P2P senza KYC;
- il wallet, per pagare una cifra, li usa entrambi.

Risultato: la moneta P2P adesso è collegata alla tua identità. Il lavoro fatto per evitare il KYC è sparito in un clic.

C'è anche il **resto**. Se l'UTXO è più grande del pagamento, torna indietro un nuovo output che eredita la storia di tutti gli input usati. Spendere male una volta significa sporcare anche il resto, e il resto del resto.

I wallet che scelgono in automatico di solito ottimizzano le fee, non la privacy. Comodo, ma non neutrale.

## 🗂️ Ragionare per categorie

Il coin control funziona se tratti gli UTXO come cassetti separati. Una divisione semplice:

| Categoria | Da dove arriva | Regola |
|---|---|---|
| 🏦 KYC | Exchange con identificazione | Si spende solo con altri UTXO KYC |
| 🤝 P2P | Scambi senza KYC | Mai insieme ai KYC |
| 🌀 Post-CoinJoin | Output usciti da un mix | Si spendono da soli, uno alla volta quando possibile |
| 🔁 Resto | Change delle tue transazioni | Eredita la categoria degli input che l'hanno generato |
| 🧂 Polvere | Importi minuscoli che non aspettavi | Si congelano e non si toccano |

La regola d'oro: **non mischiare cassetti diversi nella stessa transazione**. Soprattutto, mai output mixati con output non mixati: è il modo più rapido per buttare tempo e fee del CoinJoin.

## 🔑 Le abitudini che servono

1. **Etichetta ogni UTXO appena arriva.** «P2P marzo», «exchange», «post-mix»: tra sei mesi non ricorderai la provenienza.
2. **Un indirizzo nuovo per ogni ricezione.** Riusare gli indirizzi collega le monete prima ancora che tu le spenda.
3. **Scegli gli input a mano** quando la transazione conta, cioè quasi sempre.
4. **Guarda il resto.** Se un pagamento genera un change che collega categorie diverse, cambia selezione.
5. **Congela la polvere.** Piccoli importi arrivati senza motivo possono servire a tracciarti quando li spendi insieme ad altro: tienili fermi.
6. **Una volta mischiati, non si torna indietro.** La blockchain non dimentica. Meglio fermarsi un minuto prima di firmare.

## 🐦 Come si fa in Sparrow

[🐦 Sparrow Wallet](https://ortix.vercel.app/bitcoin/wallet/software-wallet/sparrow-wallet/) è lo strumento che conosco meglio per il coin control, perché mostra ogni UTXO e ogni output della transazione. Il flusso di base è questo (i nomi dei menu possono cambiare tra una versione e l'altra):

1. **Collega il wallet a una fonte che non ti spia**: meglio il tuo [Full Node](https://ortix.vercel.app/bitcoin/definizioni/blockchain/full-node/), oppure un server pubblico via Tor.
2. **Etichetta.** Nelle schede delle transazioni e degli indirizzi aggiungi una label a ogni ricezione.
3. **Apri la scheda UTXOs.** Qui vedi le monete una per una, con importo, indirizzo ed etichetta.
4. **Congela ciò che non vuoi toccare.** Con il tasto destro su un UTXO puoi bloccarlo: il wallet non lo userà finché non lo sblocchi.
5. **Seleziona solo gli UTXO dello stesso cassetto** e usa la funzione per inviare dai selezionati.
6. **Leggi il diagramma della transazione** prima di firmare: input a sinistra, pagamento e resto a destra. Se vedi un input che non c'entra, torna indietro.
7. **Firma.** Se usi un hardware wallet, la transazione viaggia come [PSBT](https://ortix.vercel.app/bitcoin/definizioni/blockchain/psbt/): la selezione l'hai già decisa tu sul computer, il dispositivo offline mette solo la firma.

Il coin control si fa anche su un wallet watch-only basato sulla [xpub](https://ortix.vercel.app/bitcoin/definizioni/blockchain/xpub/): scegli le monete senza che le chiavi tocchino il computer. Anche [⚡ Electrum](https://ortix.vercel.app/bitcoin/wallet/software-wallet/electrum/) è pensato per chi vuole questo livello di controllo manuale.

## 🧹 Consolidare con criterio

Tanti UTXO piccoli rendono costose le transazioni future. La nota sugli [UTXO](https://ortix.vercel.app/bitcoin/definizioni/blockchain/utxo/) suggerisce di consolidarli quando le fee sono basse. Vero, ma il consolidamento è a sua volta una transazione con più input, quindi **dichiara che quelle monete sono tue**.

Come farlo senza rovinare la privacy:

- ✅ consolida **solo dentro lo stesso cassetto**: KYC con KYC, P2P con P2P;
- ✅ scegli momenti di mempool tranquilla, così il costo resta basso;
- ⚠️ non consolidare output post-CoinJoin tra loro né con altro: rifaresti il collegamento che il mix ha spezzato;
- ⚠️ non consolidare tutto in un'unica moneta solo per ordine: un UTXO enorme rivela un patrimonio enorme a chi ti paga o a chi paghi.

È come la potatura: si taglia per far crescere meglio la pianta, non per lasciare un tronco nudo.

## 🚧 Limiti e rischi

- **Richiede disciplina.** Etichette mancanti o sbagliate rendono il coin control inutile.
- **Non tutti i wallet lo offrono.** Molte app mobili scelgono da sole e non ti lasciano vedere gli input.
- **Non cancella il passato.** Una moneta comprata con KYC resta collegata al tuo nome; il coin control evita solo di estendere quel legame alle altre.
- **Non sostituisce il CoinJoin.** Separa le storie, non le confonde. Sono strumenti complementari.
- **Le etichette sono dati sensibili.** Un file di label racconta tutta la tua storia finanziaria: tienilo in locale, insieme al resto del wallet, e non caricarlo su cloud di terzi.
- **Più controllo, più errori possibili.** Prova la procedura con importi piccoli prima di muovere somme che contano.

## 🌱 Chiusura

La self-custody protegge le chiavi; il coin control protegge la storia delle monete. Senza il secondo, la [🕵️‍♂️ Privacy](https://ortix.vercel.app/bitcoin/filosofia/privacy/) resta a metà: i fondi sono tuoi, ma chiunque guardi la catena può ricostruire da dove vengono e dove vanno.

Vale soprattutto quando Bitcoin lo usi davvero. Se paghi in sats, per esempio su [Barattolo](https://barattolo.store), scegliere quale moneta spendere è parte del gesto: non devi consegnare insieme al pagamento anche la mappa del tuo portafoglio.

Per approfondire:

- [🌀 CoinJoin](https://ortix.vercel.app/bitcoin/definizioni/blockchain/coin-join/)
- [UTXO](https://ortix.vercel.app/bitcoin/definizioni/blockchain/utxo/)
- [🕵️‍♂️ KYC e sorveglianza finanziaria](https://ortix.vercel.app/bitcoin/filosofia/kyc-e-sorveglianza-finanziaria/)
- [Acquistare Bitcoin](https://ortix.vercel.app/bitcoin/guide-e-consigli/acquistare-bitcoin/)
- [🧭 Bitcoin Dove iniziare](https://ortix.vercel.app/bitcoin/bitcoin-dove-iniziare/)
