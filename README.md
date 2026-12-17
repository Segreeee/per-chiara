# Per Chiara — un bouquet fatto di parole

Sito statico realizzato con HTML, CSS, Canvas e JavaScript vanilla. Il bouquet non contiene illustrazioni di fiori: rose, foglie, steli, carta e nastro sono composti tipograficamente da espressioni di “Ti amo” in 98 lingue. Il bouquet è tridimensionale, ruota continuamente e si può girare trascinandolo; le parole che arrivano dai bordi dello schermo vengono incorporate nei fiori e diventano parte della composizione.

Accanto ai fiori siede un orsacchiotto, anch'esso fatto di parole, con la scritta “ubi tu ibi ego” sulla maglia rossa.

## Avvio in locale

Apri `index.html` nel browser, oppure avvia un server statico dalla cartella del progetto:

```bash
python -m http.server 5173
```

Poi visita `http://localhost:5173`.

## Deploy su Vercel

1. Carica il contenuto di questa cartella in un repository GitHub.
2. In Vercel scegli **Add New → Project** e importa il repository.
3. Lascia vuoti **Build Command** e **Output Directory**; non serve alcun framework preset.
4. Premi **Deploy**.

In alternativa, dalla cartella del progetto, con Vercel CLI installata:

```bash
vercel
```

Il sito è completamente statico: non richiede backend, database o variabili d'ambiente. Il font viene caricato da Google Fonts con fallback locali.
