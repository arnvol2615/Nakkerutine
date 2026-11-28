// Kunnskapsbasen over øvelser.
//
// Felter:
//   id            unik, kun små bokstaver/tall/bindestrek
//   navn          vises i appen
//   kategori      losne | bevegelighet | oyne | nerveglidning | styrke | toying | pust
//   stilling      staende | sittende | alle-fire | mage | side | rygg (dagens økt sorteres etter dette)
//   varighet      sekunder (per side hvis sider: true)
//   sider         true = gjøres på venstre og høyre side
//   beskrivelse   kort forklaring (leses også opp)
//   tips          valgfritt
//   forsiktig     valgfritt, vises som advarsel
//   utstyr        valgfritt, liste
//   illustrasjon  valgfritt, filnavn i mappen illustrasjoner/
//   kilde         valgfritt, lenke til reel/video
//   fokus         true = prioriteres i dagens økt (viktigst for deg)
//   idag          false = brukes bare i faste rutiner, ikke i dagens økt
//   eksempel      true = generell eksempeløvelse, bytt ut/juster med dine egne

window.EXERCISES = [
  {
    id: "hoderulling-blokk",
    stilling: "mage",
    fokus: true,
    navn: "Hoderulling på blokk",
    kategori: "losne",
    varighet: 60,
    beskrivelse: "Ligg på magen med armene ut i T og pannen på en yogablokk. Rull hodet rolig over til det ene kinnet, tilbake til pannen, og over til det andre kinnet.",
    tips: "Myke, rolige bevegelser. La nakken være avslappet – bevegelse, ikke tøying.",
    utstyr: ["matte", "yogablokk"],
    illustrasjon: "hoderulling-blokk.svg",
    kilde: ""
  },
  {
    id: "ball-bakhode",
    stilling: "rygg",
    fokus: true,
    navn: "Ball under bakhodet",
    kategori: "losne",
    varighet: 90,
    beskrivelse: "Ligg på ryggen med bøyde knær. Legg to tennisballer i en sokk under skillet mellom nakke og hode. La hodet synke tungt ned og pust rolig. Gjør gjerne små, rolige ja-nikk oppå ballene.",
    tips: "Trykket skal kjennes godt, ikke skarpt. Bruk et håndkle over ballene om det blir for hardt.",
    utstyr: ["matte", "2 tennisballer i en sokk"],
    illustrasjon: "ball-bakhode.svg"
  },
  {
    id: "rotasjon-hake-inn",
    stilling: "sittende",
    fokus: true,
    navn: "Rotasjon med haken inne",
    kategori: "losne",
    varighet: 45,
    beskrivelse: "Sitt rett. Trekk haken helt inn og hold den der. Drei hodet rolig til den ene siden, tilbake, og til den andre. Vekselvis.",
    tips: "Med haken inne skjer rotasjonen mest i de øverste nakkeleddene. Et godt alternativ til å «knekke» nakken.",
    forsiktig: "Rolig og kontrollert, ingen rykk."
  },
  {
    id: "chin-tuck",
    stilling: "sittende",
    fokus: true,
    navn: "Chin tucks",
    kategori: "styrke",
    varighet: 60,
    beskrivelse: "Sitt eller stå med avslappede skuldre og blikket rett fram. Trekk haken rett bakover (dobbelthake) til du kjenner et lett strekk øverst i nakken mot bakhodet. Hold 5 sekunder, slipp. Ca. 10 ganger.",
    tips: "Ikke bøy hodet opp eller ned – bevegelsen er rett bakover.",
    illustrasjon: "chin-tuck.svg"
  },
  {
    id: "haknikk-liggende",
    stilling: "rygg",
    fokus: true,
    navn: "Haknikk liggende",
    kategori: "styrke",
    varighet: 45,
    beskrivelse: "Ligg på ryggen med bøyde knær. Gjør et lite «ja-nikk» med haken uten å løfte hodet fra underlaget. Hold 5 sekunder, slipp.",
    tips: "Liten bevegelse. Kjenn at de dype musklene foran på halsen jobber, ikke de store på siden.",
    utstyr: ["matte"],
    eksempel: true
  },
  {
    id: "hodeloft-liggende",
    stilling: "rygg",
    fokus: true,
    navn: "Hodeløft med haken inne",
    kategori: "styrke",
    varighet: 60,
    beskrivelse: "Ligg på ryggen med bøyde knær. Gjør et lite haknikk, og løft så hodet 2–3 cm fra underlaget med haken fortsatt inne. Hold 6 sekunder, senk rolig. Gjenta.",
    tips: "Det skal ikke kjennes bak i nakken eller bakhodet, og haken skal ikke skyte fram. Blir det for tungt: gjør bare haknikket uten å løfte hodet.",
    utstyr: ["matte"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263206/posts/2177385684"
  },
  {
    id: "nakkerotasjon",
    stilling: "sittende",
    navn: "Nakkerotasjon",
    kategori: "bevegelighet",
    varighet: 40,
    beskrivelse: "Sitt rett. Drei hodet rolig og se over den ene skulderen, tilbake til midten, og over den andre.",
    tips: "Bare så langt det er behagelig.",
    eksempel: true
  },
  {
    id: "sideboy-nakke",
    stilling: "sittende",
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
    stilling: "staende",
    navn: "Levator-tøy mot vegg",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Stå inntil veggen og legg hånden eller albuen høyt opp mot veggen. Drei hodet bort og ned mot motsatt armhule, og beveg deg rolig inn og ut av tøyet.",
    tips: "Bare et mildt til moderat tøy, ingen smerte.",
    utstyr: ["vegg"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263193/posts/2177385624"
  },
  {
    id: "skulderbladklem",
    stilling: "sittende",
    navn: "Skulderbladklem",
    kategori: "styrke",
    varighet: 40,
    beskrivelse: "Sitt eller stå rett. Trekk skulderbladene bakover og litt ned, hold 3 sekunder, slipp.",
    tips: "Ikke trekk skuldrene opp mot ørene.",
    eksempel: true
  },
  {
    id: "skuldersirkler",
    stilling: "staende",
    navn: "Skuldersirkler",
    kategori: "bevegelighet",
    varighet: 30,
    beskrivelse: "Rull skuldrene i store, rolige sirkler bakover. Halvveis: bytt retning.",
    eksempel: true
  },
  {
    id: "wall-angels",
    stilling: "staende",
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
    stilling: "mage",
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
    stilling: "sittende",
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
    stilling: "side",
    navn: "Åpen bok",
    kategori: "bevegelighet",
    varighet: 45,
    sider: true,
    beskrivelse: "Ligg på siden med knærne bøyd 90° opp mot brystet og armene strakt fram, håndflate mot håndflate. Løft den øverste armen i en stor bue over til motsatt side og følg hånden med blikket. La skulderbladet synke mot gulvet uten at knærne løfter seg. Ta 2–3 rolige pust i ytterstillingen, og tilbake.",
    tips: "Løsner brystryggen og ribbeinsleddene. 6–8 ganger per side.",
    utstyr: ["matte"]
  },
  {
    id: "oyne-sideveis",
    stilling: "sittende",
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
    stilling: "sittende",
    fokus: true,
    navn: "Blikk og hode motsatt vei",
    kategori: "oyne",
    varighet: 30,
    beskrivelse: "Se på et punkt rett fram. Drei hodet til én side mens øynene går til motsatt side. Tilbake til midten, så andre veien.",
    tips: "Langsomt. Stopp hvis du blir svimmel.",
    eksempel: true
  },
  {
    id: "blikkstabilisering",
    stilling: "sittende",
    fokus: true,
    navn: "Blikkstabilisering",
    kategori: "oyne",
    varighet: 30,
    beskrivelse: "Se på en bokstav på veggen i øyehøyde, ca. en meter unna. Drei hodet rolig fra side til side mens du holder bokstaven skarp. Øk farten litt bare hvis bokstaven fortsatt er skarp.",
    tips: "Kan også gjøres med ja-bevegelser (opp og ned).",
    forsiktig: "Litt svimmelhet under øvelsen er greit, men den skal gi seg innen et par minutter. Ta en pause om det blir mye."
  },
  {
    id: "finn-midten",
    stilling: "sittende",
    fokus: true,
    navn: "Finn midten med lukkede øyne",
    kategori: "oyne",
    varighet: 45,
    beskrivelse: "Sitt rett og se på et punkt rett fram (f.eks. en lapp på veggen). Lukk øynene, drei hodet til siden, og drei tilbake til der du tror midten er. Åpne øynene og se hvor nær du traff.",
    tips: "Med en laserpenn eller hodelykt festet på hodet ser du nøyaktig hvor du treffer. Vekselvis til begge sider, og etter hvert opp/ned."
  },
  {
    id: "naer-fjern-fokus",
    stilling: "sittende",
    navn: "Nær og fjern fokus",
    kategori: "oyne",
    varighet: 30,
    beskrivelse: "Hold en finger ca. 20 cm foran ansiktet. Bytt fokus mellom fingeren og et punkt langt unna.",
    eksempel: true
  },
  {
    id: "median-nerveglidning",
    stilling: "staende",
    navn: "Nerveglidning arm (median)",
    kategori: "nerveglidning",
    varighet: 20,
    sider: true,
    beskrivelse: "Løft hånden opp med håndflaten vendt opp. Strekk albuen ut til siden så fingrene peker ned, og bøy samtidig hodet mot samme side. Tilbake, og gjenta rolig.",
    forsiktig: "Bare et mildt til moderat strekk. Skal ikke gjøre vondt eller gi prikking som henger igjen.",
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263193/posts/2177385628"
  },
  {
    id: "radial-nerveglidning",
    stilling: "staende",
    navn: "Nerveglidning arm (radial)",
    kategori: "nerveglidning",
    varighet: 20,
    sider: true,
    beskrivelse: "Knyt neven med tommelen inni. Vri armen innover så knokene peker bort fra deg. Løft armen ut til siden og bøy samtidig hodet mot samme side. Tilbake, og gjenta rolig.",
    forsiktig: "Bare et mildt til moderat strekk, ingen smerte.",
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263193/posts/2177385629"
  },
  {
    id: "ulnar-nerveglidning",
    stilling: "staende",
    navn: "Nerveglidning arm (ulnar)",
    kategori: "nerveglidning",
    varighet: 20,
    sider: true,
    beskrivelse: "Løft hånden med håndflaten opp og tommelen fram. Før hånden inn mot hodet og bøy samtidig hodet mot samme side. Tilbake, og gjenta rolig.",
    forsiktig: "Bare et mildt til moderat strekk, ingen smerte.",
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263193/posts/2177385630"
  },
  {
    id: "ulnar-bonnestilling",
    stilling: "staende",
    navn: "Ulnar nerveglidning i bønnestilling",
    kategori: "nerveglidning",
    varighet: 40,
    beskrivelse: "Samle håndflatene foran brystet. Før hendene over til den ene siden og bøy samtidig hodet mot samme side. Tilbake til midten, og så til den andre siden. Vekselvis.",
    forsiktig: "Bare et mildt til moderat strekk, ingen smerte.",
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263194/posts/2177385642"
  },
  {
    id: "nakkerotasjon-stottet-skulder",
    stilling: "staende",
    navn: "Nakkerotasjon med støttet skulder",
    kategori: "losne",
    varighet: 20,
    sider: true,
    beskrivelse: "Løft den ene skulderen og la den hvile passivt, for eksempel på en pute du holder i armene eller med den andre hånden. Drei hodet rolig mot samme side, så langt det går uten smerte.",
    utstyr: ["pute"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263193/posts/2177385619"
  },
  {
    id: "sideboy-stottet-skulder",
    stilling: "staende",
    navn: "Sidebøy-avspenning med støttet skulder",
    kategori: "losne",
    varighet: 20,
    sider: true,
    beskrivelse: "Løft den ene skulderen og la den hvile passivt på en pute eller den andre hånden. Bøy hodet rolig mot motsatt side, uten smerte, og la nakken slappe av.",
    utstyr: ["pute"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263193/posts/2177385621"
  },
  {
    id: "bueskytteren",
    stilling: "staende",
    navn: "Bueskytteren",
    kategori: "bevegelighet",
    varighet: 20,
    beskrivelse: "Stå oppreist. Strekk den ene armen fram samtidig som du trekker den andre bakover, så overkroppen roterer. Bytt retning. Hold hodet i ro med blikket rett fram.",
    tips: "Trener også at hode og overkropp kan bevege seg hver for seg.",
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263193/posts/2177385626"
  },
  {
    id: "ovre-nakke-vegg",
    stilling: "staende",
    fokus: true,
    navn: "Øvre nakke mot vegg",
    kategori: "losne",
    varighet: 30,
    beskrivelse: "Stå med bakhodet, øvre rygg og korsrygg inntil veggen. Skyv bakhodet oppover langs veggen med et lite nikk. Hold 10 sekunder med hodet rett fram, 10 sekunder dreid litt til den ene siden og 10 sekunder til den andre.",
    utstyr: ["vegg"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263193/posts/2177385623"
  },
  {
    id: "sleeper-stretch",
    stilling: "staende",
    idag: false,
    navn: "Sleeper stretch mot vegg",
    kategori: "toying",
    varighet: 35,
    sider: true,
    beskrivelse: "Stå med siden mot veggen og overarmen mot veggen i skulderhøyde, albuen bøyd. Før skulderen inn i tøy ved å senke underarmen. Press mot den andre hånden i 10 sekunder, slapp av og gå litt lenger. 3 ganger.",
    utstyr: ["vegg"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263194/posts/2177385633"
  },
  {
    id: "utoverrotasjon-toy",
    stilling: "staende",
    idag: false,
    navn: "Utoverrotasjon av skulder mot vegg",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Legg hånden mot veggen med albuen bøyd inntil kroppen. Drei kroppen rolig bort fra hånden så skulderen roteres utover.",
    utstyr: ["vegg"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263194/posts/2177385634"
  },
  {
    id: "dorkarm-brysttoy",
    stilling: "staende",
    navn: "Brysttøy mot vegg",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Legg hånden høyt opp mot veggen, litt bak kroppen. Drei kroppen rolig bort fra hånden til du kjenner et mildt tøy foran i brystet.",
    utstyr: ["vegg"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263194/posts/2177385635"
  },
  {
    id: "handledd-ekstensor-toy",
    stilling: "staende",
    idag: false,
    navn: "Tøy oversiden av underarmen",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Strekk armen rett fram og knyt neven. Bøy håndleddet ned, og beveg deg rolig inn og ut av tøyet. Vri gjerne litt med den andre hånden for mer tøy.",
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263194/posts/2177385637"
  },
  {
    id: "handledd-fleksor-toy",
    stilling: "staende",
    idag: false,
    navn: "Tøy undersiden av underarmen",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Strekk armen rett fram med åpen hånd og fingrene pekende ned. Bruk den andre hånden til å forsterke tøyet. Beveg deg rolig inn og ut av tøyet.",
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263194/posts/2177385639"
  },
  {
    id: "pronator-toy",
    stilling: "staende",
    idag: false,
    navn: "Vri-tøy av underarmen",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Grip under håndleddet med den andre hånden og vri den strake armen utover. Beveg deg rolig inn og ut av tøyet.",
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263194/posts/2177385643"
  },
  {
    id: "magepust",
    stilling: "rygg",
    fokus: true,
    navn: "Rolig magepust",
    kategori: "pust",
    varighet: 60,
    beskrivelse: "Ligg på ryggen med bøyde knær, én hånd på brystet og én på magen. Pust inn gjennom nesen i ca. 4 sekunder så hånden på magen løfter seg, mens brystet og skuldrene holdes i ro. Pust rolig ut i ca. 6 sekunder.",
    tips: "Avlaster hjelpemusklene i nakken og rundt de øverste ribbeina. Gjør gjerne 2–3 minutter når du har tid."
  },
  {
    id: "scalener-toy",
    stilling: "sittende",
    navn: "Tøy av trappemusklene (scalener)",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Sitt oppreist og hold i stolsetet med den ene hånden så skulderen holdes nede. Bøy hodet rolig mot motsatt side, og vri haken lett opp og bort til du kjenner et strekk på forsiden/siden av halsen ned mot kragebeinet. Pust rolig.",
    tips: "Trappemusklene går fra nakken ned til de øverste ribbeina og kan gi stråling mot bryst og arm når de er stramme.",
    forsiktig: "Mildt strekk. Stopp hvis det gir prikking eller stråling ned i armen.",
    utstyr: ["stol"],
    illustrasjon: "scalener-toy.svg"
  },
  {
    id: "lille-brystmuskel-toy",
    stilling: "staende",
    navn: "Brysttøy i døråpning, høy albue",
    kategori: "toying",
    varighet: 30,
    sider: true,
    beskrivelse: "Legg underarmen mot dørkarmen med albuen litt over skulderhøyde. Ta et steg fram og len overkroppen forsiktig framover til du kjenner strekk over brystet og forsiden av skulderen.",
    tips: "Med albuen høyt treffer du den lille brystmuskelen, som fester på ribbeina og ofte er stram hos dem som sitter mye.",
    utstyr: ["døråpning"]
  },
  {
    id: "brystrygg-skumrulle",
    stilling: "rygg",
    navn: "Brystrygg over skumrulle",
    kategori: "bevegelighet",
    varighet: 45,
    beskrivelse: "Ligg på ryggen med en skumrulle på tvers under øvre del av ryggen og hendene bak hodet. Len deg rolig bakover over rullen og tilbake. Flytt rullen litt opp eller ned og gjenta.",
    tips: "Hold korsryggen nede og la hodet hvile i hendene. Bevegelsen skal skje i brystryggen, ikke i nakken.",
    utstyr: ["matte", "skumrulle"]
  },
  {
    id: "traa-naala",
    stilling: "alle-fire",
    navn: "Træ nåla",
    kategori: "bevegelighet",
    varighet: 30,
    sider: true,
    beskrivelse: "Stå på alle fire. Før den ene armen inn under kroppen mot motsatt side og la skulderen og tinningen synke mot gulvet. Åpne så armen opp mot taket og følg hånden med blikket.",
    tips: "Roterer brystryggen og ribbeina. Rolig, og pust i ytterstillingene.",
    utstyr: ["matte"]
  },
  {
    id: "ribbeinspust-sidetoy",
    stilling: "staende",
    navn: "Sidestrekk med pust i ribbeina",
    kategori: "pust",
    varighet: 30,
    sider: true,
    beskrivelse: "Stå eller sitt. Strekk den ene armen opp og over hodet og len deg rolig til motsatt side. Pust dypt inn i siden av brystkassen som strekkes, så ribbeina utvider seg. 3–4 rolige pust.",
    tips: "Gir bevegelse mellom ribbeina og kan dempe stramhet som stråler rundt brystkassen."
  },
  {
    id: "nakke-koaktivering-firefot",
    stilling: "alle-fire",
    fokus: true,
    navn: "Nakkeløft på alle fire",
    kategori: "styrke",
    varighet: 60,
    beskrivelse: "Stå på alle fire med en liten ball eller gjenstand på gulvet mellom hendene. Se ned på den, gjør et lite haknikk, og løft nakken til den er i linje med ryggen. Senk rolig og gjenta.",
    tips: "Haken holdes lett inne hele veien – ikke kikk opp. Trener musklene foran og bak i nakken til å jobbe sammen.",
    utstyr: ["matte","liten ball"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263205/posts/2177385669"
  },
  {
    id: "trapezius-mageliggende",
    stilling: "mage",
    navn: "Skulderbladløft på magen",
    kategori: "styrke",
    varighet: 60,
    beskrivelse: "Ligg på magen med armene langs siden. Trekk skuldrene ørlite opp mot ørene, og løft dem så fra gulvet mens skulderbladene trekkes mot hverandre. Hold noen sekunder, slapp av og gjenta.",
    tips: "Aktiverer nedre og midtre del av trapezius.",
    utstyr: ["matte"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263205/posts/2177385671"
  },
  {
    id: "serratus-vegg",
    stilling: "staende",
    navn: "Skulderbladskyv mot vegg",
    kategori: "styrke",
    varighet: 60,
    sider: true,
    beskrivelse: "Legg hånden mot veggen i skulderhøyde med strak arm. Skyv deg bort fra veggen bare ved å føre skulderbladet fram, og la det gli tilbake.",
    tips: "Kjenn med den andre hånden at brystmuskelen er avslappet hele tiden.",
    utstyr: ["vegg"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263205/posts/2178074803"
  },
  {
    id: "brystrygg-aktivering-stol",
    stilling: "staende",
    navn: "Brystrygg-strekk stående",
    kategori: "styrke",
    varighet: 60,
    beskrivelse: "Stå med bekkenet et par centimeter fra en stol eller et bord, så hoftene holdes i ro. Kryss armene over brystet. Rett deg opp og strekk bakover fra øvre del av ryggen, og tilbake.",
    tips: "Bevegelsen skal komme fra brystryggen, ikke korsryggen eller nakken.",
    utstyr: ["stol"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263205/posts/2177385676"
  },
  {
    id: "serratus-firefot",
    stilling: "alle-fire",
    navn: "Skulderbladskyv på alle fire",
    kategori: "styrke",
    varighet: 60,
    sider: true,
    beskrivelse: "Stå på knærne med én hånd i gulvet under skulderen. Slapp av rundt skulderbladet, og skyv deg så bort fra gulvet med skulderbladet. Rolig opp og ned.",
    tips: "Kjenn med den andre hånden at brystmuskelen er avslappet hele tiden.",
    utstyr: ["matte"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263206/posts/2177385687"
  },
  {
    id: "trapezius-stol",
    stilling: "staende",
    navn: "Armløft med støtte på stol",
    kategori: "styrke",
    varighet: 60,
    sider: true,
    beskrivelse: "Stå i utfallsstilling og støtt deg med én hånd på en stol, overkroppen skrått framover. Løft den andre armen skrått opp og fram, og finn vinkelen der du kjenner det mellom skulderbladene. Hold noen sekunder, senk og gjenta.",
    utstyr: ["stol"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263206/posts/2177385690"
  },
  {
    id: "brystrygg-strikk",
    stilling: "staende",
    idag: false,
    navn: "Brystrygg-strekk med strikk",
    kategori: "styrke",
    varighet: 60,
    beskrivelse: "Stå på en treningsstrikk og hold endene mot brystet, med bekkenet et par centimeter fra en stol eller et bord. Rett deg opp og strekk bakover fra øvre del av ryggen, og tilbake.",
    tips: "Tyngre versjon av brystrygg-strekk stående.",
    utstyr: ["stol","treningsstrikk"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263206/posts/2177385692"
  },
  {
    id: "nakke-pinne",
    stilling: "staende",
    idag: false,
    navn: "Nakkemuskler med pinne",
    kategori: "massasje",
    varighet: 60,
    sider: true,
    beskrivelse: "Hold en pinne bak nakken med begge hender. Drei hodet mot siden du jobber med, og press pinnen mot musklene ved siden av nakkevirvlene. Beveg pinnen opp og ned og fra side til side.",
    forsiktig: "Jobb på musklene, ikke på selve nakkevirvlene.",
    utstyr: ["pinne/stokk"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263112/posts/2177385199"
  },
  {
    id: "trapezius-pinne",
    stilling: "staende",
    idag: false,
    navn: "Øvre skulder med pinne i hjørne",
    kategori: "massasje",
    varighet: 60,
    sider: true,
    beskrivelse: "Sett pinnen skrått i et hjørne med et håndkle under. Len toppen av skulderen mot pinnen og rull rundt for å finne stramme punkter, med små masserende bevegelser. I et stramt punkt: hold pinnen i ro, øk trykket litt og bøy hodet bort.",
    utstyr: ["pinne/stokk","håndkle"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263112/posts/2177385385"
  },
  {
    id: "bryst-ball",
    stilling: "staende",
    idag: false,
    navn: "Brystmuskel med ball",
    kategori: "massasje",
    varighet: 60,
    sider: true,
    beskrivelse: "Legg en ball mot brystmuskelen og len deg mot en dørkarm eller vegg. Beveg kroppen mot ballen så den masserer muskelen, og beveg armen for å løsne aktivt.",
    utstyr: ["ball","dørkarm/vegg"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263112/posts/2177385203"
  },
  {
    id: "infraspinatus-ball",
    stilling: "staende",
    idag: false,
    navn: "Bak på skulderbladet med ball",
    kategori: "massasje",
    varighet: 60,
    sider: true,
    beskrivelse: "Legg ballen på skulderbladet, bak og under skulderen, og len deg mot veggen. Beveg kroppen for å massere, eller hold trykket og roter skulderen inn og ut.",
    utstyr: ["ball","vegg"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263112/posts/2177385202"
  },
  {
    id: "rhomboid-ball",
    stilling: "rygg",
    idag: false,
    navn: "Mellom skulderbladene med ball",
    kategori: "massasje",
    varighet: 60,
    sider: true,
    beskrivelse: "Ligg på ryggen med ballen mellom skulderbladet og ryggraden. Er det veldig stramt, ligg i ro og pust. Ellers beveg armen i ulike retninger. Flytt ballen så du dekker hele området.",
    utstyr: ["matte","ball"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263112/posts/2177385200"
  },
  {
    id: "underarm-fleksor-pinne",
    stilling: "sittende",
    idag: false,
    navn: "Underarm, underside, med pinne",
    kategori: "massasje",
    varighet: 45,
    sider: true,
    beskrivelse: "Sitt med underarmen på låret og håndflaten opp. Masser musklene på undersiden av underarmen med den flate siden av pinnen. En avrundet kant kan nå dypere.",
    utstyr: ["pinne/stokk"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263112/posts/2177385205"
  },
  {
    id: "underarm-ekstensor-pinne",
    stilling: "sittende",
    idag: false,
    navn: "Underarm, overside, med pinne",
    kategori: "massasje",
    varighet: 45,
    sider: true,
    beskrivelse: "Sitt med underarmen på låret og håndflaten ned. Masser musklene på oversiden av underarmen med den flate siden av pinnen. En avrundet kant kan nå dypere.",
    utstyr: ["pinne/stokk"],
    kilde: "https://www.movementworld.com/products/neck-and-upper-body-nerve-release/categories/2155263112/posts/2177385207"
  },
  {
    id: "armsirkler-strake-armer",
    stilling: "staende",
    fokus: true,
    navn: "Armsirkler med strake armer",
    kategori: "styrke",
    varighet: 60,
    beskrivelse: "Strekk armene rett ut til siden i skulderhøyde. Lag rolige sirkler med strake armer. Bytt retning halvveis. Kan gjøres stående, eller liggende på magen med armene løftet litt fra gulvet.",
    tips: "Hold skuldrene nede, vekk fra ørene. Liggende: pannen på et håndkle og blikket ned, så nakken er i ro.",
    utstyr: ["matte (liggende)"],
    illustrasjon: "armsirkler.svg"
  },
  {
    id: "floor-angels",
    stilling: "rygg",
    navn: "Floor angels (engler på gulvet)",
    kategori: "bevegelighet",
    varighet: 60,
    beskrivelse: "Ligg på ryggen med bøyde knær og føttene i gulvet. Legg armene ut til siden med bøyde albuer, så de danner en W med albuene ned mot sidene. Skyv armene rolig opp langs gulvet over hodet, og før dem ned igjen til W.",
    tips: "Hold baksiden av armene og hendene i kontakt med gulvet så langt det går. Ribbeina og korsryggen ligger rolig, og haken er lett inne.",
    utstyr: ["matte"]
  },
  {
    id: "scapular-push",
    stilling: "alle-fire",
    navn: "Scapular push",
    kategori: "styrke",
    varighet: 45,
    beskrivelse: "Stå på alle fire med hendene under skuldrene og strake armer. Press gulvet unna så skulderbladene glir fra hverandre og øvre rygg runder seg litt. Senk rolig så skulderbladene glir mot hverandre. Armene er strake hele tiden.",
    tips: "Tyngre varianter: på albuene (underarmene i gulvet), eller med strake ben som i en planke. Hold nakken i forlengelse av ryggen.",
    utstyr: ["matte"]
  },
  {
    id: "albuesirkler",
    stilling: "staende",
    navn: "Albuesirkler",
    kategori: "bevegelighet",
    varighet: 45,
    beskrivelse: "Legg fingertuppene på skuldrene. Lag store, rolige sirkler med albuene: fram og sammen foran brystet, opp, ut til siden og ned bak. Bytt retning halvveis.",
    tips: "Gjør sirklene så store du kan uten smerte, og kjenn at skulderbladene beveger seg. Hold nakken avslappet og blikket rett fram."
  },
  {
    id: "wild-geese",
    stilling: "staende",
    navn: "Wild geese flying south",
    kategori: "bevegelighet",
    varighet: 30,
    sider: true,
    beskrivelse: "Ta et rolig utfallssteg fram. Bøy overkroppen framover med lang rygg mens armene sveiper ut og bakover som vinger. Rett deg rolig opp, før armene fram igjen, og gjenta i jevn rytme med pusten.",
    tips: "Pust ut når du bøyer deg fram, inn når du retter deg opp. La nakken følge ryggen, ikke kikk opp."
  }
];

// Faste rutiner (vises under fanen «Rutiner»). Øvelsene kjøres i denne rekkefølgen.
window.RUTINER = [
  {
    id: "mobility-1",
    navn: "Mobilitet 1",
    beskrivelse: "Nakke, øvre nakke og nerveglidning for armene.",
    kilde: "Movement World – Neck and upper body nerve release",
    ovelser: [
      "nakkerotasjon-stottet-skulder", "sideboy-stottet-skulder", "bueskytteren", "ovre-nakke-vegg",
      "levator-toy", "median-nerveglidning", "radial-nerveglidning", "ulnar-nerveglidning"
    ]
  },
  {
    id: "mobility-2",
    navn: "Mobilitet 2",
    beskrivelse: "Skulder, bryst og underarmer, avsluttet med nerveglidning.",
    kilde: "Movement World – Neck and upper body nerve release",
    ovelser: [
      "sleeper-stretch", "utoverrotasjon-toy", "dorkarm-brysttoy", "handledd-ekstensor-toy",
      "handledd-fleksor-toy", "pronator-toy", "median-nerveglidning", "radial-nerveglidning", "ulnar-bonnestilling"
    ]
  },
  {
    id: "nakke-bryst-ribbein",
    navn: "Nakke, bryst og ribbein",
    beskrivelse: "For spenninger mellom nakke, øvre rygg og brystkasse, og stråling mot ribbein og bryst.",
    kilde: "Egen sammensetning",
    ovelser: [
      "brystrygg-skumrulle", "open-book", "traa-naala", "ribbeinspust-sidetoy",
      "scalener-toy", "lille-brystmuskel-toy", "chin-tuck", "magepust"
    ]
  },
  {
    id: "aktivering-1",
    navn: "Aktivering 1",
    beskrivelse: "Aktiverer dype nakkemuskler, skulderblad og brystrygg. To runder per øvelse med kort pause.",
    ovelser: [
      { id: "nakke-koaktivering-firefot", runder: 2 }, { id: "trapezius-mageliggende", runder: 2 },
      { id: "serratus-vegg", runder: 2 }, { id: "brystrygg-aktivering-stol", runder: 2 }
    ]
  },
  {
    id: "aktivering-2",
    navn: "Aktivering 2",
    beskrivelse: "Videre fra Aktivering 1: dype nakkebøyere, skulderblad og brystrygg med litt mer belastning. To runder per øvelse.",
    ovelser: [
      { id: "hodeloft-liggende", runder: 2 }, { id: "serratus-firefot", runder: 2 },
      { id: "trapezius-stol", runder: 2 }, { id: "brystrygg-strikk", runder: 2 }
    ]
  },
  {
    id: "spenningspunkter",
    navn: "Spenningspunkter",
    hvileDag: true,
    beskrivelse: "Selvmassasje med pinne og ball for nakke, skuldre, bryst og underarmer.",
    merknad: "Prøv alle punktene først, og jobb deretter mest med de strammeste i 3–4 uker. Bruk gjerne 2–3 minutter på et stramt punkt (trykk pause). Ikke to dager på rad, og musklene kan være ømme en dag eller to.",
    ovelser: [
      "nakke-pinne", "trapezius-pinne", "bryst-ball", "infraspinatus-ball",
      "rhomboid-ball", "underarm-fleksor-pinne", "underarm-ekstensor-pinne"
    ]
  }
];
