// Oefenronde bij Level 1: één hele ronde van een gevecht. Initiative, wie gooit, raak of mis,
// schade, en wat je zegt bij 0 hit points.
// Een eigen verzonnen gevecht; de getallen zijn oefengetallen en komen niet uit de doos.
(() => {
  // De beurt van de wolf komt óf vóór óf na de held, afhankelijk van Initiative.
  // Daarom staan deze drie stappen twee keer in de lijst, met een eigen voorwaarde en sleutel.
  const wolfBeurt = (voorwaarde, sleutel) => [
    {
      ...voorwaarde,
      soort: 'keuze',
      vraag: { nl: 'De wolf is aan de beurt. Hij springt naar de held en bijt. Wie gooit, en tegen welk getal?', en: 'It is the wolf\'s turn. It leaps at the hero and bites. Who rolls, and against which number?' },
      opties: [
        {
          label: { nl: 'De speler gooit om te ontwijken', en: 'The player rolls to dodge' },
          goed: false,
          uitleg: { nl: 'Nee. Bij een aanval gooit altijd de aanvaller. De speler gooit niets.', en: 'No. In an attack the attacker always rolls. The player rolls nothing.' },
        },
        {
          label: { nl: 'Ik gooi, tegen de Armor Class van de held', en: 'I roll, against the hero\'s Armor Class' },
          goed: true,
          uitleg: { nl: 'Klopt. Jij gooit d20 plus het aanvalsgetal van de monsterkaart, tegen de Armor Class in het rode vak op het bord van de held.', en: 'Right. You roll d20 plus the attack number on the monster card, against the Armor Class in the red box on the hero\'s board.' },
        },
        {
          label: { nl: 'Ik gooi, tegen DC 15', en: 'I roll, against DC 15' },
          goed: false,
          uitleg: { nl: 'Bijna. Jij gooit, maar bij een aanval is het doelgetal altijd de Armor Class van het doelwit.', en: 'Close. You do roll, but in an attack the target number is always the target\'s Armor Class.' },
        },
      ],
    },
    {
      ...voorwaarde,
      soort: 'worp',
      id: sleutel,
      aanval: true,
      bonus: 4,
      doel: 16,
      doelNaam: 'Armor Class',
      gooiLabel: { nl: 'Jij gooit voor de wolf', en: 'You roll for the wolf' },
      inleiding: {
        nl: 'Op de kaart van de wolf staat +4 om te raken. De held heeft Armor Class 16.',
        en: 'The wolf\'s card shows +4 to hit. The hero has Armor Class 16.',
      },
      vraag: { nl: 'Raak of mis?', en: 'Hit or miss?' },
      jaLabel: { nl: 'Raak', en: 'Hit' },
      neeLabel: { nl: 'Mis', en: 'Miss' },
    },
    {
      alleenAls: [...[].concat(voorwaarde.alleenAls ?? []), sleutel],
      alleenAlsNiet: voorwaarde.alleenAlsNiet,
      soort: 'schade',
      kritiekVan: sleutel,
      zijden: 4,
      bonus: 1,
      hp: 12,
      doelwit: { nl: 'De held', en: 'The hero' },
      inleiding: {
        nl: 'De wolf bijt raak! Op zijn kaart staat de schade: 1d4 + 1. De held heeft 12 hit points. De speler haalt de fiches van zijn bord.',
        en: 'The wolf\'s bite lands! Its card shows the damage: 1d4 + 1. The hero has 12 hit points. The player takes the tokens off their board.',
      },
    },
  ];

  window.OEFENINGEN = {
    ...(window.OEFENINGEN || {}),
    level1: {
      titel: { nl: 'Oefengevecht: de wolf op het pad', en: 'Practice fight: the wolf on the path' },
      stappen: [
        {
          soort: 'voorlees',
          tekst: {
            nl: 'Uit de struiken springt een magere wolf het pad op. Hij gromt en laat zijn tanden zien. Gooi Initiative!',
            en: 'A scrawny wolf leaps from the bushes onto the path. It growls and bares its teeth. Roll Initiative!',
          },
        },
        {
          soort: 'beurt',
          id: 'heldEerst',
          inleiding: {
            nl: 'De speler gooit d20 + 1 voor zijn held: +1 staat bij Initiative op zijn bord. Jij gooit d20 + 2 voor de wolf.',
            en: 'The player rolls d20 + 1 for their hero: +1 is the Initiative on their board. You roll d20 + 2 for the wolf.',
          },
          wie: [
            { naam: { nl: 'De held', en: 'The hero' }, bonus: 1 },
            { naam: { nl: 'De wolf', en: 'The wolf' }, bonus: 2 },
          ],
        },

        ...wolfBeurt({ alleenAlsNiet: 'heldEerst' }, 'wolfRaakEerst'),

        {
          soort: 'keuze',
          wie: { nl: 'De held is aan de beurt. De speler zegt:', en: 'It is the hero\'s turn. The player says:' },
          zegt: { nl: 'Ik ren naar de wolf toe en sla met mijn zwaard.', en: 'I run up to the wolf and strike with my sword.' },
          vraag: { nl: 'De wolf staat 4 vakjes verderop. Mag dit allemaal in één beurt?', en: 'The wolf is 4 squares away. Is all this allowed in one turn?' },
          opties: [
            {
              label: { nl: 'Ja', en: 'Yes' },
              goed: true,
              uitleg: { nl: 'Klopt. Bewegen (4 vakjes is minder dan 6) én één actie: Attack.', en: 'Right. Moving (4 squares is fewer than 6) and one action: Attack.' },
            },
            {
              label: { nl: 'Nee, alleen rennen', en: 'No, only the running' },
              goed: false,
              uitleg: { nl: 'Jawel: een beurt is bewegen plus één actie. Lopen kost geen actie.', en: 'It is: a turn is moving plus one action. Walking does not cost the action.' },
            },
          ],
        },
        {
          soort: 'worp',
          id: 'raak',
          aanval: true,
          bonus: 5,
          doel: 12,
          doelNaam: 'Armor Class',
          inleiding: {
            nl: 'De held valt aan. In de rode balk op zijn bord staat Melee Attack Rolls: + 5. Op de kaart van de wolf staat Armor Class 12.',
            en: 'The hero attacks. The red bar on their board says Melee Attack Rolls: + 5. The wolf\'s card says Armor Class 12.',
          },
          vraag: { nl: 'Raak of mis?', en: 'Hit or miss?' },
          jaLabel: { nl: 'Raak', en: 'Hit' },
          neeLabel: { nl: 'Mis', en: 'Miss' },
        },
        {
          soort: 'schade',
          alleenAls: 'raak',
          id: 'verslagen',
          kritiekVan: 'raak',
          aantal: 2,
          zijden: 6,
          bonus: 3,
          hp: 9,
          doelwit: { nl: 'De wolf', en: 'The wolf' },
          bijNul: { nl: 'De wolf is verslagen.', en: 'The wolf is defeated.' },
          inleiding: {
            nl: 'Raak! Op de wapenkaart staat de schade. In deze oefening: 2d6 + 3. Dat is twee keer de dobbelsteen met zes vlakken, plus 3. De wolf heeft 9 hit points.',
            en: 'A hit! The weapon card shows the damage. In this practice: 2d6 + 3. That is the six-sided die twice, plus 3. The wolf has 9 hit points.',
          },
        },
        {
          soort: 'vertel',
          alleenAlsNiet: 'raak',
          tekst: {
            nl: 'Je zwaard suist rakelings langs zijn vacht. De wolf springt opzij en cirkelt om je heen.',
            en: 'Your sword whistles past its fur. The wolf leaps aside and circles you.',
          },
          les: { nl: 'Mis is ook een stukje verhaal. Vertel het kort en ga door naar de volgende beurt.', en: 'A miss is a bit of story too. Tell it briefly and move on to the next turn.' },
        },
        {
          soort: 'vertel',
          alleenAls: 'verslagen',
          tekst: {
            nl: 'Je zwaard raakt de wolf vol. Hij jankt, zakt door zijn poten en blijft liggen. Het is weer stil op het pad. Wat doen jullie?',
            en: 'Your sword hits the wolf squarely. It yelps, its legs give way and it lies still. The path is quiet again. What do you do?',
          },
          les: { nl: 'Een monster op 0 hit points is verslagen. Het gevecht is voorbij en de gewone lus gaat verder.', en: 'A monster at 0 hit points is defeated. The fight is over and the ordinary loop carries on.' },
        },

        ...wolfBeurt({ alleenAls: 'heldEerst', alleenAlsNiet: 'verslagen' }, 'wolfRaakLater'),

        {
          soort: 'keuze',
          vraag: { nl: 'Stel: later op de avond zakt een held naar 0 hit points. Wat zeg je?', en: 'Suppose: later that night a hero drops to 0 hit points. What do you say?' },
          opties: [
            {
              label: { nl: '“Je held is dood.”', en: '“Your hero is dead.”' },
              goed: false,
              uitleg: { nl: 'Nee. Een held op 0 is bewusteloos. Meteen dood is hij alleen bij een heel grote klap; dat is zeldzaam.', en: 'No. A hero at 0 is unconscious. They only die at once from a very big blow; that is rare.' },
            },
            {
              label: { nl: '“Je bent bewusteloos. Begin van je eigen beurt: gooi een d20.”', en: '“You are unconscious. Start of your own turn: roll a d20.”' },
              goed: true,
              uitleg: { nl: 'Klopt. Dat is de Death Saving Throw: 10 of hoger is goed. Drie keer goed is stabiel, drie keer fout is dood.', en: 'Right. That is the Death Saving Throw: 10 or higher is a success. Three successes is stable, three failures is dead.' },
            },
            {
              label: { nl: '“Er gebeurt niets, vecht maar door.”', en: '“Nothing happens, keep fighting.”' },
              goed: false,
              uitleg: { nl: 'Nee. Op 0 hit points kan een held niets meer doen tot hij weer hit points krijgt.', en: 'No. At 0 hit points a hero cannot do anything until they get hit points back.' },
            },
          ],
        },
        {
          soort: 'einde',
          tekst: {
            nl: 'Zo gaat een ronde: wie nog meedoet, is één keer aan de beurt. Een echt gevecht is een paar van zulke rondes achter elkaar, met meer helden en meer monsters, steeds in dezelfde volgorde.',
            en: 'That is how a round goes: everyone still in the fight gets one turn. A real fight is a few such rounds in a row, with more heroes and more monsters, always in the same order.',
          },
        },
      ],
    },
  };
})();
