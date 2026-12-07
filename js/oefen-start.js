// Oefenronde bij de Start: de lus, wel of niet gooien, een doelgetal kiezen, Advantage.
// Een eigen verzonnen scène; de getallen zijn oefengetallen en komen niet uit de doos.
window.OEFENINGEN = {
  ...(window.OEFENINGEN || {}),
  start: {
    titel: { nl: 'Oefenronde: de kelder van de herberg', en: 'Practice round: the inn cellar' },
    stappen: [
      {
        soort: 'voorlees',
        tekst: {
          nl: 'Jullie staan in de kelder van een herberg. Het ruikt naar natte aarde. Achterin staat een kist. Ervoor ligt een grote hond te slapen. Wat doen jullie?',
          en: 'You are in the cellar of an inn. It smells of wet earth. At the back stands a chest. In front of it a big dog lies asleep. What do you do?',
        },
      },
      {
        soort: 'keuze',
        wie: { nl: 'Een speler zegt:', en: 'A player says:' },
        zegt: { nl: 'Ik steek eerst mijn fakkel aan.', en: 'I light my torch first.' },
        vraag: { nl: 'Laat je gooien?', en: 'Do you ask for a roll?' },
        opties: [
          {
            label: { nl: 'Ja, gooien', en: 'Yes, roll' },
            goed: false,
            uitleg: { nl: 'Liever niet. Een fakkel aansteken kan niet echt mislukken en er staat niets op het spel.', en: 'Better not. Lighting a torch cannot really fail and nothing is at stake.' },
          },
          {
            label: { nl: 'Nee, gewoon vertellen', en: 'No, just tell them' },
            goed: true,
            uitleg: { nl: 'Goed. Je vertelt wat het licht laat zien: tonnen, een bezem, een emmer naast de hond. Geen worp nodig.', en: 'Good. You tell them what the light shows: barrels, a broom, a bucket next to the dog. No roll needed.' },
          },
        ],
      },
      {
        soort: 'keuze',
        wie: { nl: 'Een andere speler zegt:', en: 'Another player says:' },
        zegt: { nl: 'Ik sluip langs de hond naar de kist.', en: 'I sneak past the dog to the chest.' },
        vraag: { nl: 'Laat je gooien?', en: 'Do you ask for a roll?' },
        opties: [
          {
            label: { nl: 'Ja, gooien', en: 'Yes, roll' },
            goed: true,
            uitleg: { nl: 'Goed. Het kan mislukken, en dan wordt de hond wakker. Dat is spannend.', en: 'Good. It can fail, and then the dog wakes up. That is exciting.' },
          },
          {
            label: { nl: 'Nee, het lukt gewoon', en: 'No, it just works' },
            goed: false,
            uitleg: { nl: 'Dan mis je iets spannends: de hond kan wakker worden, en dat verandert het verhaal. Hier past een worp.', en: 'Then you miss something exciting: the dog might wake up, and that changes the story. A roll fits here.' },
          },
        ],
      },
      {
        soort: 'keuze',
        id: 'dc',
        vraag: { nl: 'De hond slaapt diep. Welk doelgetal (DC) noem je?', en: 'The dog is fast asleep. Which target number (DC) do you name?' },
        opties: [
          {
            label: { nl: 'DC 10', en: 'DC 10' },
            goed: true,
            waarde: 10,
            uitleg: { nl: 'Prima. De hond slaapt diep, dus het is makkelijk: 10.', en: 'Fine. The dog is fast asleep, so it is easy: 10.' },
          },
          {
            label: { nl: 'DC 15', en: 'DC 15' },
            goed: true,
            waarde: 15,
            uitleg: { nl: 'Kan ook. Dan vind jij het best lastig, bijvoorbeeld omdat de vloer kraakt. Jij bent de spelleider.', en: 'That works too. You judge it fairly tricky, perhaps because the floor creaks. You are the Dungeon Master.' },
          },
          {
            label: { nl: 'DC 20', en: 'DC 20' },
            goed: false,
            uitleg: { nl: 'Te hoog. 20 is voor iets wat echt moeilijk is. Langs een hond sluipen die diep slaapt is dat niet.', en: 'Too high. 20 is for something really hard. Sneaking past a dog that is fast asleep is not that.' },
          },
        ],
      },
      {
        soort: 'keuze',
        id: 'wijze',
        wie: { nl: 'Een derde speler zegt:', en: 'A third player says:' },
        zegt: { nl: 'Ik leg zachtjes een worst bij de trap. Als de hond wakker wordt, kijkt hij daarheen.', en: 'I quietly put a sausage by the stairs. If the dog wakes up, it will look that way.' },
        vraag: { nl: 'Een slim plan dat helpt. Wat geef je de sluiper?', en: 'A clever plan that helps. What do you give the sneaker?' },
        opties: [
          {
            label: { nl: 'Advantage', en: 'Advantage' },
            goed: true,
            waarde: 'advantage',
            uitleg: { nl: 'Goed. Hulp of een slim plan: twee keer gooien, de hoogste telt.', en: 'Good. Help or a clever plan: roll twice, the higher counts.' },
          },
          {
            label: { nl: 'Disadvantage', en: 'Disadvantage' },
            goed: false,
            uitleg: { nl: 'Nee, dat is voor als het moeilijker wordt. Dit plan maakt het juist makkelijker.', en: 'No, that is for when things get harder. This plan makes it easier.' },
          },
          {
            label: { nl: 'Niets extra', en: 'Nothing extra' },
            goed: true,
            waarde: 'gewoon',
            uitleg: { nl: 'Dat mag: jij beslist. De sluiper gooit dan gewoon één d20. Tip: als je slimme plannen beloont met Advantage, gaan je vrienden er meer bedenken.', en: 'That is allowed: you decide. The sneaker then rolls one d20 as normal. Tip: if you reward clever plans with Advantage, your friends will come up with more.' },
          },
        ],
      },
      {
        soort: 'worp',
        id: 'sluip',
        bonus: 2,
        doelVan: 'dc',
        wijzeVan: 'wijze',
        inleiding: { nl: 'Jij zegt: “Gooi Stealth.” In de linkerkolom van zijn bord staat +2 Stealth. Je noemt het doelgetal en laat gooien.', en: 'You say: “Roll Stealth.” The left column of their board shows +2 Stealth. You name the target number and ask for the roll.' },
      },
      {
        soort: 'vertel',
        als: 'sluip',
        gelukt: {
          tekst: { nl: 'Je glipt langs de hond. Hij zucht in zijn slaap. Je tilt het deksel van de kist op: tien goudstukken glinsteren in het licht. Wat doe je?', en: 'You slip past the dog. It sighs in its sleep. You lift the lid of the chest: ten gold pieces glint in the light. What do you do?' },
          les: { nl: 'Zie je: je eindigt weer met “Wat doe je?”. De lus begint opnieuw.', en: 'See: you end with “What do you do?” again. The loop starts over.' },
        },
        mislukt: {
          tekst: { nl: 'Je voet stoot tegen de emmer. De hond tilt zijn kop op en gromt. Wat doen jullie?', en: 'Your foot knocks the bucket. The dog lifts its head and growls. What do you do?' },
          les: { nl: 'Mislukt is niet het einde. Het verhaal gaat alleen een andere kant op, en vaak een leukere.', en: 'Failure is not the end. The story just goes another way, often a better one.' },
        },
      },
      {
        soort: 'einde',
        tekst: {
          nl: 'Dat was het hele spel in het klein: beschrijven, luisteren, soms gooien, vertellen. Aan tafel doe je precies dit, alleen langer.',
          en: 'That was the whole game in miniature: describe, listen, sometimes roll, tell. At the table you do exactly this, only longer.',
        },
      },
    ],
  },
};
