// Oefenronde bij Level 3: een kant van het nieuwe bord kiezen, en Concentration vasthouden.
// Een eigen verzonnen scène; de getallen zijn oefengetallen en komen niet uit de doos.
window.OEFENINGEN = {
  ...(window.OEFENINGEN || {}),
  level3: {
    titel: { nl: 'Oefenronde: level 3 en de spreuk die blijft', en: 'Practice round: level 3 and the spell that lasts' },
    stappen: [
      {
        soort: 'keuze',
        wie: { nl: 'De helden worden level 3. De Fighter pakt zijn nieuwe bord, kijkt naar beide kanten en zegt:', en: 'The heroes reach level 3. The Fighter picks up their new board, looks at both sides and says:' },
        zegt: { nl: 'Welke kant moet ik nemen?', en: 'Which side should I take?' },
        vraag: { nl: 'Wat doe je?', en: 'What do you do?' },
        opties: [
          {
            label: { nl: 'Samen beide kanten lezen; de speler kiest', en: 'Read both sides together; the player chooses' },
            goed: true,
            uitleg: { nl: 'Goed. Het is zijn held. Jij helpt lezen, hij kiest. Die kant blijft daarna boven liggen.', en: 'Good. It is their hero. You help read, they choose. That side then stays face up.' },
          },
          {
            label: { nl: 'Ik kies de sterkste kant voor hem', en: 'I pick the strongest side for them' },
            goed: false,
            uitleg: { nl: 'Liever niet. Er is geen foute kant, en kiezen is juist leuk. Laat de speler het doen.', en: 'Better not. There is no wrong side, and choosing is the fun part. Let the player do it.' },
          },
          {
            label: { nl: 'Gooi een d20: hoog is kant A', en: 'Roll a d20: high is side A' },
            goed: false,
            uitleg: { nl: 'Dan beslist het toeval over iets wat de speler zelf mag kiezen. Lees samen, en laat hem kiezen.', en: 'Then chance decides something the player gets to choose. Read together, and let them pick.' },
          },
        ],
      },
      {
        soort: 'voorlees',
        tekst: {
          nl: 'In een donkere gang houdt de Cleric een spreuk vast die de groep beschermt. Op de kaart staat Concentration. Uit het donker stapt een skelet met een roestig zwaard.',
          en: 'In a dark corridor the Cleric holds a spell that protects the group. The card says Concentration. A skeleton with a rusty sword steps out of the dark.',
        },
      },
      {
        soort: 'keuze',
        wie: { nl: 'De Cleric is aan de beurt. De speler zegt:', en: 'It is the Cleric\'s turn. The player says:' },
        zegt: { nl: 'Ik doe nog een spreuk. Ook met Concentration op de kaart.', en: 'I cast another spell. It also says Concentration on the card.' },
        vraag: { nl: 'Wat gebeurt er met de eerste spreuk?', en: 'What happens to the first spell?' },
        opties: [
          {
            label: { nl: 'Die stopt', en: 'It ends' },
            goed: true,
            uitleg: { nl: 'Klopt. Eén Concentration-spreuk tegelijk. De nieuwe komt op de plek op het bord, de oude kaart gaat eraf.', en: 'Right. One Concentration spell at a time. The new one goes on the spot on the board, the old card comes off.' },
          },
          {
            label: { nl: 'Allebei blijven werken', en: 'Both keep working' },
            goed: false,
            uitleg: { nl: 'Nee. Een held kan maar één Concentration-spreuk tegelijk vasthouden.', en: 'No. A hero can hold only one Concentration spell at a time.' },
          },
        ],
      },
      {
        soort: 'keuze',
        wie: { nl: 'Het skelet slaat de Cleric: 7 schade. De speler haalt 7 fiches van zijn bord.', en: 'The skeleton hits the Cleric: 7 damage. The player takes 7 tokens off their board.' },
        vraag: { nl: 'Moet de Cleric nu iets gooien voor zijn spreuk? Zo ja, tegen welk doelgetal?', en: 'Must the Cleric now roll for their spell? If so, against which target number?' },
        opties: [
          {
            label: { nl: 'Ja, CON Save tegen DC 10', en: 'Yes, CON Save against DC 10' },
            goed: true,
            uitleg: { nl: 'Klopt. Bij schade een Constitution saving throw. Het doelgetal is 10, of de helft van de schade als dat meer is. De helft van 7 is minder dan 10, dus 10.', en: 'Right. On damage, a Constitution saving throw. The target is 10, or half the damage if that is more. Half of 7 is less than 10, so 10.' },
          },
          {
            label: { nl: 'Ja, tegen DC 7', en: 'Yes, against DC 7' },
            goed: false,
            uitleg: { nl: 'Bijna. Het doelgetal is nooit lager dan 10. Pas bij heel veel schade (22 of meer) wordt het hoger.', en: 'Close. The target is never lower than 10. Only with a lot of damage (22 or more) does it go higher.' },
          },
          {
            label: { nl: 'Nee, de spreuk loopt gewoon door', en: 'No, the spell just keeps going' },
            goed: false,
            uitleg: { nl: 'Bij schade moet hij gooien om de spreuk vast te houden. Dat staat ook op zijn bord.', en: 'On damage they must roll to keep hold of the spell. It is on their board too.' },
          },
        ],
      },
      {
        soort: 'worp',
        id: 'vast',
        bonus: 1,
        doel: 10,
        doelNaam: 'DC',
        inleiding: {
          nl: 'Op het bord van de Cleric staat +1 bij CON Save. Doelgetal 10.',
          en: 'The Cleric\'s board shows +1 for CON Save. Target number 10.',
        },
      },
      {
        soort: 'vertel',
        als: 'vast',
        gelukt: {
          tekst: { nl: 'Je wankelt van de klap, maar je bijt op je tanden. Het licht om jullie heen blijft branden.', en: 'You stagger from the blow, but you grit your teeth. The light around you keeps burning.' },
          les: { nl: 'Gelukt: de spreuk blijft. De kaart blijft op het bord liggen.', en: 'Success: the spell stays. The card stays on the board.' },
        },
        mislukt: {
          tekst: { nl: 'De klap haalt je uit je gebed. Het licht om jullie heen flakkert en dooft.', en: 'The blow breaks your prayer. The light around you flickers and goes out.' },
          les: { nl: 'Mislukt: de spreuk stopt. De kaart gaat van de Concentration-plek af.', en: 'Failure: the spell ends. The card comes off the Concentration spot.' },
        },
      },
      {
        soort: 'einde',
        tekst: { nl: 'Klaar! Je hielp kiezen en hield bij of een spreuk bleef.', en: 'Done! You helped choose and kept track of whether a spell held.' },
      },
    ],
  },
};
