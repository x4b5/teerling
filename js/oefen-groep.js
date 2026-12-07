// Tweede oefengevecht bij Level 1: drie helden tegen twee monsters, één hele ronde.
// Oefent: één Initiative-worp voor gelijke monsters, gelijkspel tussen held en monster,
// Sneak Attack, elk monster een eigen aanval, Opportunity Attack, en een spreuk met een
// saving throw. Een eigen verzonnen gevecht; de getallen zijn oefengetallen, niet uit de doos.
window.OEFENINGEN = {
  ...(window.OEFENINGEN || {}),
  groep: {
    titel: { nl: 'Oefengevecht: twee ratten in de kelder', en: 'Practice fight: two rats in the cellar' },
    stappen: [
      {
        soort: 'voorlees',
        tekst: {
          nl: 'Achter de tonnen piept iets. Twee ratten, zo groot als honden, schieten tevoorschijn. Eén springt op de Fighter af, de ander op de Cleric. Gooi Initiative!',
          en: 'Something squeaks behind the barrels. Two rats, as big as dogs, dart out. One leaps at the Fighter, the other at the Cleric. Roll Initiative!',
        },
      },
      {
        soort: 'keuze',
        vraag: { nl: 'De spelers gooien elk voor hun held. Hoe vaak gooi jij voor de twee ratten?', en: 'The players each roll for their hero. How many times do you roll for the two rats?' },
        opties: [
          {
            label: { nl: 'Eén keer, voor allebei', en: 'Once, for both' },
            goed: true,
            uitleg: { nl: 'Klopt. Monsters van dezelfde soort gooien samen één keer. Ze zijn dus na elkaar aan de beurt.', en: 'Right. Monsters of the same kind roll once together. So they act one after the other.' },
          },
          {
            label: { nl: 'Twee keer, voor elke rat apart', en: 'Twice, once per rat' },
            goed: true,
            uitleg: { nl: 'Mag ook, maar het maakt het lastiger om bij te houden. Makkelijker: gelijke monsters gooien samen één keer. Dat doen we hier.', en: 'Allowed too, but harder to keep track of. Easier: identical monsters roll once together. That is what we do here.' },
          },
        ],
      },
      {
        soort: 'keuze',
        wie: { nl: 'De worpen: Rogue 15, ratten 11, Fighter 11, Cleric 4.', en: 'The rolls: Rogue 15, rats 11, Fighter 11, Cleric 4.' },
        vraag: { nl: 'De ratten en de Fighter hebben allebei 11. Wie is eerst?', en: 'The rats and the Fighter both have 11. Who goes first?' },
        opties: [
          {
            label: { nl: 'Ik kies', en: 'I choose' },
            goed: true,
            uitleg: { nl: 'Klopt. Held tegen monster: de spelleider kiest. Jij zegt: “De ratten zijn sneller.” Op de Combat Tracker: Rogue, ratten, Fighter, Cleric.', en: 'Right. Hero against monster: the Dungeon Master chooses. You say: “The rats are quicker.” On the Combat Tracker: Rogue, rats, Fighter, Cleric.' },
          },
          {
            label: { nl: 'Opnieuw gooien', en: 'Roll again' },
            goed: false,
            uitleg: { nl: 'Niet nodig. Bij een gelijkspel tussen een held en een monster kies jij gewoon.', en: 'Not needed. With a tie between a hero and a monster you simply choose.' },
          },
          {
            label: { nl: 'Altijd de held eerst', en: 'Always the hero first' },
            goed: false,
            uitleg: { nl: 'Dat is aardig, maar geen regel. Held tegen monster: jij kiest.', en: 'That is kind, but not a rule. Hero against monster: you choose.' },
          },
        ],
      },
      {
        soort: 'keuze',
        wie: { nl: 'De Rogue is als eerste aan de beurt. De speler zegt:', en: 'The Rogue goes first. The player says:' },
        zegt: { nl: 'Ik schiet met mijn Shortbow op de rat bij de Cleric.', en: 'I shoot the rat by the Cleric with my Shortbow.' },
        vraag: { nl: 'De Cleric staat naast die rat. Mag de Rogue Sneak Attack gebruiken als hij raakt?', en: 'The Cleric stands next to that rat. May the Rogue use Sneak Attack if they hit?' },
        opties: [
          {
            label: { nl: 'Ja: een vriend staat naast het doelwit', en: 'Yes: a friend is next to the target' },
            goed: true,
            uitleg: { nl: 'Klopt. Een wapen voor afstand, en een vriend naast het doelwit: 1d6 extra schade, één keer per beurt.', en: 'Right. A ranged weapon, and a friend next to the target: 1d6 extra damage, once per turn.' },
          },
          {
            label: { nl: 'Nee, alleen met Advantage', en: 'No, only with Advantage' },
            goed: false,
            uitleg: { nl: 'Advantage is één manier. Een vriend naast het doelwit is de andere. Die staat er: de Cleric.', en: 'Advantage is one way. A friend next to the target is the other. There is one: the Cleric.' },
          },
          {
            label: { nl: 'Nee, niet met een boog', en: 'No, not with a bow' },
            goed: false,
            uitleg: { nl: 'Jawel. Sneak Attack mag met een wapen voor afstand, of met een wapen waarop Finesse staat.', en: 'It may. Sneak Attack works with a ranged weapon, or with a weapon marked Finesse.' },
          },
        ],
      },
      {
        soort: 'worp',
        id: 'pijl',
        aanval: true,
        bonus: 5,
        doel: 12,
        doelNaam: 'Armor Class',
        inleiding: {
          nl: 'In de rode balk van de Rogue staat + 5. Op de kaart van de rat staat Armor Class 12.',
          en: 'The Rogue\'s red bar says + 5. The rat\'s card says Armor Class 12.',
        },
        vraag: { nl: 'Raak of mis?', en: 'Hit or miss?' },
        jaLabel: { nl: 'Raak', en: 'Hit' },
        neeLabel: { nl: 'Mis', en: 'Miss' },
      },
      {
        alleenAls: 'pijl',
        soort: 'schade',
        id: 'ratWeg',
        kritiekVan: 'pijl',
        aantal: 2,
        zijden: 6,
        bonus: 3,
        hp: 7,
        doelwit: { nl: 'De rat', en: 'The rat' },
        bijNul: { nl: 'Die rat is verslagen. Fiche van tafel.', en: 'That rat is defeated. Token off the table.' },
        inleiding: {
          nl: 'Raak! De kaart van de boog zegt 1d6 + 3. Sneak Attack geeft 1d6 extra. Samen: 2d6 + 3. De rat heeft 7 hit points.',
          en: 'A hit! The bow card says 1d6 + 3. Sneak Attack adds 1d6. Together: 2d6 + 3. The rat has 7 hit points.',
        },
      },
      {
        alleenAlsNiet: 'pijl',
        soort: 'vertel',
        tekst: {
          nl: 'De pijl zoeft langs de rat en blijft trillend in een ton steken.',
          en: 'The arrow whizzes past the rat and sticks, quivering, in a barrel.',
        },
        les: { nl: 'Mis: geen schade, en dus ook geen Sneak Attack. De Rogue mag het volgende beurt opnieuw proberen.', en: 'A miss: no damage, so no Sneak Attack either. The Rogue can try again next turn.' },
      },
      {
        soort: 'keuze',
        wie: { nl: 'Nu de ratten. Ze zijn samen aan de beurt.', en: 'Now the rats. Their turn comes together.' },
        vraag: { nl: 'Hoe doe je hun aanvallen?', en: 'How do you do their attacks?' },
        opties: [
          {
            label: { nl: 'Elke rat een eigen aanval, na elkaar', en: 'Each rat its own attack, one after the other' },
            goed: true,
            uitleg: { nl: 'Klopt. Ze delen de plek in de volgorde, maar elke rat beweegt en valt zelf aan. Een verslagen rat doet niets meer.', en: 'Right. They share a place in the order, but each rat moves and attacks on its own. A defeated rat does nothing more.' },
          },
          {
            label: { nl: 'Eén aanval voor allebei samen', en: 'One attack for both together' },
            goed: false,
            uitleg: { nl: 'Nee. Alleen Initiative gooi je samen. Aanvallen doet elke rat apart.', en: 'No. Only Initiative is rolled together. Each rat attacks separately.' },
          },
        ],
      },
      {
        soort: 'worp',
        id: 'beet',
        aanval: true,
        bonus: 4,
        doel: 16,
        doelNaam: 'Armor Class',
        gooiLabel: { nl: 'Jij gooit voor de rat bij de Fighter', en: 'You roll for the rat by the Fighter' },
        inleiding: {
          nl: 'De rat bij de Fighter bijt. Op de kaart van de rat staat + 4 om te raken. De Fighter heeft Armor Class 16.',
          en: 'The rat by the Fighter bites. The rat\'s card says + 4 to hit. The Fighter has Armor Class 16.',
        },
        vraag: { nl: 'Raak of mis?', en: 'Hit or miss?' },
        jaLabel: { nl: 'Raak', en: 'Hit' },
        neeLabel: { nl: 'Mis', en: 'Miss' },
      },
      {
        alleenAls: 'beet',
        soort: 'schade',
        kritiekVan: 'beet',
        zijden: 4,
        bonus: 2,
        hp: 12,
        doelwit: { nl: 'De Fighter', en: 'The Fighter' },
        inleiding: {
          nl: 'Raak! Schade van de rat: 1d4 + 2. De Fighter heeft 12 hit points. De speler haalt de fiches eraf.',
          en: 'A hit! The rat\'s damage: 1d4 + 2. The Fighter has 12 hit points. The player takes the tokens off.',
        },
      },
      {
        alleenAlsNiet: 'ratWeg',
        soort: 'vertel',
        tekst: {
          nl: 'De andere rat hapt naar de Cleric, maar blijft hangen in zijn mantel.',
          en: 'The other rat snaps at the Cleric, but gets caught in their cloak.',
        },
        les: { nl: 'De tweede rat leeft nog, dus die valt ook aan. Hier hebben we hem laten missen, zodat de ronde kort blijft. Aan tafel gooi je gewoon.', en: 'The second rat is still alive, so it attacks too. Here we had it miss to keep the round short. At the table you just roll.' },
      },
      {
        soort: 'keuze',
        wie: { nl: 'De Fighter is aan de beurt. Hij staat naast een rat. De speler zegt:', en: 'It is the Fighter\'s turn. They stand next to a rat. The player says:' },
        zegt: { nl: 'Ik loop naar de Cleric toe om hem te beschermen.', en: 'I walk over to the Cleric to protect them.' },
        vraag: { nl: 'Wat gebeurt er als hij zomaar wegloopt bij de rat?', en: 'What happens if they just walk away from the rat?' },
        opties: [
          {
            label: { nl: 'De rat mag één keer extra bijten', en: 'The rat gets one extra bite' },
            goed: true,
            uitleg: { nl: 'Klopt: een Opportunity Attack. Wil de Fighter dat niet, dan kiest hij als actie Disengage. Dan loopt hij veilig weg, maar slaat hij deze beurt niet.', en: 'Right: an Opportunity Attack. If the Fighter does not want that, they take the Disengage action. Then they walk away safely, but do not strike this turn.' },
          },
          {
            label: { nl: 'Niets, lopen mag altijd', en: 'Nothing, walking is always fine' },
            goed: false,
            uitleg: { nl: 'Bijna altijd. Maar wie wegloopt bij een vijand die naast hem staat, krijgt een Opportunity Attack, tenzij hij Disengage doet.', en: 'Nearly always. But whoever walks away from an enemy next to them gets an Opportunity Attack, unless they Disengage.' },
          },
          {
            label: { nl: 'Hij moet eerst gooien om weg te komen', en: 'They must roll first to get away' },
            goed: false,
            uitleg: { nl: 'Nee. Hij gooit niets. De rat mag wel één keer extra aanvallen (Opportunity Attack), tenzij de Fighter Disengage doet.', en: 'No. They roll nothing. The rat does get one extra attack (Opportunity Attack), unless the Fighter Disengages.' },
          },
        ],
      },
      {
        soort: 'keuze',
        wie: { nl: 'De Fighter blijft toch staan en slaat zijn rat. Dan de Cleric. De speler zegt:', en: 'The Fighter stays put after all and strikes their rat. Then the Cleric. The player says:' },
        zegt: { nl: 'Ik doe een spreuk op de rat. Op de kaart staat Dexterity saving throw.', en: 'I cast a spell on the rat. The card says Dexterity saving throw.' },
        vraag: { nl: 'Wie gooit?', en: 'Who rolls?' },
        opties: [
          {
            label: { nl: 'Ik, voor de rat', en: 'I do, for the rat' },
            goed: true,
            uitleg: { nl: 'Klopt. Bij een saving throw gooit het doelwit. Jij gooit voor de rat: d20 plus zijn DEX Save, tegen de Spell Save DC van de Cleric.', en: 'Right. With a saving throw the target rolls. You roll for the rat: d20 plus its DEX Save, against the Cleric\'s Spell Save DC.' },
          },
          {
            label: { nl: 'De Cleric, tegen de Armor Class', en: 'The Cleric, against the Armor Class' },
            goed: false,
            uitleg: { nl: 'Dat is een gewone aanval. Staat er saving throw, dan gooit het doelwit, tegen de Spell Save DC.', en: 'That is an ordinary attack. If it says saving throw, the target rolls, against the Spell Save DC.' },
          },
        ],
      },
      {
        soort: 'worp',
        id: 'weerstaan',
        bonus: 2,
        doel: 13,
        doelNaam: 'Spell Save DC',
        gooiLabel: { nl: 'Jij gooit voor de rat', en: 'You roll for the rat' },
        inleiding: {
          nl: 'Op de kaart van de rat staat DEX Save + 2. In de rode balk van de Cleric staat Spell Save DC 13.',
          en: 'The rat\'s card says DEX Save + 2. The Cleric\'s red bar says Spell Save DC 13.',
        },
        vraag: { nl: 'Weerstaat de rat de spreuk?', en: 'Does the rat resist the spell?' },
        jaLabel: { nl: 'Weerstaan', en: 'Resisted' },
        neeLabel: { nl: 'Niet weerstaan', en: 'Not resisted' },
      },
      {
        soort: 'vertel',
        als: 'weerstaan',
        gelukt: {
          tekst: { nl: 'De rat springt opzij. Het licht van de spreuk schroeit alleen de vloer.', en: 'The rat leaps aside. The light of the spell only scorches the floor.' },
          les: { nl: 'Weerstaan: op de spreukkaart staat wat er dan gebeurt. Vaak niets, soms halve schade.', en: 'Resisted: the spell card says what happens then. Often nothing, sometimes half damage.' },
        },
        mislukt: {
          tekst: { nl: 'Het licht raakt de rat vol. Hij piept en deinst terug.', en: 'The light hits the rat full on. It squeals and shrinks back.' },
          les: { nl: 'Niet weerstaan: de Cleric gooit de schade van de spreukkaart, net als bij een wapen.', en: 'Not resisted: the Cleric rolls the damage on the spell card, just like a weapon.' },
        },
      },
      {
        soort: 'keuze',
        vraag: { nl: 'Iedereen is geweest. Wie begint de tweede ronde?', en: 'Everyone has gone. Who starts the second round?' },
        opties: [
          {
            label: { nl: 'De Rogue', en: 'The Rogue' },
            goed: true,
            uitleg: { nl: 'Klopt. De volgorde blijft het hele gevecht hetzelfde. Niemand gooit opnieuw Initiative.', en: 'Right. The order stays the same for the whole fight. Nobody rolls Initiative again.' },
          },
          {
            label: { nl: 'Iedereen gooit opnieuw Initiative', en: 'Everyone rolls Initiative again' },
            goed: false,
            uitleg: { nl: 'Nee. Je gooit Initiative één keer, aan het begin. Daarna blijft de volgorde.', en: 'No. You roll Initiative once, at the start. After that the order stays.' },
          },
          {
            label: { nl: 'De ratten', en: 'The rats' },
            goed: false,
            uitleg: { nl: 'Nee. De Rogue gooide het hoogst, dus hij begint elke ronde.', en: 'No. The Rogue rolled highest, so they start every round.' },
          },
        ],
      },
      {
        soort: 'einde',
        tekst: { nl: 'Een hele ronde met drie helden en twee monsters. Zo gaat het ook woensdag, alleen met meer rondes.', en: 'A whole round with three heroes and two monsters. That is how Wednesday goes too, just with more rounds.' },
      },
    ],
  },
};
