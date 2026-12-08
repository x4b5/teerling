# De teerling is geworpen — briefing

Naam van de site: **De teerling is geworpen** (EN: **The Die Is Cast**). Een
teerling is een oud woord voor dobbelsteen; de site legt dat één keer uit.
Repo en adres heten kort `teerling`.

## Wat en voor wie

Een openbare uitlegsite voor een beginnende spelleider (DM) van een jaar of
twaalf die **nog nooit D&D gespeeld heeft**. Hij leidt woensdag 9 december 2026
zijn eerste avond met vrienden, met de startdoos *Heroes of the Borderlands*
(2025, regels van 2024), avontuur **Keep on the Borderlands**.

Doel in deze volgorde:

1. Hij kan woensdag **starten**.
2. Daarna komt er **per level (1, 2, 3) één ding bij**.

Gebruik: een leesdeel van ongeveer een kwartier vooraf, plus één **spiekpagina**
die aan tafel naast het bord ligt (telefoon of tablet, ook te printen).

## Vaste keuzes

- **Openbaar, dus geen namen** van kinderen, vrienden of gezin. Nergens.
- **Twee talen**, knop NL en knop EN. Elke zin staat twee keer in de HTML:
  `class="nl"` en `class="en"`. CSS verbergt de andere taal via
  `html[data-lang]`. Ook de tekst in tekeningen (SVG) staat er twee keer.
- **Speltermen blijven Engels** in beide talen, want de kaarten zijn Engels:
  `<span class="term" lang="en">Hit Points</span>`, met de uitleg erachter.
- **Aanspreekvorm op de site: "je"** (NL) en "you" (EN). Korte zinnen.
- **Geen bouwstap.** Platte HTML, één CSS-bestand, kleine JS-bestanden.
  GitHub Pages serveert de hoofdtak `main` vanaf de root.
- **Eén tekening per stap** (inline SVG, kleuren via CSS-variabelen zodat licht
  en donker allebei werken). Geen tabellen als hoofdvorm.
- **Niet gokken.** Wat we niet uit een bron weten, komt in een gestippeld vakje
  (`.vakje`) met "kijk op je bord" of "staat in het boekje". Geen tekst uit de
  doos overnemen en het avontuur niet verklappen: spelers kunnen meelezen.

## Opbouw

```
index.html     Start: wat is D&D, de lus, de d20-worp, klaarzetten voor woensdag
level-1.html   De eerste avond: het bord lezen, een gevecht, 0 hit points
level-2.html   Wat erbij komt op level 2
level-3.html   Wat erbij komt op level 3
spiek.html     Spiekpagina voor aan tafel
wilderness.html  ALLEEN SPELLEIDER: draaiboek eerste avond (19 stappen met DOE/ZEG/WORP/ALS-vakjes, .db-*), over de Trail tot de Keep. Verklapt het
               avontuur; daarom buiten de trap, achter één klik, met noindex. Wel een
               zichtbare balk ernaartoe (`.spelleider-link`) op Start, Level 1 en
               Tafel: de eigenaar wilde dat de link te vinden is. De enige
               pagina waar namen uit het avontuur op mogen staan.
css/site.css   Vormgeving ("kaartpapier": ruitjespapier, blauwe kaartlijn, één rood)
js/site.js     Taalknop en afvinklijst (localStorage, alles blijft op het apparaat)
js/dobbel.js   De oefendobbelsteen (d20 + bonus tegen een doelgetal)
js/oefen.js    Speelt een oefenronde af: de lezer is de spelleider, de site speelt de spelers
js/oefen-*.js  De oefenrondes zelf, als lijst stappen (start, level1, groep, level2, level3)
js/bak.js      De dobbelbak op de spiekpagina
tools/kijk.cjs Testbrowser: schermafbeeldingen (telefoon licht NL, breed donker EN) en speelt alle oefenrondes door
tools/gauntlet.md  De twee opdrachten voor de beoordelaars; tools/gauntlet-situaties.md de vaste 22 situaties
fonts/         Alegreya Sans en Grenze Gotisch, zelf gehost (OFL), alleen latijn
BRONNEN.md     Wat we over de doos weten, met per feit hoe sterk het bewijs is
GATEN.md       Wat we nog niet weten
```

**Elke trede eindigt met spelen.** De eigenaar vroeg: "maak het zo dat je meteen
ook kunt spelen". Daarom heeft Start een oefenronde (de lus, wel of niet gooien,
doelgetal kiezen, Advantage), Level 1 twee oefengevechten (één held tegen een
wolf; drie helden tegen twee ratten), Level 2 een oefenronde (level omhoog,
Heroic Inspiration) en Level 3 een (kant kiezen, Concentration). De scènes zijn zelf
verzonnen en de getallen zijn oefengetallen; het avontuur uit de doos komt er
niet in voor.

Testen: `npm i --no-save playwright && npx playwright install chromium`, daarna
`node tools/kijk.cjs index.html level-1.html level-2.html level-3.html spiek.html`.
Beelden komen in `tools/beeld/` (niet in git).

## Stand op 7 december 2026, laat op de avond

Alle pagina's bestaan en zijn getest (geen consolefouten, niets loopt buiten
beeld, alle oefenrondes zijn in alle vertakkingen uit te spelen).

**Herkenning.** De eigenaar vroeg om "tekeningen als herkenning". Daarom:

- `index.html`: de zeven vormen dobbelstenen met wat "1d8 + 3" betekent, en twee
  lijsten met plaatjes van wat er in de doos zit (voor iedereen / alleen spelleider).
- `level-1.html`: een schets van het echte bord met cijfers 1 t/m 7 en de uitleg
  eronder als gewone tekst; plaatjes van de fiches, de kaart On Your Turn, de
  Combat Tracker en een monsterkaart.
- De plaatjes zijn eigen schetsen (`<symbol id="i-…">` bovenaan de pagina), in
  de kleuren van de echte onderdelen. Ze staan in index én level-1: pas je er
  één aan, pas dan beide aan.
- Patroon voor nieuwe tekeningen: **cijfers in de tekening, woorden eronder**
  (`.tekening.past` + `<ol class="bij-tekening">`). Dan blijft het leesbaar op
  een telefoon.

**Gauntlet-lus, ronde 1 gedaan.** Twee verse beoordelaars:

- Tafeltoets: met alleen de site loste een beginner **6 van de 22** situaties
  goed op. Grootste gat: de site vertaalde te weinig van wat er echt op bord,
  kaart en in het boekje staat.
- Regeltoets: **21 punten**, waarvan 8 echte fouten. De kern (worp, doelgetal,
  Advantage, beurt) had er geen.

Verwerkt: oefengevecht volgt nu Initiative en is een hele ronde, een 20 geeft
dubbele schadedobbelstenen; saving throws; Opportunity Attack en Disengage; wat
Dodge doet; gelijkspel bij Initiative; schade op 0 hit points, stabiel, meteen
dood; waar het aanvalsgetal staat; welke vaardigheid bij welke handeling; hoe je
"DC 12 Wisdom (Perception) check" leest; plan voor twee avonden; Heroic
Inspiration op de spiekpagina; tegenstrijdige afvinklijsten gelijkgetrokken.

Bewust niet gedaan: de lat (dndbeyond.com/how-to-play-dnd) heeft video's; wij
niet. En wat een held doet na de dood van zijn held staat er niet.

**Gauntlet-lus, ronde 2 gedaan (8 december 2026, nacht).** Opdrachten staan nu
vast in `tools/gauntlet.md`, de 22 situaties in `tools/gauntlet-situaties.md`.

- Tafeltoets: **16 van de 22** goed, 6 half, 0 fout. Met alleen de spiekpagina
  ongeveer 14.
- Regeltoets: **1 echte fout** (Disadvantage bij een aanval op afstand met een
  vijand naast je geldt ook voor spreuk-aanvallen), 6 te stellige punten.

Verwerkt: aanval op een held op 0 heeft Advantage en is van dichtbij altijd een
Critical Hit; meteen dood kan bij Wizard en Cleric op level 1 wel; stabiel geeft
na 1d4 uur 1 hit point; Knocking Out; wanneer Sneak Attack geldt; spreuken
kosten Power Tokens (cantrips in een vakje); saving throws buiten spreuken en
checks zonder vaardigheid; Concentration, gangbare redenen voor Advantage, Bonus
Action en vastlopen op de spiekpagina; Life Domain-zin op level 3 voorzichtiger.

Verder in dezelfde sessie: alle brede tekeningen staand omgetekend (niets
schuift meer opzij op een telefoon), oefenrondes voor Level 2 en 3, een tweede
oefengevecht met drie helden en twee monsters, lettertypen zelf gehost.

**Gauntlet-lus, ronde 3 gedaan (zelfde 22 situaties).**

| ronde | tafeltoets (goed van 22) | regeltoets (echte fouten) |
|---|---|---|
| 1 | 6 | 8 |
| 2 | 16 | 1 |
| 3 | **20** (spiekpagina alleen: 17) | **0** (6 te stellig) |

Doel gehaald. Verwerkt uit ronde 3: sprongen bovenaan de spiekpagina; kaartjes
"Waar staat het op het bord?", "Krachten en spreuken" en "Iets wat niet op een
kaart staat"; Knocking Out (1 hit point, na een uur wakker); death saves gaan op
nul na wakker of stabiel; "een spreuk kost meestal een Power Token"; in het
wolfgevecht 2d6 + 3 (zoals een Greatsword) in plaats van 1d8 + 3; "gewoon
Athletics" mag ook in de oefenronde van Level 2; plaatjesteksten zonder bron
vager gemaakt.

Overgebleven halve punten (tafeltoets): wat een geïmproviseerde actie precies
doet (nu: jij kiest, in een vakje), en hoe je een gevangene laat praten.

## Wat nog moet, in deze volgorde

1. **De eigenaar kiest** na ronde 3: stoppen met de lus, of nog een ronde met
   nieuwe situaties. Niet zelf verder lussen.
2. **Foto's van de doos verwerken** zodra de eigenaar ze aanlevert (zie GATEN.md).
3. Kleine wensen: wat te doen na de dood van een held; een oefenronde voor de
   spiekpagina zelf (snel opzoeken onder tijdsdruk).

Let op: de eigenaar noemde eerst **Keep on the Borderlands** als avontuur en
vroeg daarna om een stappenplan voor **Wilderness**. `wilderness.html` volgt de
volgorde van de makers: Region 1: Trail, dan aankomen bij de Keep.
