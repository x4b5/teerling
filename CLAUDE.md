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

## Stand op 7 december 2026, 's avonds

Af en getest (geen consolefouten, niets loopt buiten beeld, oefenrondes zijn in
beide talen uit te spelen):

- `index.html` Start, met vier tekeningen, twee oefendobbelstenen, oefenronde, afvinklijst
- `level-1.html` met vijf tekeningen en het oefengevecht
- `spiek.html` met tien kaartjes en de dobbelbak
- `level-2.html` en `level-3.html`: kort, met vakjes voor wat we nog niet weten

## Wat nog moet, in deze volgorde

1. **Tekeningen op een telefoon.** De tekst in de SVG's (viewBox 680 breed) wordt
   op 390 px te klein. Nu staat er een tussenoplossing: `min-width: 30rem` en
   opzij schuiven. Beter: per tekening minder en grotere tekst, of een staande
   variant voor smalle schermen. Dit is de grootste zwakte voor gebruik aan tafel.
2. **De gauntlet-lus draaien** (zie "De lat"). Nog geen enkele ronde gedaan. Begin
   met de regeltoets op `index.html`, `level-1.html` en `spiek.html`: die drie
   heeft hij woensdag nodig.
3. **Foto's van de doos verwerken** zodra de eigenaar ze aanlevert (zie GATEN.md):
   level 2 en 3 van Fighter, Rogue en Wizard; wanneer je een level omhoog gaat.
4. **Oefenronde voor Level 2 en 3** (Heroic Inspiration uitdelen; Concentration).
5. Lettertypen zelf hosten in plaats van via Google Fonts (privacy, en het werkt
   dan ook zonder internet aan tafel).

Let op bij punt 3: de eigenaar noemde **Keep on the Borderlands** als het
avontuur van woensdag. De makers raden aan te beginnen in het boekje Wilderness
(Region 1: Trail) en daarna bij de Keep aan te komen. De site laat beide open.

## De lat (gauntlet-lus)

De site moet een kind sneller speelklaar maken dan de officiële beginnersuitleg
van D&D Beyond. Twee toetsen, elk door een **verse** beoordelaar die het
bouwwerk niet kent:

1. **Tafeltoets:** een lezer die alleen onze site kent lost tafelsituaties op
   ("een speler wil over de muur klimmen, wat doe je?"). Alles goed.
2. **Regeltoets:** een controleur legt elke regel naast de gratis regels van
   2024 (https://www.dndbeyond.com/sources/dnd/free-rules). Nul fouten.

Na hoogstens drie rondes laten we de eigenaar kiezen; niet eindeloos lussen.

## Bronnen

- Gratis regels 2024: https://www.dndbeyond.com/sources/dnd/free-rules
- Over de doos: https://www.dndbeyond.com/posts/2031-what-is-heroes-of-the-borderlands-your-gateway-to
- Productpagina: https://wpn.wizards.com/en/products/starter-set-heroes-of-the-borderlands
- Review met details: https://gamingtrend.com/reviews/dungeons-dragons-starter-set-heroes-of-the-borderlands-review-d-ds-best-start-so-far/

## Zeker over de doos

Level 1 t/m 3. Vier klassen: Fighter, Rogue, Cleric, Wizard. Geen karakterblad
maar een klassenbord met kaarten en fiches. Drie boekjes: Keep on the
Borderlands, Caves of Chaos, Wilderness. Level omhoog na avonturen, geen punten
tellen. 3 tot 5 spelers. Alleen Engels. Bovenop ligt "Read Me First".

## Open gaten

Zie `GATEN.md`. Die lijst is de waarheid; werk hem bij als er een gat dicht gaat.

## Werkwijze

- Commits in het Nederlands, vorm `feat: …` / `fix: …`, met de reden erbij.
- Vóór elke commit `git status --short` lezen. Bericht via een bestand
  (`git commit --file=…`), en niets achter de commit ketenen.
- Na een wijziging: lokaal openen in licht én donker, in NL én EN, op
  telefoonbreedte.
