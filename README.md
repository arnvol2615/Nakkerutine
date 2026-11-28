# Nakkerutine

En enkel nettside med en kunnskapsbase over nakkeøvelser og et forslag til dagens økt på ca. 10 minutter, med timer og opplesning.

- **I dag**: Dagens økt er satt sammen med øvelser fra hver kategori (bevegelighet, øyne, nerveglidning, styrke, tøying). Forslaget er det samme hele dagen. «Nytt forslag» lager et nytt, og øvelser du har gjort de siste to dagene kommer sjeldnere med.
- **Øktvisning**: Appen styrer tiden. Den piper ved 3-2-1, leser opp neste øvelse og holder skjermen våken.
- **Øvelser**: Hele biblioteket, med søk og filter. «Prøv denne» kjører én øvelse alene.

Historikken lagres bare i nettleseren på enheten (localStorage), ikke på nettet.

## Legge til eller endre øvelser

Alle øvelser ligger i [`exercises.js`](exercises.js). Kopier en oppføring og endre den:

```js
{
  id: "min-ovelse",            // unik, små bokstaver og bindestrek
  navn: "Min øvelse",
  kategori: "bevegelighet",    // bevegelighet | styrke | toying | oyne | nerveglidning
  varighet: 45,                // sekunder (per side hvis sider: true)
  sider: false,
  beskrivelse: "Kort forklaring.",
  tips: "Valgfritt.",
  forsiktig: "Valgfritt, vises som advarsel.",
  utstyr: ["matte"],
  illustrasjon: "min-ovelse.svg",   // valgfritt, fil i illustrasjoner/
  kilde: "https://..."              // valgfritt, lenke til reel/video
},
```

Øvelser merket `eksempel: true` er generelle eksempeløvelser. Juster dem eller bytt dem ut med dine egne.

Når du legger til en ny illustrasjon, legg også filnavnet inn i listen i `sw.js` og øk `CACHE`-versjonen (f.eks. `nakkerutine-v2`), så den blir tilgjengelig offline.

## Teste lokalt

```
node dev-server.js
```

Åpne så http://localhost:8080. Du kan også dobbeltklikke `index.html`, men da virker ikke offline-støtten.

## Publisere på GitHub Pages

1. Lag et nytt offentlig repo på GitHub, f.eks. `nakkerutine`, og last opp filene.
2. Gå til **Settings → Pages**, velg **Deploy from a branch**, branch `main` og mappe `/ (root)`.
3. Etter et minutt ligger siden på `https://<brukernavn>.github.io/nakkerutine/`.
4. På mobilen: åpne siden og velg **Legg til på hjemskjerm**.

Repoet er offentlig, så ikke legg inn personlige helseopplysninger i filene.
