// Kunnskapsbasen over øvelser.
//
// Felter:
//   id            unik, kun små bokstaver/tall/bindestrek
//   navn          vises i appen
//   kategori      bevegelighet | styrke | toying | oyne | nerveglidning
//   varighet      sekunder (per side hvis sider: true)
//   sider         true = gjøres på venstre og høyre side
//   beskrivelse   kort forklaring (leses også opp)
//   tips          valgfritt
//   forsiktig     valgfritt, vises som advarsel
//   utstyr        valgfritt, liste
//   illustrasjon  valgfritt, filnavn i mappen illustrasjoner/
//   kilde         valgfritt, lenke til reel/video
//   eksempel      true = generell eksempeløvelse, bytt ut/juster med dine egne

window.EXERCISES = [
  {
    id: "hoderulling-blokk",
    navn: "Hoderulling på blokk",
    kategori: "bevegelighet",
    varighet: 60,
    beskrivelse: "Ligg på magen med armene ut i T og pannen på en yogablokk. Rull hodet rolig over til det ene kinnet, tilbake til pannen, og over til det andre kinnet.",
    tips: "Myke, rolige bevegelser. La nakken være avslappet – bevegelse, ikke tøying.",
    utstyr: ["matte", "yogablokk"],
    illustrasjon: "hoderulling-blokk.svg",
    kilde: ""
  },
  {
    id: "chin-tuck",
    navn: "Chin tucks",
    kategori: "styrke",
    varighet: 45,
    beskrivelse: "Sitt eller stå rett. Trekk haken rett bakover (dobbelthake), hold 2 sekunder, slipp.",
    tips: "Blikket rett fram – ikke bøy hodet ned.",
    illustrasjon: "chin-tuck.svg",
    eksempel: true
  },
  {
    id: "haknikk-liggende",
    navn: "Haknikk liggende",
    kategori: "styrke",
    varighet: 45,
    beskrivelse: "Ligg på ryggen med bøyde knær. Gjør et lite «ja-nikk» med haken uten å løfte hodet fra underlaget. Hold 5 sekunder, slipp.",
    tips: "Liten bevegelse. Kjenn at de dype musklene foran på halsen jobber, ikke de store på siden.",
    utstyr: ["matte"],
    eksempel: true
  },
  {
    id: "nakkerotasjon",
    navn: "Nakkerotasjon",
    kategori: "bevegelighet",
    varighet: 40,
    beskrivelse: "Sitt rett. Drei hodet rolig og se over den ene skulderen, tilbake til midten, og over den andre.",
    tips: "Bare så langt det er behagelig.",
    eksempel: true
  },
  {
    id: "sideboy-nakke",
    navn: "Sidebøy av nakken",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Sitt rett. Bøy hodet rolig til siden, øret mot skulderen. Hold og pust rolig.",
    tips: "La skulderen på motsatt side synke ned.",
    illustrasjon: "sideboy-nakke.svg",
    eksempel: true
  },
  {
    id: "levator-toy",
    navn: "Tøy bak i nakken på skrå",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Drei hodet ca. 45° og se ned mot armhulen. Legg hånden lett på bakhodet og la tyngden av armen gi et mildt tøy.",
    eksempel: true
  },
  {
    id: "skulderbladklem",
    navn: "Skulderbladklem",
    kategori: "styrke",
    varighet: 40,
    beskrivelse: "Sitt eller stå rett. Trekk skulderbladene bakover og litt ned, hold 3 sekunder, slipp.",
    tips: "Ikke trekk skuldrene opp mot ørene.",
    eksempel: true
  },
  {
    id: "skuldersirkler",
    navn: "Skuldersirkler",
    kategori: "bevegelighet",
    varighet: 30,
    beskrivelse: "Rull skuldrene i store, rolige sirkler bakover. Halvveis: bytt retning.",
    eksempel: true
  },
  {
    id: "wall-angels",
    navn: "Wall angels",
    kategori: "styrke",
    varighet: 45,
    beskrivelse: "Stå med ryggen mot veggen og armene i «hendene opp»-stilling. Skyv armene sakte opp og ned langs veggen.",
    tips: "Hold korsryggen inntil veggen. Det er greit om armene ikke når helt inn.",
    utstyr: ["vegg"],
    eksempel: true
  },
  {
    id: "prone-y",
    navn: "Y-løft på magen",
    kategori: "styrke",
    varighet: 40,
    beskrivelse: "Ligg på magen med armene skrått fram i en Y og tomlene opp. Løft armene litt fra gulvet, hold 2 sekunder, senk.",
    tips: "Pannen kan hvile på et håndkle. Blikket ned.",
    utstyr: ["matte"],
    eksempel: true
  },
  {
    id: "brystrygg-ekstensjon",
    navn: "Brystrygg-strekk over stol",
    kategori: "bevegelighet",
    varighet: 40,
    beskrivelse: "Sitt på en stol med hendene bak hodet. Len deg rolig bakover over stolryggen, og tilbake.",
    tips: "Bevegelsen skal skje i øvre del av ryggen, ikke i nakken.",
    utstyr: ["stol"],
    eksempel: true
  },
  {
    id: "open-book",
    navn: "Åpen bok",
    kategori: "bevegelighet",
    varighet: 30,
    sider: true,
    beskrivelse: "Ligg på siden med bøyde knær og armene strakt fram. Åpne den øverste armen i en bue over til motsatt side og følg hånden med blikket. Tilbake.",
    utstyr: ["matte"],
    eksempel: true
  },
  {
    id: "oyne-sideveis",
    navn: "Øyebevegelser sideveis",
    kategori: "oyne",
    varighet: 30,
    beskrivelse: "Hold hodet i ro. Flytt blikket rolig helt til venstre og helt til høyre, fram og tilbake.",
    tips: "Kan gjøres med en finger som mål ca. 40 cm fra ansiktet.",
    illustrasjon: "oyne-sideveis.svg",
    eksempel: true
  },
  {
    id: "blikk-hode-motsatt",
    navn: "Blikk og hode motsatt vei",
    kategori: "oyne",
    varighet: 30,
    beskrivelse: "Se på et punkt rett fram. Drei hodet til én side mens øynene går til motsatt side. Tilbake til midten, så andre veien.",
    tips: "Langsomt. Stopp hvis du blir svimmel.",
    eksempel: true
  },
  {
    id: "naer-fjern-fokus",
    navn: "Nær og fjern fokus",
    kategori: "oyne",
    varighet: 30,
    beskrivelse: "Hold en finger ca. 20 cm foran ansiktet. Bytt fokus mellom fingeren og et punkt langt unna.",
    eksempel: true
  },
  {
    id: "median-nerveglidning",
    navn: "Nerveglidning arm (median)",
    kategori: "nerveglidning",
    varighet: 30,
    sider: true,
    beskrivelse: "Arm ut til siden med håndflaten opp. Bøy håndleddet bakover samtidig som du bøyer hodet mot armen. Bøy så håndleddet ned mens hodet går bort fra armen. Rolig fram og tilbake.",
    forsiktig: "Skal ikke gjøre vondt eller gi prikking som henger igjen. Gjør bevegelsen mindre om du kjenner mye.",
    eksempel: true
  },
  {
    id: "dorkarm-brysttoy",
    navn: "Brysttøy i døråpning",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Legg underarmen mot dørkarmen i skulderhøyde. Ta et lite steg fram til du kjenner et mildt tøy foran i brystet.",
    utstyr: ["døråpning"],
    eksempel: true
  }
];
