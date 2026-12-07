// Oefenronde bij Level 1: Initiative, een beurt, raak of mis, schade, 0 hit points.
// Een eigen verzonnen gevecht; de getallen zijn oefengetallen en komen niet uit de doos.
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
        inleiding: {
          nl: 'De speler gooit d20 + 1 voor zijn held. Jij gooit d20 + 2 voor de wolf.',
          en: 'The player rolls d20 + 1 for their hero. You roll d20 + 2 for the wolf.',
        },
        wie: [
          { naam: { nl: 'De held', en: 'The hero' }, bonus: 1 },
          { naam: { nl: 'De wolf', en: 'The wolf' }, bonus: 2 },
        ],
      },
      {
        soort: 'keuze',
        wie: { nl: 'De held is aan de beurt. De speler zegt:', en: 'It is the hero\'s turn. The player says:' },
        zegt: { nl: 'Ik ren naar de wolf toe en sla met mijn zwaard.', en: 'I run up to the wolf and strike with my sword.' },
        vraag: { nl: 'De wolf staat 4 vakjes verderop. Mag dit allemaal in één beurt?', en: 'The wolf is 4 squares away. Is all this allowed in one turn?' },
        opties: [
          {
            label: { nl: 'Ja', en: 'Yes' },
            goed: true,
            uitleg: { nl: 'Klopt. Bewegen (4 vakjes is minder dan 6) én één actie: aanvallen.', en: 'Right. Moving (4 squares is fewer than 6) and one action: the attack.' },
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
        bonus: 5,
        doel: 12,
        doelNaam: 'Armor Class',
        inleiding: {
          nl: 'De held valt aan. Op zijn bord staat +5 om te raken. De wolf heeft Armor Class 12.',
          en: 'The hero attacks. Their board shows +5 to hit. The wolf has Armor Class 12.',
        },
        vraag: { nl: 'Raak of mis?', en: 'Hit or miss?' },
        jaLabel: { nl: 'Raak', en: 'Hit' },
        neeLabel: { nl: 'Mis', en: 'Miss' },
      },
      {
        soort: 'schade',
        alleenAls: 'raak',
        id: 'verslagen',
        zijden: 8,
        bonus: 3,
        hp: 9,
        inleiding: {
          nl: 'Raak! Op de kaart van het zwaard staat de schade: 1d8 + 3. De wolf heeft 9 hit points.',
          en: 'A hit! The sword card shows the damage: 1d8 + 3. The wolf has 9 hit points.',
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
      {
        soort: 'keuze',
        alleenAlsNiet: 'verslagen',
        vraag: { nl: 'Nu is de wolf aan de beurt. Hij bijt naar de held. Wie gooit, en tegen welk getal?', en: 'Now it is the wolf\'s turn. It bites at the hero. Who rolls, and against which number?' },
        opties: [
          {
            label: { nl: 'De speler gooit om te ontwijken', en: 'The player rolls to dodge' },
            goed: false,
            uitleg: { nl: 'Nee. Bij een aanval gooit altijd de aanvaller. De speler gooit niets.', en: 'No. In an attack the attacker always rolls. The player rolls nothing.' },
          },
          {
            label: { nl: 'Ik gooi, tegen de Armor Class van de held', en: 'I roll, against the hero\'s Armor Class' },
            goed: true,
            uitleg: { nl: 'Klopt. Jij gooit d20 plus het aanvalsgetal van de monsterkaart, tegen de Armor Class op het bord van de held.', en: 'Right. You roll d20 plus the attack number on the monster card, against the Armor Class on the hero\'s board.' },
          },
          {
            label: { nl: 'Ik gooi, tegen DC 15', en: 'I roll, against DC 15' },
            goed: false,
            uitleg: { nl: 'Bijna. Jij gooit, maar bij een aanval is het doelgetal altijd de Armor Class van het doelwit.', en: 'Close. You do roll, but in an attack the target number is always the target\'s Armor Class.' },
          },
        ],
      },
      {
        soort: 'keuze',
        vraag: { nl: 'Stel: later op de avond zakt een held naar 0 hit points. Wat zeg je?', en: 'Suppose: later that night a hero drops to 0 hit points. What do you say?' },
        opties: [
          {
            label: { nl: '“Je held is dood.”', en: '“Your hero is dead.”' },
            goed: false,
            uitleg: { nl: 'Nee. Een held op 0 is bewusteloos, niet dood.', en: 'No. A hero at 0 is unconscious, not dead.' },
          },
          {
            label: { nl: '“Je bent bewusteloos. Begin van je beurt: gooi een d20.”', en: '“You are unconscious. Start of your turn: roll a d20.”' },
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
          nl: 'Dat was een heel gevecht: Initiative, een beurt, raak of mis, schade. Meer is het niet. Speel het nog een keer, het loopt elke keer anders.',
          en: 'That was a whole fight: Initiative, a turn, hit or miss, damage. There is no more to it. Play it again; it goes differently every time.',
        },
      },
    ],
  },
};
