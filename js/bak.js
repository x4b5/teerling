// De dobbelbak op de spiekpagina: elke dobbelsteen uit de doos, voor als er een van tafel is gerold.
(() => {
  const worp = (zijden) => Math.floor(Math.random() * zijden) + 1;

  document.querySelectorAll('.bak').forEach((bak) => {
    const uit = bak.parentElement?.querySelector('.bak-uit');
    if (!uit) return;
    bak.querySelectorAll('button[data-zijden]').forEach((knop) => {
      const zijden = Number.parseInt(knop.dataset.zijden ?? '', 10);
      if (Number.isNaN(zijden) || zijden < 2) return;
      knop.addEventListener('click', () => {
        const klein = document.createElement('small');
        klein.textContent = ` d${zijden}`;
        uit.replaceChildren(document.createTextNode(String(worp(zijden))), klein);
      });
    });
  });
})();
