// Taalknop en afvinklijst. Alles blijft op het eigen apparaat; er gaat niets naar een server.
(() => {
  const TALEN = ['nl', 'en'];
  const SLEUTEL_TAAL = 'teerling:taal';
  const SLEUTEL_LIJST = 'teerling:afgevinkt';

  // In een privévenster of met geblokkeerde opslag mag de site gewoon doorwerken:
  // dan onthouden we de keuze alleen niet.
  const lees = (sleutel) => {
    try { return window.localStorage.getItem(sleutel); } catch { return null; }
  };
  const bewaar = (sleutel, waarde) => {
    try { window.localStorage.setItem(sleutel, waarde); } catch { /* niet onthouden is prima */ }
  };

  const zetTaal = (taal) => {
    if (!TALEN.includes(taal)) return;
    const wortel = document.documentElement;
    wortel.dataset.lang = taal;
    wortel.lang = taal;
    const titel = wortel.dataset[taal === 'nl' ? 'titelNl' : 'titelEn'];
    if (titel) document.title = titel;
    document.querySelectorAll('.taal button').forEach((knop) => {
      knop.setAttribute('aria-pressed', String(knop.dataset.taal === taal));
    });
  };

  const startTaal = () => {
    zetTaal(document.documentElement.dataset.lang || 'nl');
    document.querySelectorAll('.taal button').forEach((knop) => {
      knop.addEventListener('click', () => {
        zetTaal(knop.dataset.taal);
        bewaar(SLEUTEL_TAAL, knop.dataset.taal);
      });
    });
  };

  const leesAfgevinkt = () => {
    try {
      const ruw = JSON.parse(lees(SLEUTEL_LIJST) || '[]');
      return Array.isArray(ruw) ? ruw.filter((id) => typeof id === 'string') : [];
    } catch {
      return [];
    }
  };

  const startAfvinklijst = () => {
    const vakjes = [...document.querySelectorAll('.afvink input[type="checkbox"][data-id]')];
    if (vakjes.length === 0) return;
    const afgevinkt = leesAfgevinkt();
    vakjes.forEach((vakje) => {
      vakje.checked = afgevinkt.includes(vakje.dataset.id);
      vakje.addEventListener('change', () => {
        const zonder = leesAfgevinkt().filter((id) => id !== vakje.dataset.id);
        const nieuw = vakje.checked ? [...zonder, vakje.dataset.id] : zonder;
        bewaar(SLEUTEL_LIJST, JSON.stringify(nieuw));
      });
    });
  };

  startTaal();
  startAfvinklijst();
  // Printen: open eerst het geheime deel, anders komt het niet op papier.
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('details.geheim').forEach((d) => { d.open = true; });
  });
})();
