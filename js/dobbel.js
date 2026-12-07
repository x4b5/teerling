// De oefendobbelsteen: d20 + bonus tegen een doelgetal, gewoon, met Advantage of met Disadvantage.
// Gebruik in de HTML:
//   <div class="dobbel" data-bonus="3" data-doel="12"> … <button class="dobbel-gooi"> … <output class="dobbel-uit">
(() => {
  const ZIJDEN = 20;
  const WIJZEN = ['gewoon', 'advantage', 'disadvantage'];

  const worp = () => Math.floor(Math.random() * ZIJDEN) + 1;

  const kies = (wijze, eerste, tweede) => {
    if (wijze === 'advantage') return Math.max(eerste, tweede);
    if (wijze === 'disadvantage') return Math.min(eerste, tweede);
    return eerste;
  };

  const maak = (tag, klasse, tekst) => {
    const el = document.createElement(tag);
    if (klasse) el.className = klasse;
    if (tekst !== undefined) el.textContent = tekst;
    return el;
  };

  const tweetalig = (klasse, nl, en) => {
    const wrap = maak('div', klasse);
    wrap.append(maak('span', 'nl', nl), maak('span', 'en', en));
    return wrap;
  };

  const toonUitslag = (uit, { wijze, eerste, tweede, bonus, doel }) => {
    const gekozen = kies(wijze, eerste, tweede);
    const totaal = gekozen + bonus;
    const gelukt = totaal >= doel;

    const som = maak('div', 'dobbel-som');
    if (wijze !== 'gewoon') {
      const weg = gekozen === eerste ? tweede : eerste;
      som.append(maak('span', 'weg', String(weg)), document.createTextNode(' '));
    }
    const teken = bonus < 0 ? '−' : '+';
    som.append(document.createTextNode(`${gekozen} ${teken} ${Math.abs(bonus)} = ${totaal}`));

    const oordeel = gelukt
      ? tweetalig('dobbel-oordeel gelukt', `${totaal} is ${doel} of hoger: gelukt!`, `${totaal} is ${doel} or higher: success!`)
      : tweetalig('dobbel-oordeel mislukt', `${totaal} is lager dan ${doel}: mislukt.`, `${totaal} is lower than ${doel}: failure.`);

    uit.replaceChildren(som, oordeel);
  };

  const start = (blok) => {
    const bonus = Number.parseInt(blok.dataset.bonus ?? '0', 10);
    const doel = Number.parseInt(blok.dataset.doel ?? '10', 10);
    const knop = blok.querySelector('.dobbel-gooi');
    const uit = blok.querySelector('.dobbel-uit');
    if (!knop || !uit || Number.isNaN(bonus) || Number.isNaN(doel)) return;

    const wijzeKnoppen = [...blok.querySelectorAll('.dobbel-wijze button')];
    const huidigeWijze = () => {
      const aan = wijzeKnoppen.find((k) => k.getAttribute('aria-pressed') === 'true');
      return aan && WIJZEN.includes(aan.dataset.wijze) ? aan.dataset.wijze : 'gewoon';
    };

    wijzeKnoppen.forEach((k) => {
      k.addEventListener('click', () => {
        wijzeKnoppen.forEach((ander) => ander.setAttribute('aria-pressed', String(ander === k)));
      });
    });

    knop.addEventListener('click', () => {
      toonUitslag(uit, { wijze: huidigeWijze(), eerste: worp(), tweede: worp(), bonus, doel });
    });
  };

  document.querySelectorAll('.dobbel').forEach(start);
})();
