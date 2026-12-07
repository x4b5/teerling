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
wilderness.html  ALLEEN SPELLEIDER: stappenplan eerste avond over de Trail. Verklapt het
               avontuur; daarom buiten de trap, achter één klik, met noindex. Wel een
               zichtbare balk ernaartoe (`.spelleider-link`) op Start, Level 1 en
               Tafel: de eigenaar wilde dat de link te vinden is. De enige
               pagina waar namen uit het avontuur op mogen staan.
css/site.css   Vormgeving ("kaartpapier": ruitjespapier, blauwe kaartlijn, één rood)
js/site.js     Taalknop en afvinklijst (localStorage, alles blijft op het apparaat)
js/dobbel.js   De oefendobbelsteen (d20 + bonus tegen een doelgetal)
js/oefen.js    Speelt een oefenronde af: de lezer is de spelleider, de site speelt de spelers
js/oefen-*.js  De oefenrondes zelf, als lijst stappen (start, level1)
js/bak.js      De dobbelbak op de spiekpagina
tools/kijk.cjs Testbrowser: schermafbeeldingen (telefoon licht NL, breed donker EN) en speelt de oefenronde door
BRONNEN.md     Wat we over de doos weten, met per feit hoe sterk het bewijs is
GATEN.md       Wat we nog niet weten
```

**Elke trede eindigt met spelen.** De eigenaar vroeg: "maak het zo dat je meteen
ook kunt spelen". Daarom heeft Start een oefenronde (de lus, wel of niet gooien,
doelgetal kiezen, Advantage) en Level 1 een oefengevecht. De scènes zijn zelf
verzonnen en de getallen zijn oefengetallen; het avontuur uit de doos komt er
niet in voor.

Testen: `npm i --no-save playwright && npx playwright install chromium`, daarna
`node tools/kijk.cjs index.html level-1.html level-2.html level-3.html spiek.html`.
Beelden komen in `tools/beeld/` (niet in git).

## Stand op 7 december 2026, laat op de avond

Alle pagina's bestaan en zijn getest (geen consolefouten, niets loopt buiten
beeld, beide oefenrondes zijn in alle vertakkingen uit te spelen).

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

## Wat nog moet, in deze volgorde

1. **Ronde 2 van de gauntlet-lus**: twee nieuwe, verse beoordelaars met dezelfde
   opdrachten als ronde 1 (tafeltoets met 22 situaties; regeltoets tegen de
   gratis regels en BRONNEN.md). Doel: tafeltoets ruim boven de 15, regeltoets
   zonder echte fouten. Na ronde 3 kiest de eigenaar; niet eindeloos lussen.
2. **Foto's van de doos verwerken** zodra de eigenaar ze aanlevert (zie GATEN.md).
3. **De overige brede tekeningen op een telefoon.** De bordschets en de worp
   passen nu. De rest schuift opzij met een hint; beter is ze om te tekenen
   volgens het patroon hierboven (trap, tafel, lus, Advantage, Initiative,
   beurt, aanval, nul hit points).
4. **Oefenronde voor Level 2 en 3**, en een oefengevecht met meer helden en
   meer monsters.
5. Lettertypen zelf hosten in plaats van via Google Fonts.

Let op: de eigenaar noemde eerst **Keep on the Borderlands** als avontuur en
vroeg daarna om een stappenplan voor **Wilderness**. `wilderness.html` volgt de
volgorde van de makers: Region 1: Trail, dan aankomen bij de Keep.
