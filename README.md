# Ridge Fitness
Anteprima locale con Node 24. Eseguire `npm ci`, poi `npm start` e aprire l’indirizzo indicato. Per generare il sito statico eseguire `npm run build`. La cartella risultante è _site.
Modificare tariffe, attrezzature, orari e regolamento in src/_data/gym.json. Le pagine sono in src e i modelli in src/_includes. Aggiornare anche le risposte alle domande frequenti in caso di cambio prezzi.
Per verificare le pagine con Chrome installato, servire _site sulla porta 4178 e usare `node check.cjs`.
La scritta tipografica è provvisoria in attesa del logo separato. Netlify usa npm run build e pubblica _site.
