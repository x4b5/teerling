// Opent pagina's van de lokale site, maakt schermafbeeldingen en speelt de oefenronde door.
// Gebruik: node kijk.cjs <pagina> [<pagina> ...]
const { chromium } = require('playwright');
const path = require('path');

const BASIS = `file://${path.resolve(__dirname, '..')}/`;
const UIT = path.join(__dirname, 'beeld'); // staat in .gitignore
const paginas = process.argv.slice(2);

const speelDoor = async (oefen) => {
  for (let i = 0; i < 80; i += 1) {
    if ((await oefen.locator('.oefen-klaar').count()) > 0) return `uitgespeeld na ${i} klikken`;
    const knoppen = oefen.locator('button:not([disabled]):visible');
    const n = await knoppen.count();
    if (n === 0) return `vastgelopen op klik ${i}`;
    // Liefst "verder" of "gooi"; anders de eerste keuze die nog niet fout bleek.
    const vol = oefen.locator('button.knop-vol:visible, button.dobbel-gooi:not([disabled]):visible');
    if ((await vol.count()) > 0) { await vol.last().click(); continue; }
    const vers = oefen.locator('.oefen-opties button:not([data-gekozen]):not([disabled]):visible');
    await (await vers.count() > 0 ? vers.first() : knoppen.first()).click();
  }
  return 'niet uitgespeeld binnen 80 klikken';
};

(async () => {
  const browser = await chromium.launch();
  const fouten = [];
  for (const pagina of paginas) {
    for (const opzet of [
      { naam: 'tel-licht-nl', breed: 390, hoog: 844, kleur: 'light', taal: 'nl' },
      { naam: 'breed-donker-en', breed: 1100, hoog: 900, kleur: 'dark', taal: 'en' },
    ]) {
      const ctx = await browser.newContext({ viewport: { width: opzet.breed, height: opzet.hoog }, colorScheme: opzet.kleur, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => fouten.push(`${pagina} ${opzet.naam}: ${e.message}`));
      page.on('console', (m) => { if (m.type() === 'error') fouten.push(`${pagina} ${opzet.naam}: ${m.text()}`); });
      await page.goto(`${BASIS}${pagina}?lang=${opzet.taal}`, { waitUntil: 'networkidle' });
      // Spelleiderspagina's verbergen hun inhoud achter één klik; voor de test klappen we die open.
      await page.evaluate(() => document.querySelectorAll('details.geheim').forEach((d) => { d.open = true; }));
      const overloop = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const stam = `${pagina.replace('.html', '')}-${opzet.naam}`;
      await page.screenshot({ path: path.join(UIT, `${stam}.png`), fullPage: true });
      const rondes = page.locator('.oefen');
      const n = await rondes.count();
      const spel = [];
      for (let r = 0; r < n; r += 1) {
        spel.push(await speelDoor(rondes.nth(r)));
        await rondes.nth(r).screenshot({ path: path.join(UIT, `${stam}-oefen${r ? r + 1 : ''}.png`) });
      }
      console.log(`${stam}: zijwaartse overloop ${overloop}px · oefenronde: ${n ? spel.join(' / ') : 'geen oefenronde'}`);
      await ctx.close();
    }
  }
  await browser.close();
  console.log(fouten.length ? `FOUTEN:\n${fouten.join('\n')}` : 'geen fouten in de console');
})();
