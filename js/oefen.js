// De oefenronde: speelt een scenario af waarin de lezer de spelleider is.
// Een scenario is een lijst stappen in window.OEFENINGEN[naam] (zie js/oefen-*.js).
// In de HTML: <div class="oefen" data-oefen="start"></div>
//
// Soorten stappen:
//   voorlees  tekst om hardop te zeggen
//   keuze     een speler zegt iets, de spelleider kiest; kan een waarde onthouden (id + waarde)
//   worp      d20 + bonus tegen een doelgetal; de spelleider zegt of het gelukt is.
//             Met aanval: true gelden de regels van een aanval: een 20 raakt altijd
//             (Critical Hit), een 1 mist altijd.
//   beurt     Initiative: twee worpen, wie is eerst? Onthoudt of de eerste van de lijst begint.
//   schade    schadeworp (aantal × d zijden + bonus); hoeveel hit points blijven er over?
//             Bij een Critical Hit dubbel zoveel dobbelstenen.
//   vertel    wat de spelleider vertelt
//   einde     afsluiting
//
// Elke stap mag alleenAls en alleenAlsNiet hebben (een sleutel of een lijst sleutels):
// de stap wordt overgeslagen als die voorwaarde niet klopt.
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
  const HET_MONSTER = { nl: 'Het monster', en: 'The monster' };
  const getal = (n) => (n < 0 ? `− ${Math.abs(n)}` : `+ ${n}`);
  const lijst = (x) => (x === undefined ? [] : [].concat(x));

  // Een rij knoppen waarvan er minstens één goed is. Fout = uitleg en opnieuw proberen.
  const keuzeBlok = (opties, hulp, klaar) => {
    const wrap = maak('div');
    const rij = maak('div', 'oefen-opties');
    const uitleg = maak('div', 'oefen-uitleg');
    uitleg.setAttribute('aria-live', 'polite');
    opties.forEach((optie) => {
      const el = knop(optie.label, 'knop', () => {
        if (el.dataset.gekozen === 'fout') return;
        rij.querySelectorAll('button[data-gekozen="goed"]').forEach((b) => b.removeAttribute('data-gekozen'));
        el.dataset.gekozen = optie.goed ? 'goed' : 'fout';
        uitleg.replaceChildren(tweetalig('p', optie.goed ? 'goed' : 'fout', optie.uitleg));
        if (optie.goed) {
          rij.querySelectorAll('button').forEach((b) => { b.disabled = true; });
          klaar(optie);
        } else {
          hulp.telFout();
        }
      });
      rij.append(el);
    });
    wrap.append(rij, uitleg);
    return wrap;
  };

  const bouwers = {
    voorlees: (stap, stand, hulp) => {
      const blok = maak('div');
      blok.append(
        tweetalig('p', 'oefen-wie', { nl: 'Zeg dit hardop, alsof je vrienden erbij zitten:', en: 'Say this out loud, as if your friends were here:' }),
        tweetalig('blockquote', 'oefen-citaat', stap.tekst),
        knop({ nl: 'Gezegd. Verder', en: 'Said it. Next' }, 'knop knop-vol', () => hulp.verder({})),
      );
      return blok;
    },

    keuze: (stap, stand, hulp) => {
      const blok = maak('div');
      if (stap.wie) blok.append(tweetalig('p', 'oefen-wie', stap.wie));
      if (stap.zegt) blok.append(tweetalig('blockquote', 'oefen-citaat speler', stap.zegt));
      blok.append(tweetalig('p', 'oefen-vraag', stap.vraag));
      const na = maak('div');
      blok.append(keuzeBlok(stap.opties, hulp, (optie) => {
        const onthoud = stap.id && optie.waarde !== undefined ? { [stap.id]: optie.waarde } : {};
        na.replaceChildren(knop(VERDER, 'knop knop-vol', () => hulp.verder(onthoud)));
      }), na);
      return blok;
    },

    worp: (stap, stand, hulp) => {
      const doel = stap.doelVan ? stand.onthouden[stap.doelVan] : stap.doel;
      const wijze = stap.wijzeVan ? stand.onthouden[stap.wijzeVan] : (stap.wijze || 'gewoon');
      const naam = stap.doelNaam || 'DC';
      const blok = maak('div');
      blok.append(tweetalig('p', 'oefen-vraag', stap.inleiding));
      blok.append(maak('p', 'oefen-som-uitleg', `d20 ${getal(stap.bonus)}  →  ${naam} ${doel}${wijze === 'gewoon' ? '' : `  ·  ${wijze === 'advantage' ? 'Advantage' : 'Disadvantage'}`}`));
      const uit = maak('div');
      const gooi = knop(stap.gooiLabel || { nl: 'De speler gooit', en: 'The player rolls' }, 'dobbel-gooi', () => {
        gooi.disabled = true;
        const a = dobbel(20);
        const b = dobbel(20);
        const telt = wijze === 'advantage' ? Math.max(a, b) : wijze === 'disadvantage' ? Math.min(a, b) : a;
        const totaal = telt + stap.bonus;
        const altijdRaak = Boolean(stap.aanval) && telt === 20;
        const altijdMis = Boolean(stap.aanval) && telt === 1;
        const gelukt = altijdRaak || (!altijdMis && totaal >= doel);
        const som = maak('p', 'dobbel-som');
        if (wijze !== 'gewoon') som.append(maak('span', 'weg', String(telt === a ? b : a)), document.createTextNode(' '));
        som.append(document.createTextNode(`${telt} ${getal(stap.bonus)} = ${totaal}`));

        let goedUitleg;
        let foutUitleg;
        if (altijdRaak) {
          goedUitleg = { nl: 'Klopt. Een 20 op de dobbelsteen raakt altijd, en het is een Critical Hit: dubbele schadedobbelstenen!', en: 'Right. A 20 on the die always hits, and it is a Critical Hit: double damage dice!' };
          foutUitleg = { nl: 'Kijk naar de dobbelsteen: een 20 raakt bij een aanval altijd.', en: 'Look at the die: a 20 always hits in an attack.' };
        } else if (altijdMis) {
          goedUitleg = { nl: 'Klopt. Een 1 op de dobbelsteen mist bij een aanval altijd.', en: 'Right. A 1 on the die always misses in an attack.' };
          foutUitleg = { nl: 'Kijk naar de dobbelsteen: een 1 mist bij een aanval altijd.', en: 'Look at the die: a 1 always misses in an attack.' };
        } else if (gelukt) {
          goedUitleg = { nl: `Klopt. ${totaal} is ${doel} of hoger.`, en: `Right. ${totaal} is ${doel} or higher.` };
          foutUitleg = { nl: `Kijk nog eens: ${totaal} is ${doel} of hoger. Gelijk is ook genoeg.`, en: `Look again: ${totaal} is ${doel} or higher. Equal is enough too.` };
        } else {
          goedUitleg = { nl: `Klopt. ${totaal} is lager dan ${doel}.`, en: `Right. ${totaal} is lower than ${doel}.` };
          foutUitleg = { nl: `Kijk nog eens: ${totaal} is lager dan ${doel}.`, en: `Look again: ${totaal} is lower than ${doel}.` };
        }

        const na = maak('div');
        uit.replaceChildren(
          som,
          tweetalig('p', 'oefen-vraag', stap.vraag || { nl: 'Jij bent de scheidsrechter. Gelukt of mislukt?', en: 'You are the referee. Success or failure?' }),
          keuzeBlok([
            { label: stap.jaLabel || { nl: 'Gelukt', en: 'Success' }, goed: gelukt, uitleg: gelukt ? goedUitleg : foutUitleg },
            { label: stap.neeLabel || { nl: 'Mislukt', en: 'Failure' }, goed: !gelukt, uitleg: gelukt ? foutUitleg : goedUitleg },
          ], hulp, () => {
            const onthoud = stap.id ? { [stap.id]: gelukt, [`${stap.id}Kritiek`]: altijdRaak } : {};
            na.replaceChildren(knop(VERDER, 'knop knop-vol', () => hulp.verder(onthoud)));
          }),
          na,
        );
      });
      blok.append(gooi, uit);
      return blok;
    },

    beurt: (stap, stand, hulp) => {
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
        const rij = maak('ul', 'oefen-lijst');
        uitslag.forEach((u) => {
          const li = maak('li');
          li.append(tweetalig('span', '', u.naam), document.createTextNode(`: ${u.totaal}`));
          rij.append(li);
        });
        const na = maak('div');
        uit.replaceChildren(
          rij,
          tweetalig('p', 'oefen-vraag', { nl: 'Wie is als eerste aan de beurt?', en: 'Who takes the first turn?' }),
          keuzeBlok(uitslag.map((u) => ({
            label: u.naam,
            goed: u.totaal === hoogste,
            uitleg: u.totaal === hoogste
              ? { nl: 'Klopt. De hoogste begint, daarna de volgende.', en: 'Right. The highest goes first, then the next.' }
              : { nl: 'Nee: de hoogste worp begint.', en: 'No: the highest roll goes first.' },
          })), hulp, () => {
            const onthoud = stap.id ? { [stap.id]: uitslag[0].totaal === hoogste } : {};
            na.replaceChildren(knop(VERDER, 'knop knop-vol', () => hulp.verder(onthoud)));
          }),
          na,
        );
      });
      blok.append(gooi, uit);
      return blok;
    },

    schade: (stap, stand, hulp) => {
      const kritiek = Boolean(stap.kritiekVan && stand.onthouden[`${stap.kritiekVan}Kritiek`]);
      const doelwit = stap.doelwit || HET_MONSTER;
      const blok = maak('div');
      blok.append(tweetalig('p', 'oefen-vraag', stap.inleiding));
      if (kritiek) {
        blok.append(tweetalig('p', 'oefen-som-uitleg', {
          nl: 'Critical Hit: je gooit de schadedobbelstenen twee keer zo vaak en telt alles op.',
          en: 'Critical Hit: you roll twice as many damage dice and add it all up.',
        }));
      }
      const uit = maak('div');
      const gooi = knop({ nl: 'Gooi de schade', en: 'Roll the damage' }, 'dobbel-gooi', () => {
        gooi.disabled = true;
        const worpen = Array.from({ length: (stap.aantal || 1) * (kritiek ? 2 : 1) }, () => dobbel(stap.zijden));
        const ogen = worpen.reduce((som, w) => som + w, 0);
        const schade = ogen + stap.bonus;
        const over = Math.max(0, stap.hp - schade);
        const andere = [...new Set([Math.max(0, stap.hp - ogen), stap.hp, schade, over + 1])].filter((n) => n !== over).slice(0, 2);
        const opties = [over, ...andere].sort((x, y) => x - y);
        const bijNul = stap.bijNul || { nl: 'Het monster is verslagen.', en: 'The monster is defeated.' };
        const na = maak('div');
        uit.replaceChildren(
          maak('p', 'dobbel-som', `${worpen.join(' + ')} ${getal(stap.bonus)} = ${schade}`),
          tweetalig('p', 'oefen-vraag', {
            nl: `Dat is ${schade} schade. ${doelwit.nl} had ${stap.hp} hit points. Hoeveel blijven er over?`,
            en: `That is ${schade} damage. ${doelwit.en} had ${stap.hp} hit points. How many are left?`,
          }),
          keuzeBlok(opties.map((n) => ({
            label: { nl: String(n), en: String(n) },
            goed: n === over,
            uitleg: n === over
              ? (over === 0
                ? { nl: `Klopt: ${stap.hp} − ${schade} komt op 0 of lager. ${bijNul.nl}`, en: `Right: ${stap.hp} − ${schade} is 0 or lower. ${bijNul.en}` }
                : { nl: `Klopt: ${stap.hp} − ${schade} = ${over}. Zoveel fiches blijven er liggen.`, en: `Right: ${stap.hp} − ${schade} = ${over}. That many tokens stay.` })
              : { nl: `Reken nog eens: ${stap.hp} min ${schade}. Lager dan 0 kan niet.`, en: `Work it out again: ${stap.hp} minus ${schade}. It cannot go below 0.` },
          })), hulp, () => {
            na.replaceChildren(knop(VERDER, 'knop knop-vol', () => hulp.verder(stap.id ? { [stap.id]: over === 0 } : {})));
          }),
          na,
        );
      });
      blok.append(gooi, uit);
      return blok;
    },

    vertel: (stap, stand, hulp) => {
      const blok = maak('div');
      const tak = stap.als === undefined ? stap : (stand.onthouden[stap.als] ? stap.gelukt : stap.mislukt);
      blok.append(
        tweetalig('p', 'oefen-wie', { nl: 'Nu vertel jij wat er gebeurt. Zeg het hardop, bijvoorbeeld:', en: 'Now you tell what happens. Say it out loud, for example:' }),
        tweetalig('blockquote', 'oefen-citaat', tak.tekst),
      );
      if (tak.les) blok.append(tweetalig('p', '', tak.les));
      blok.append(knop(VERDER, 'knop knop-vol', () => hulp.verder({})));
      return blok;
    },

    einde: (stap, stand, hulp) => {
      const blok = maak('div');
      const score = stand.fouten === 0
        ? { nl: 'Alles in één keer goed!', en: 'Everything right first time!' }
        : { nl: `${stand.fouten} keer had je een tweede poging nodig. Speel nog eens en kijk of het zonder kan.`, en: `You needed a second try ${stand.fouten} time(s). Play again and see if you can do without.` };
      blok.append(
        tweetalig('p', 'oefen-klaar', stap.tekst),
        tweetalig('p', 'oefen-wie', score),
        knop({ nl: 'Nog een keer spelen', en: 'Play again' }, 'knop', hulp.opnieuw),
      );
      return blok;
    },
  };

  const BEGIN = { index: 0, onthouden: {}, fouten: 0 };

  const start = (wortel, scenario) => {
    let stand = BEGIN;

    const past = (stap, onthouden) => lijst(stap.alleenAls).every((sleutel) => Boolean(onthouden[sleutel]))
      && lijst(stap.alleenAlsNiet).every((sleutel) => !onthouden[sleutel]);

    const toon = () => {
      const stap = scenario.stappen[stand.index];
      const bouw = bouwers[stap.soort];
      if (!bouw) return;
      const hulp = {
        verder: (erbij) => {
          const onthouden = { ...stand.onthouden, ...erbij };
          // Sla stappen over die bij een andere afloop horen.
          const rest = scenario.stappen.slice(stand.index + 1);
          const sprong = rest.findIndex((s) => past(s, onthouden));
          stand = { ...stand, index: stand.index + 1 + (sprong === -1 ? rest.length - 1 : sprong), onthouden };
          toon();
          wortel.querySelector('button')?.focus({ preventScroll: true });
        },
        opnieuw: () => {
          stand = BEGIN;
          toon();
        },
        telFout: () => {
          stand = { ...stand, fouten: stand.fouten + 1 };
        },
      };
      // Geen "stap x van y": door de vertakkingen is y niet voor elke afloop gelijk.
      const teller = tweetalig('p', 'oefen-teller', { nl: 'Jij bent de spelleider', en: 'You are the Dungeon Master' });
      wortel.replaceChildren(tweetalig('h3', 'oefen-titel', scenario.titel), teller, bouw(stap, stand, hulp));
    };

    toon();
  };

  const scenarios = window.OEFENINGEN || {};
  document.querySelectorAll('.oefen[data-oefen]').forEach((wortel) => {
    const scenario = scenarios[wortel.dataset.oefen];
    if (scenario && Array.isArray(scenario.stappen) && scenario.stappen.length > 0) start(wortel, scenario);
  });
})();
