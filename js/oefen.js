// De oefenronde: speelt een scenario af waarin de lezer de spelleider is.
// Een scenario is een lijst stappen in window.OEFENINGEN[naam] (zie js/oefen-*.js).
// In de HTML: <div class="oefen" data-oefen="start"></div>
//
// Soorten stappen:
//   voorlees  tekst om hardop te zeggen
//   keuze     een speler zegt iets, de spelleider kiest; kan een waarde onthouden
//   worp      d20 + bonus tegen een doelgetal; de spelleider zegt of het gelukt is
//   beurt     Initiative: twee worpen, wie is eerst?
//   schade    schadeworp; hoeveel hit points blijven er over?
//   vertel    wat de spelleider vertelt, afhankelijk van een eerdere worp
//   einde     afsluiting
(() => {
  const dobbel = (zijden) => Math.floor(Math.random() * zijden) + 1;

  const maak = (tag, klasse, tekst) => {
    const el = document.createElement(tag);
    if (klasse) el.className = klasse;
    if (tekst !== undefined) el.textContent = tekst;
    return el;
  };

  /** @param {{nl: string, en: string}} t */
  const tweetalig = (tag, klasse, t) => {
    const el = maak(tag, klasse);
    el.append(maak('span', 'nl', t.nl), maak('span', 'en', t.en));
    return el;
  };

  const knop = (t, klasse, bijKlik) => {
    const el = tweetalig('button', klasse, t);
    el.type = 'button';
    el.addEventListener('click', bijKlik);
    return el;
  };

  const VERDER = { nl: 'Verder', en: 'Next' };
  const getal = (n) => (n < 0 ? `− ${Math.abs(n)}` : `+ ${n}`);

  // Een rij knoppen waarvan er minstens één goed is. Fout = uitleg en opnieuw proberen.
  const keuzeBlok = (opties, klaar) => {
    const wrap = maak('div');
    const rij = maak('div', 'oefen-opties');
    const uitleg = maak('div', 'oefen-uitleg');
    uitleg.setAttribute('aria-live', 'polite');
    opties.forEach((optie) => {
      const el = knop(optie.label, 'knop', () => {
        rij.querySelectorAll('button').forEach((b) => b.removeAttribute('data-gekozen'));
        el.dataset.gekozen = optie.goed ? 'goed' : 'fout';
        uitleg.replaceChildren(tweetalig('p', optie.goed ? 'goed' : 'fout', optie.uitleg));
        if (optie.goed) {
          rij.querySelectorAll('button').forEach((b) => { b.disabled = true; });
          klaar(optie);
        }
      });
      rij.append(el);
    });
    wrap.append(rij, uitleg);
    return wrap;
  };

  const bouwers = {
    voorlees: (stap, stand, verder) => {
      const blok = maak('div');
      blok.append(
        tweetalig('p', 'oefen-wie', { nl: 'Zeg dit hardop, alsof je vrienden erbij zitten:', en: 'Say this out loud, as if your friends were here:' }),
        tweetalig('blockquote', 'oefen-citaat', stap.tekst),
        knop({ nl: 'Gezegd. Verder', en: 'Said it. Next' }, 'knop knop-vol', () => verder({})),
      );
      return blok;
    },

    keuze: (stap, stand, verder) => {
      const blok = maak('div');
      if (stap.wie) blok.append(tweetalig('p', 'oefen-wie', stap.wie));
      if (stap.zegt) blok.append(tweetalig('blockquote', 'oefen-citaat speler', stap.zegt));
      blok.append(tweetalig('p', 'oefen-vraag', stap.vraag));
      const na = maak('div');
      blok.append(keuzeBlok(stap.opties, (optie) => {
        const onthoud = stap.id && optie.waarde !== undefined ? { [stap.id]: optie.waarde } : {};
        na.replaceChildren(knop(VERDER, 'knop knop-vol', () => verder(onthoud)));
      }), na);
      return blok;
    },

    worp: (stap, stand, verder) => {
      const doel = stap.doelVan ? stand.onthouden[stap.doelVan] : stap.doel;
      const wijze = stap.wijzeVan ? stand.onthouden[stap.wijzeVan] : (stap.wijze || 'gewoon');
      const naam = stap.doelNaam || 'DC';
      const blok = maak('div');
      blok.append(tweetalig('p', 'oefen-vraag', stap.inleiding));
      blok.append(maak('p', 'oefen-som-uitleg', `d20 ${getal(stap.bonus)}  →  ${naam} ${doel}${wijze === 'gewoon' ? '' : `  ·  ${wijze === 'advantage' ? 'Advantage' : 'Disadvantage'}`}`));
      const uit = maak('div');
      const gooi = knop({ nl: 'De speler gooit', en: 'The player rolls' }, 'dobbel-gooi', () => {
        gooi.disabled = true;
        const a = dobbel(20);
        const b = dobbel(20);
        const telt = wijze === 'advantage' ? Math.max(a, b) : wijze === 'disadvantage' ? Math.min(a, b) : a;
        const totaal = telt + stap.bonus;
        const gelukt = totaal >= doel;
        const som = maak('p', 'dobbel-som');
        if (wijze !== 'gewoon') som.append(maak('span', 'weg', String(telt === a ? b : a)), document.createTextNode(' '));
        som.append(document.createTextNode(`${telt} ${getal(stap.bonus)} = ${totaal}`));
        const goedUitleg = gelukt
          ? { nl: `Klopt. ${totaal} is ${doel} of hoger: gelukt.`, en: `Right. ${totaal} is ${doel} or higher: success.` }
          : { nl: `Klopt. ${totaal} is lager dan ${doel}: mislukt.`, en: `Right. ${totaal} is lower than ${doel}: failure.` };
        const foutUitleg = gelukt
          ? { nl: `Kijk nog eens: ${totaal} is ${doel} of hoger. Gelijk is ook genoeg.`, en: `Look again: ${totaal} is ${doel} or higher. Equal is enough too.` }
          : { nl: `Kijk nog eens: ${totaal} is lager dan ${doel}.`, en: `Look again: ${totaal} is lower than ${doel}.` };
        const na = maak('div');
        uit.replaceChildren(
          som,
          tweetalig('p', 'oefen-vraag', stap.vraag || { nl: 'Jij bent de scheidsrechter. Gelukt of mislukt?', en: 'You are the referee. Success or failure?' }),
          keuzeBlok([
            { label: stap.jaLabel || { nl: 'Gelukt', en: 'Success' }, goed: gelukt, uitleg: gelukt ? goedUitleg : foutUitleg },
            { label: stap.neeLabel || { nl: 'Mislukt', en: 'Failure' }, goed: !gelukt, uitleg: gelukt ? foutUitleg : goedUitleg },
          ], () => {
            na.replaceChildren(knop(VERDER, 'knop knop-vol', () => verder(stap.id ? { [stap.id]: gelukt } : {})));
          }),
          na,
        );
      });
      blok.append(gooi, uit);
      return blok;
    },

    beurt: (stap, stand, verder) => {
      const blok = maak('div');
      blok.append(tweetalig('p', 'oefen-vraag', stap.inleiding));
      const uit = maak('div');
      const gooi = knop({ nl: 'Iedereen gooit', en: 'Everyone rolls' }, 'dobbel-gooi', () => {
        gooi.disabled = true;
        // Bij gelijkspel kiest de spelleider; in de oefening gooien we dan gewoon opnieuw.
        let uitslag = stap.wie.map((w) => ({ ...w, totaal: dobbel(20) + w.bonus }));
        while (uitslag[0].totaal === uitslag[1].totaal) {
          uitslag = stap.wie.map((w) => ({ ...w, totaal: dobbel(20) + w.bonus }));
        }
        const hoogste = Math.max(...uitslag.map((u) => u.totaal));
        const lijst = maak('ul', 'oefen-lijst');
        uitslag.forEach((u) => {
          const li = maak('li');
          li.append(tweetalig('span', '', u.naam), document.createTextNode(`: ${u.totaal}`));
          lijst.append(li);
        });
        const na = maak('div');
        uit.replaceChildren(
          lijst,
          tweetalig('p', 'oefen-vraag', { nl: 'Wie is als eerste aan de beurt?', en: 'Who takes the first turn?' }),
          keuzeBlok(uitslag.map((u) => ({
            label: u.naam,
            goed: u.totaal === hoogste,
            uitleg: u.totaal === hoogste
              ? { nl: 'Klopt. De hoogste begint, daarna de volgende.', en: 'Right. The highest goes first, then the next.' }
              : { nl: 'Nee: de hoogste worp begint.', en: 'No: the highest roll goes first.' },
          })), () => {
            na.replaceChildren(knop(VERDER, 'knop knop-vol', () => verder({})));
          }),
          na,
        );
      });
      blok.append(gooi, uit);
      return blok;
    },

    schade: (stap, stand, verder) => {
      const blok = maak('div');
      blok.append(tweetalig('p', 'oefen-vraag', stap.inleiding));
      const uit = maak('div');
      const gooi = knop({ nl: 'Gooi de schade', en: 'Roll the damage' }, 'dobbel-gooi', () => {
        gooi.disabled = true;
        const worp = dobbel(stap.zijden);
        const schade = worp + stap.bonus;
        const over = Math.max(0, stap.hp - schade);
        const fout = [...new Set([Math.max(0, stap.hp - worp), stap.hp, schade])].filter((n) => n !== over).slice(0, 2);
        const opties = [over, ...fout].sort((x, y) => x - y);
        const na = maak('div');
        uit.replaceChildren(
          maak('p', 'dobbel-som', `${worp} ${getal(stap.bonus)} = ${schade}`),
          tweetalig('p', 'oefen-vraag', {
            nl: `Dat is ${schade} schade. Het monster had ${stap.hp} hit points. Hoeveel heeft het er nog?`,
            en: `That is ${schade} damage. The monster had ${stap.hp} hit points. How many are left?`,
          }),
          keuzeBlok(opties.map((n) => ({
            label: { nl: String(n), en: String(n) },
            goed: n === over,
            uitleg: n === over
              ? (over === 0
                ? { nl: `Klopt: ${stap.hp} − ${schade} komt op 0 of lager. Het monster is verslagen.`, en: `Right: ${stap.hp} − ${schade} is 0 or lower. The monster is defeated.` }
                : { nl: `Klopt: ${stap.hp} − ${schade} = ${over}. Het monster vecht door.`, en: `Right: ${stap.hp} − ${schade} = ${over}. The monster fights on.` })
              : { nl: `Reken nog eens: ${stap.hp} min ${schade}. Lager dan 0 kan niet.`, en: `Work it out again: ${stap.hp} minus ${schade}. It cannot go below 0.` },
          })), () => {
            na.replaceChildren(knop(VERDER, 'knop knop-vol', () => verder(stap.id ? { [stap.id]: over === 0 } : {})));
          }),
          na,
        );
      });
      blok.append(gooi, uit);
      return blok;
    },

    vertel: (stap, stand, verder) => {
      const blok = maak('div');
      const tak = stap.als === undefined ? stap : (stand.onthouden[stap.als] ? stap.gelukt : stap.mislukt);
      blok.append(
        tweetalig('p', 'oefen-wie', { nl: 'Nu vertel jij wat er gebeurt. Bijvoorbeeld:', en: 'Now you tell what happens. For example:' }),
        tweetalig('blockquote', 'oefen-citaat', tak.tekst),
      );
      if (tak.les) blok.append(tweetalig('p', '', tak.les));
      blok.append(knop(VERDER, 'knop knop-vol', () => verder({})));
      return blok;
    },

    einde: (stap, stand, verder, opnieuw) => {
      const blok = maak('div');
      blok.append(
        tweetalig('p', 'oefen-klaar', stap.tekst),
        knop({ nl: 'Nog een keer spelen', en: 'Play again' }, 'knop', opnieuw),
      );
      return blok;
    },
  };

  const start = (wortel, scenario) => {
    let stand = { index: 0, onthouden: {} };

    const toon = () => {
      const stap = scenario.stappen[stand.index];
      const bouw = bouwers[stap.soort];
      if (!bouw) return;
      // Geen "stap x van y": door de vertakkingen is y niet voor elke afloop gelijk.
      const teller = tweetalig('p', 'oefen-teller', { nl: 'Jij bent de spelleider', en: 'You are the Dungeon Master' });
      const verder = (erbij) => {
        const onthouden = { ...stand.onthouden, ...erbij };
        // Sla stappen over die bij een andere afloop horen (alleenAls / alleenAlsNiet).
        const past = (s) => (s.alleenAls === undefined || Boolean(onthouden[s.alleenAls]))
          && (s.alleenAlsNiet === undefined || !onthouden[s.alleenAlsNiet]);
        const rest = scenario.stappen.slice(stand.index + 1);
        const sprong = rest.findIndex(past);
        stand = { index: stand.index + 1 + (sprong === -1 ? rest.length - 1 : sprong), onthouden };
        toon();
        wortel.querySelector('button')?.focus({ preventScroll: true });
      };
      const opnieuw = () => {
        stand = { index: 0, onthouden: {} };
        toon();
      };
      wortel.replaceChildren(tweetalig('h3', 'oefen-titel', scenario.titel), teller, bouw(stap, stand, verder, opnieuw));
    };

    toon();
  };

  const scenarios = window.OEFENINGEN || {};
  document.querySelectorAll('.oefen[data-oefen]').forEach((wortel) => {
    const scenario = scenarios[wortel.dataset.oefen];
    if (scenario && Array.isArray(scenario.stappen) && scenario.stappen.length > 0) start(wortel, scenario);
  });
})();
