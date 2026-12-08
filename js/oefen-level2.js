// Oefenronde bij Level 2: het moment van level omhoog, fiches bijleggen, en Heroic Inspiration.
// Een eigen verzonnen scène; de getallen zijn oefengetallen en komen niet uit de doos.
window.OEFENINGEN = {
  ...(window.OEFENINGEN || {}),
  level2: {
    titel: { nl: 'Oefenronde: level 2 en de touwbrug', en: 'Practice round: level 2 and the rope bridge' },
    stappen: [
      {
        soort: 'keuze',
        wie: { nl: 'Jullie avond is bijna om. In je boekje staat dat de helden nu level 2 worden. Een speler vraagt:', en: 'Your evening is nearly over. Your booklet says the heroes now reach level 2. A player asks:' },
        zegt: { nl: 'Hoeveel punten hebben we eigenlijk?', en: 'How many points do we actually have?' },
        vraag: { nl: 'Wat zeg je?', en: 'What do you say?' },
        opties: [
          {
            label: { nl: '“Geen punten. Jullie zijn level 2: draai je bord om.”', en: '“No points. You are level 2: flip your board.”' },
            goed: true,
            uitleg: { nl: 'Goed. In deze doos tel je geen punten. Het avontuur zegt wanneer, jij zegt het hardop.', en: 'Good. This box counts no points. The adventure says when, you announce it.' },
          },
          {
            label: { nl: '“Even tellen hoeveel monsters jullie versloegen.”', en: '“Let me count how many monsters you beat.”' },
            goed: false,
            uitleg: { nl: 'Niet nodig. In deze doos zijn er geen punten (XP). Het boekje zegt wanneer de helden omhoog gaan.', en: 'No need. This box has no points (XP). The booklet says when the heroes go up.' },
          },
        ],
      },
      {
        soort: 'keuze',
        wie: { nl: 'De Cleric draait zijn bord om. Hij had nog 5 hit point-fiches liggen. Op level 1 was zijn maximum 8, op level 2 is het 13.', en: 'The Cleric flips their board. They still had 5 hit point tokens on it. At level 1 their maximum was 8, at level 2 it is 13.' },
        vraag: { nl: 'Hoeveel fiches legt hij erbij?', en: 'How many tokens do they add?' },
        opties: [
          {
            label: { nl: '5', en: '5' },
            goed: true,
            uitleg: { nl: 'Klopt. Het verschil: van 8 naar 13 is vijf erbij. Hij heeft er nu 10 liggen.', en: 'Right. The difference: from 8 to 13 is five more. They now have 10 on the board.' },
          },
          {
            label: { nl: '8', en: '8' },
            goed: false,
            uitleg: { nl: 'Dan heeft hij er 13, alsof hij net uitgerust is. Hij krijgt alleen het verschil tussen oud en nieuw maximum: 13 − 8 = 5.', en: 'Then they would have 13, as if freshly rested. They only get the difference between old and new maximum: 13 − 8 = 5.' },
          },
          {
            label: { nl: '13', en: '13' },
            goed: false,
            uitleg: { nl: 'Te veel: dan komt hij boven zijn maximum. Hij krijgt het verschil: 13 − 8 = 5.', en: 'Too many: that takes them over their maximum. They get the difference: 13 − 8 = 5.' },
          },
        ],
      },
      {
        soort: 'voorlees',
        tekst: {
          nl: 'Een week later. Een touwbrug hangt over een diepe kloof. Halverwege ontbreken drie planken. De wind trekt aan de touwen. Wat doen jullie?',
          en: 'A week later. A rope bridge hangs over a deep ravine. Halfway, three planks are missing. The wind tugs at the ropes. What do you do?',
        },
      },
      {
        soort: 'keuze',
        id: 'wijze',
        wie: { nl: 'De Rogue zegt:', en: 'The Rogue says:' },
        zegt: { nl: 'Ik bind een touw om mijn middel. De Fighter houdt het andere eind vast. Dan spring ik over het gat.', en: 'I tie a rope round my waist. The Fighter holds the other end. Then I jump over the gap.' },
        vraag: { nl: 'Een slim plan. Hoe laat je gooien?', en: 'A clever plan. How do you have them roll?' },
        opties: [
          {
            label: { nl: 'Athletics, met Advantage', en: 'Athletics, with Advantage' },
            goed: true,
            waarde: 'advantage',
            uitleg: { nl: 'Goed. Springen is Athletics, en het touw maakt het makkelijker: twee d20\'s, de hoogste telt.', en: 'Good. Jumping is Athletics, and the rope makes it easier: two d20s, the higher counts.' },
          },
          {
            label: { nl: 'Gewoon Athletics', en: 'Plain Athletics' },
            goed: true,
            waarde: 'gewoon',
            uitleg: { nl: 'Mag: jij beslist. Tip: een slim plan belonen met Advantage maakt spelers creatief.', en: 'Allowed: you decide. Tip: rewarding a clever plan with Advantage makes players creative.' },
          },
          {
            label: { nl: 'Niet gooien, het lukt', en: 'No roll, it works' },
            goed: false,
            uitleg: { nl: 'Het kan nog steeds mislukken, en dat is spannend. Gooien dus, maar met hulp van het plan.', en: 'It can still go wrong, and that is exciting. So roll, but with help from the plan.' },
          },
        ],
      },
      {
        soort: 'worp',
        id: 'sprong',
        bonus: 2,
        doel: 12,
        wijzeVan: 'wijze',
        inleiding: {
          nl: 'Jij zegt: “DC 12.” Op het bord van de Rogue staat +2 bij Athletics.',
          en: 'You say: “DC 12.” The Rogue\'s board shows +2 for Athletics.',
        },
      },
      {
        soort: 'vertel',
        als: 'sprong',
        gelukt: {
          tekst: { nl: 'Je zet af en vliegt over het gat. Je landt op een plank die kraakt, maar houdt. Het touw hangt nu als een leuning over de kloof.', en: 'You push off and fly over the gap. You land on a plank that creaks, but holds. The rope now hangs across the ravine like a railing.' },
          les: { nl: 'Dat was zo slim bedacht dat je de Rogue ook Heroic Inspiration geeft. Leg het op het plekje op zijn bord.', en: 'That was so cleverly thought out that you also give the Rogue Heroic Inspiration. Put it on the spot on their board.' },
        },
        mislukt: {
          tekst: { nl: 'Je springt net te kort. Het touw schiet strak, de Fighter zet zich schrap. Je bungelt boven de kloof, maar je valt niet.', en: 'You jump just short. The rope snaps tight, the Fighter braces. You dangle above the ravine, but you do not fall.' },
          les: { nl: 'Mislukt betekent niet altijd dat het slecht afloopt. Het plan was goed, dus het touw redt hem. En omdat het zo slim was, geef je de Rogue toch Heroic Inspiration.', en: 'Failure does not always mean disaster. The plan was good, so the rope saves them. And because it was so clever, you still give the Rogue Heroic Inspiration.' },
        },
      },
      {
        soort: 'keuze',
        wie: { nl: 'Even later gooit de Rogue om een slot open te maken. Een 3. De speler zegt:', en: 'A little later the Rogue rolls to open a lock. A 3. The player says:' },
        zegt: { nl: 'Ik gebruik mijn Heroic Inspiration!', en: 'I use my Heroic Inspiration!' },
        vraag: { nl: 'Wat gebeurt er?', en: 'What happens?' },
        opties: [
          {
            label: { nl: 'Opnieuw gooien; de nieuwe worp telt', en: 'Roll again; the new roll counts' },
            goed: true,
            uitleg: { nl: 'Klopt. De nieuwe worp telt, ook als die lager is. Daarna is de Heroic Inspiration op.', en: 'Right. The new roll counts, even if it is lower. Then the Heroic Inspiration is spent.' },
          },
          {
            label: { nl: 'Opnieuw gooien; de hoogste telt', en: 'Roll again; the higher counts' },
            goed: false,
            uitleg: { nl: 'Dat is Advantage. Bij Heroic Inspiration telt de nieuwe worp, wat er ook uitkomt.', en: 'That is Advantage. With Heroic Inspiration the new roll counts, whatever it is.' },
          },
          {
            label: { nl: '+5 bij de worp', en: '+5 on the roll' },
            goed: false,
            uitleg: { nl: 'Nee. Heroic Inspiration geeft geen getal erbij; je mag één dobbelsteen opnieuw gooien.', en: 'No. Heroic Inspiration adds no number; you may reroll one die.' },
          },
        ],
      },
      {
        soort: 'einde',
        tekst: { nl: 'Klaar! Je liet de helden omhoog gaan en deelde een beloning uit.', en: 'Done! You levelled up the heroes and handed out a reward.' },
      },
    ],
  },
};
