# Nakkerutine

En enkel nettside med en kunnskapsbase over nakkeøvelser og et forslag til dagens økt på ca. 10 minutter, med timer og opplesning.

- **I dag**: Dagens økt har fast innhold: én øvelse som løsner øverst i nakken, én for øyne og balanse, én for styrke og kontroll, én for bevegelighet, og rolig pust til slutt. Resten fylles med variasjon. Øvelser merket `fokus: true` velges oftere. Forslaget er det samme hele dagen, og «Nytt forslag» lager et nytt. Øvelser du har gjort de siste to dagene kommer sjeldnere med.
- **Øktvisning**: Appen styrer tiden. Den piper ved 3-2-1, leser opp neste øvelse og holder skjermen våken.
- **Rutiner**: Faste programmer med øvelsene i en bestemt rekkefølge, for eksempel rutiner fra en abonnementstjeneste. Kjøres i samme øktvisning.
- **Meditasjon**: Tre guidede meditasjoner på 10 minutter (rolig pust, kroppsskanning, progressiv avspenning), med opplest tekst og pustesirkel. Manusene ligger i [`meditasjon.js`](meditasjon.js).
- **Musikk**: ♪ i øktvisningen gir et rolig, generert lydteppe. «Rolig musikk i Spotify» på I dag åpner Secret Garden (eller din egen liste) i Spotify-appen.
- **Logg**: Gi nakke, svimmelhet og energi en karakter fra 0 til 10 hver dag, med et valgfritt notat. En graf viser de siste 30 dagene og hvilke dager du gjennomførte en økt. Loggen kan lastes ned som regneark.
- **Øvelser**: Hele biblioteket, med søk og filter. «Prøv denne» kjører én øvelse alene.

Historikken og loggen lagres bare i nettleseren på enheten (localStorage), ikke på nettet.

## Legge til eller endre øvelser

Alle øvelser ligger i [`exercises.js`](exercises.js). Kopier en oppføring og endre den:

```js
{
  id: "min-ovelse",            // unik, små bokstaver og bindestrek
  navn: "Min øvelse",
  kategori: "bevegelighet",    // losne | bevegelighet | oyne | nerveglidning | styrke | toying | pust
  fokus: true,                 // valgfritt: velges oftere i dagens økt
  idag: false,                 // valgfritt: bare i faste rutiner, aldri i dagens økt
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

## Legge til en rutine

Nederst i `exercises.js` ligger `window.RUTINER`. En rutine er et navn og en liste med øvelses-id-er i den rekkefølgen de skal gjøres:

```js
{
  id: "min-rutine",
  navn: "Min rutine",
  beskrivelse: "Kort forklaring.",
  ovelser: ["chin-tuck", { id: "ball-bakhode", runder: 2 }, "magepust"],
  merknad: "Valgfritt råd som vises på rutinen.",
  hvileDag: true               // valgfritt: varsler hvis rutinen ble gjort i går
}
```

Med `{ id, runder: 2 }` gjøres øvelsen to ganger med 20 sekunders pause imellom.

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
