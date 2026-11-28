// Meditasjoner (fanen «Meditasjon»).
//
// Felter:
//   id, navn, beskrivelse
//   varighet   sekunder totalt
//   pust       valgfritt: { inn, ut, fra, til } – viser pustesirkel med takt (sekunder)
//   deler      [{ t: sekunder fra start, tekst }] – vises og leses opp når tiden kommer

(() => {
  // Progressiv avspenning bygges fra en liste over muskelgrupper
  const grupper = [
    ['Hendene', 'Knyt nevene.'],
    ['Armene', 'Bøy armene og press albuene inn mot kroppen.'],
    ['Skuldrene', 'Trekk skuldrene opp mot ørene.'],
    ['Skulderbladene', 'Press skulderbladene forsiktig sammen bak.'],
    ['Nakken', 'Trekk haken lett inn, bare med halv styrke.'],
    ['Kjeven', 'Bit tennene lett sammen.'],
    ['Ansiktet', 'Knip øynene sammen og rynk pannen.'],
    ['Magen', 'Stram magen.'],
    ['Bena', 'Stram lårene og trekk tærne mot deg.'],
    ['Hele kroppen', 'Stram hele kroppen samtidig, uten å holde pusten.'],
  ];
  const slipp = [
    'Slipp. Kjenn forskjellen.',
    'Slipp helt. La det bli tungt.',
    'Slipp, og pust rolig ut.',
  ];
  const pmr = [{ t: 0, tekst: 'Sitt eller ligg godt. Du skal stramme én muskelgruppe om gangen i omtrent fem sekunder, ikke for hardt, og så slippe helt. Legg merke til forskjellen mellom spent og avslappet.' }];
  grupper.forEach(([navn, gjor], i) => {
    const t = 30 + i * 45;
    pmr.push({ t, tekst: `${navn}. ${gjor} Hold.` });
    pmr.push({ t: t + 6, tekst: slipp[i % slipp.length] });
    pmr.push({ t: t + 26, tekst: 'Pust ut, og slipp enda litt mer.' });
  });
  pmr.push(
    { t: 485, tekst: 'Ligg stille og kjenn hele kroppen, tung og avslappet. Pust rolig inn og ut.' },
    { t: 545, tekst: 'Legg merke til skuldrene, nakken og kjeven. Er de fortsatt myke?' },
    { t: 575, tekst: 'Begynn å bevege fingre og tær litt. Strekk deg rolig når du er klar.' },
  );

  window.MEDITASJONER = [
    {
      id: 'resonanspust',
      navn: 'Rolig pust',
      beskrivelse: 'Følg sirkelen: 4 sekunder inn, 6 sekunder ut. Lang utpust roer nervesystemet. Få ord, fint når du er sliten eller lydsensitiv.',
      varighet: 600,
      pust: { inn: 4, ut: 6, fra: 25, til: 580 },
      deler: [
        { t: 0, tekst: 'Sett eller legg deg godt til rette. Lukk øynene om du vil. Følg sirkelen: pust inn når den vokser, og ut når den krymper.' },
        { t: 120, tekst: 'Pust gjennom nesen. La utpusten være litt lengre, helt uten anstrengelse.' },
        { t: 240, tekst: 'Hvis tankene vandrer, er det helt greit. Legg merke til det, og kom tilbake til pusten.' },
        { t: 360, tekst: 'Slipp skuldrene. La kjeven være myk og tunga hvile i munnen.' },
        { t: 480, tekst: 'Fortsett i ditt eget tempo.' },
        { t: 580, tekst: 'Slipp rytmen og pust helt naturlig. Kjenn etter hvordan kroppen har det nå.' },
      ],
    },
    {
      id: 'kroppsskanning',
      navn: 'Kroppsskanning',
      beskrivelse: 'Rolig gjennomgang av kroppen med ekstra tid i kjeve, bakhode, nakke, skuldre og brystkasse. Legg merke til og slipp, uten å gjøre noe aktivt.',
      varighet: 600,
      deler: [
        { t: 0, tekst: 'Legg deg på ryggen eller sitt godt. Lukk øynene. Kjenn at underlaget bærer deg. Du trenger ikke holde deg oppe selv.' },
        { t: 40, tekst: 'Pust rolig. Legg merke til pusten, uten å endre den.' },
        { t: 75, tekst: 'Flytt oppmerksomheten til føttene. Tærne, fotsålene og hælene. Bare legg merke til det som er der.' },
        { t: 115, tekst: 'Videre opp i leggene og knærne. Kjenner du spenning, la den få være der, og se om den kan slippe litt med neste utpust.' },
        { t: 155, tekst: 'Lårene og hoftene. La bena bli tunge.' },
        { t: 190, tekst: 'Magen. Kjenn at den hever seg når du puster inn, og senker seg når du puster ut.' },
        { t: 230, tekst: 'Brystkassen og ribbeina. Kjenn hvordan brystkassen utvider seg i alle retninger når du puster inn.' },
        { t: 270, tekst: 'Hendene og armene. La dem hvile tungt, helt uten å holde på noe.' },
        { t: 305, tekst: 'Skuldrene. Legg merke til om de er trukket opp mot ørene. La dem synke ned og ut mot sidene for hver utpust.' },
        { t: 350, tekst: 'Nakken. Sidene av nakken, og baksiden. Du trenger ikke rette på noe. Bare la den hvile.' },
        { t: 395, tekst: 'Overgangen mellom nakke og bakhode. Se for deg at det blir mer plass her, og at hodet blir tungt og bæres av underlaget.' },
        { t: 445, tekst: 'Kjeven. La tennene skille litt fra hverandre, og tunga hvile i munnen.' },
        { t: 485, tekst: 'Ansiktet, rundt øynene og pannen. La alt bli mykt.' },
        { t: 520, tekst: 'Kjenn hele kroppen samlet, fra hodet til føttene. Pust rolig inn og ut.' },
        { t: 570, tekst: 'Begynn å bevege fingre og tær litt. Strekk deg rolig når du er klar.' },
      ],
    },
    {
      id: 'progressiv-avspenning',
      navn: 'Progressiv avspenning',
      beskrivelse: 'Stram en muskelgruppe i 5 sekunder og slipp helt. Gjør det lettere å kjenne og slippe spenning, særlig i skuldre, nakke og kjeve.',
      varighet: 600,
      deler: pmr,
    },
  ];
})();
