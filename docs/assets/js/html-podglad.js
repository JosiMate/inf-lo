/* Podgląd HTML i CSS na żywo — uczeń zmienia kod, strona obok odświeża się sama.
 *
 * Autorowanie w Markdownie (kod w ukrytych polach textarea, żeby Markdown go nie ruszał):
 *
 *     <div class="html-podglad" markdown="0" data-wysokosc="220">
 *     <textarea hidden data-jezyk="html">
 *     <h1>Witaj</h1>
 *     </textarea>
 *     <textarea hidden data-jezyk="css">
 *     h1 { color: teal; }
 *     </textarea>
 *     </div>
 *
 * NIE używaj tu <script type="text/plain">: przy przejściu z menu (navigation.instant)
 * Material podmienia każdy <script> w treści na nowy, bez atrybutów, i wykonuje go
 * jako JavaScript — kod HTML i CSS daje błąd składni, a podgląd zostaje pusty.
 * Stary zapis jest nadal czytany (gdy strona ładuje się wprost z adresu).
 * W treści pola nie może wystąpić „</textarea>”, a encje (&amp;) trzeba podwoić.
 *
 * Sprawdzanie (opcjonalne) — trzecie ukryte pole z JSON-em; pojawia się przycisk „✓ Sprawdź”:
 *
 *     <textarea hidden data-jezyk="testy">
 *     [
 *       {"html": "h1", "opis": "jest nagłówek h1"},
 *       {"html": "nav a", "ile": 2, "opis": "w nav są co najmniej 2 odnośniki"},
 *       {"brak": "img:not([alt])", "opis": "każdy obraz ma alt"},
 *       {"css": "p", "opis": "jest reguła dla p"},
 *       {"css": "nav a", "wlasciwosc": "color", "opis": "linki w menu mają kolor"}
 *     ]
 *     </textarea>
 *
 * html — selektor, który musi pasować (domyślnie do ≥ 1 elementu, „ile” = minimum);
 * brak — selektor, który nie może pasować do żadnego elementu;
 * css — selektor reguły, która musi istnieć w CSS (także wewnątrz @media);
 * wlasciwosc — (z css) reguła musi ustawiać tę właściwość; wartosc — (z wlasciwosc) wartość musi ją zawierać.
 * Sprawdzanie działa w przeglądarce, nic nie jest wysyłane ani oceniane. DOMParser po cichu
 * naprawia błędy HTML, więc testy NIE zastępują walidatora W3C — sprawdzają obecność, nie wygląd.
 *
 * Bloku CSS może nie być. data-wysokosc — wysokość podglądu w pikselach
 * (domyślnie 200). Podgląd działa w ramce z atrybutem sandbox bez skryptów:
 * nic nie jest wysyłane ani zapisywane, „Przywróć przykład” cofa zmiany.
 * Przyciski „Telefon” i „Komputer” zmieniają szerokość ramki — do sprawdzania
 * reguł @media. Ramkę można badać w narzędziach przeglądarki (F12).
 */
(function () {
  "use strict";

  const esc = (s) => String(s).replace(/[&<>"]/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[z]));

  // Usuwa wspólne wcięcie (kod w Markdownie bywa wcięty) i puste linie na brzegach.
  function bezWciecia(t) {
    const linie = String(t).replace(/\t/g, "  ").split("\n");
    while (linie.length && !linie[0].trim()) linie.shift();
    while (linie.length && !linie[linie.length - 1].trim()) linie.pop();
    const wc = Math.min(...linie.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return linie.map((l) => l.slice(isFinite(wc) ? wc : 0)).join("\n");
  }

  function dokument(html, css) {
    const pelny = /<html[\s>]/i.test(html);
    const styl = css ? `<style>\n${css}\n</style>` : "";
    if (pelny) return html.replace(/<\/head>/i, `${styl}</head>`);
    return `<!DOCTYPE html><html lang="pl"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>body{font-family:system-ui,sans-serif;margin:12px;line-height:1.4}</style>${styl}</head><body>${html}</body></html>`;
  }

  const norm = (t) => String(t).replace(/\s+/g, " ").trim().toLowerCase();

  // Wszystkie reguły stylu, także zagnieżdżone (@media, @supports).
  function reguly(arkusz) {
    const wynik = [];
    const idz = (lista) => { for (const r of lista) { if (r.selectorText !== undefined) wynik.push(r); else if (r.cssRules) idz(r.cssRules); } };
    idz(arkusz.cssRules);
    return wynik;
  }

  function sprawdz(testy, html, css) {
    let doc = null, arkusz = null;
    try { doc = new DOMParser().parseFromString(html, "text/html"); } catch (e) { /* zostaje null */ }
    try { arkusz = new CSSStyleSheet(); arkusz.replaceSync(css); } catch (e) { arkusz = null; }
    const lista = arkusz ? reguly(arkusz) : [];
    return testy.map((t) => {
      let ok = false;
      try {
        if (t.html) ok = !!doc && doc.querySelectorAll(t.html).length >= (t.ile || 1);
        else if (t.brak) ok = !!doc && doc.querySelectorAll(t.brak).length === 0;
        else if (t.css) {
          const cel = norm(t.css);
          ok = lista.some((r) => r.selectorText.split(",").some((sel) => norm(sel) === cel)
            && (!t.wlasciwosc || (r.style.getPropertyValue(t.wlasciwosc).trim() !== ""
              && (!t.wartosc || norm(r.style.getPropertyValue(t.wlasciwosc)).includes(norm(t.wartosc))))));
        }
      } catch (e) { ok = false; }   // np. błędny selektor w teście
      return { ok, opis: t.opis || t.html || t.brak || t.css };
    });
  }

  function uruchom(host) {
    if (host.dataset.gotowe) return;
    host.dataset.gotowe = "1";
    const zrodla = {};
    let testy = null;
    host.querySelectorAll("textarea[data-jezyk], script[data-jezyk]").forEach((s) => {
      const tekst = bezWciecia(s.tagName === "TEXTAREA" ? s.value : s.textContent);
      if (s.dataset.jezyk === "testy") { try { testy = JSON.parse(tekst); } catch (e) { testy = null; } }
      else zrodla[s.dataset.jezyk] = tekst;
    });
    if (!Array.isArray(testy) || !testy.length) testy = null;
    const wys = parseInt(host.dataset.wysokosc, 10) || 200;
    const pola = ["html", "css"].filter((j) => j in zrodla);
    host.innerHTML = `
      <div class="hp-edytory hp-${pola.length}">${pola.map((j) => `
        <label class="hp-pole"><span class="hp-etyk">${j.toUpperCase()}</span>
          <textarea data-jezyk="${j}" spellcheck="false" autocomplete="off" autocapitalize="off"
            aria-label="Kod ${j.toUpperCase()} – możesz go zmieniać">${esc(zrodla[j])}</textarea></label>`).join("")}
      </div>
      <div class="hp-pasek">
        <span class="hp-etyk">Podgląd</span>
        <span class="hp-przyciski">
          <button type="button" class="md-button hp-szer" data-szer="360" title="Szerokość ekranu telefonu (360 px)">Telefon</button>
          <button type="button" class="md-button hp-szer hp-wyb" data-szer="" title="Pełna szerokość">Komputer</button>
          ${testy ? '<button type="button" class="md-button hp-sprawdz" title="Sprawdź kod według listy wymagań">✓ Sprawdź</button>' : ""}
          <button type="button" class="md-button hp-reset" title="Wróć do kodu z przykładu">Przywróć przykład</button>
        </span>
      </div>
      <div class="hp-ramka-wrap"><iframe class="hp-ramka" sandbox title="Podgląd strony" style="height:${wys}px"></iframe></div>
      ${testy ? '<div class="hp-wynik" aria-live="polite" hidden></div>' : ""}`;
    const ramka = host.querySelector("iframe");
    const pole = (j) => host.querySelector(`textarea[data-jezyk="${j}"]`);
    let czas = null;
    const odswiez = () => { ramka.srcdoc = dokument(pole("html") ? pole("html").value : "", pole("css") ? pole("css").value : ""); };
    host.querySelectorAll("textarea").forEach((t) => {
      const dopasuj = () => { t.style.height = "auto"; t.style.height = Math.min(Math.max(t.scrollHeight + 4, 80), 420) + "px"; };
      t.addEventListener("input", () => { dopasuj(); clearTimeout(czas); czas = setTimeout(odswiez, 250); });
      t.addEventListener("keydown", (e) => {          // Tab wstawia dwie spacje; Esc oddaje fokus stronie
        if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault();
          const a = t.selectionStart, b = t.selectionEnd;
          t.value = t.value.slice(0, a) + "  " + t.value.slice(b);
          t.selectionStart = t.selectionEnd = a + 2;
          t.dispatchEvent(new Event("input"));
        }
        if (e.key === "Escape") t.blur();
      });
      requestAnimationFrame(dopasuj);
    });
    const wynik = host.querySelector(".hp-wynik");
    if (testy) host.querySelector(".hp-sprawdz").addEventListener("click", () => {
      const w = sprawdz(testy, pole("html") ? pole("html").value : "", pole("css") ? pole("css").value : "");
      const dobre = w.filter((x) => x.ok).length;
      wynik.hidden = false;
      wynik.innerHTML = `<p class="hp-podsum">${dobre === w.length ? "Wszystko się zgadza" : `Spełnione: ${dobre} z ${w.length}`}
        <small>(sprawdzam obecność elementów i reguł — to nie zastępuje walidatora W3C)</small></p>
        <ul>${w.map((x) => `<li class="${x.ok ? "hp-ok" : "hp-brak"}"><span aria-hidden="true">${x.ok ? "✓" : "✗"}</span>
        <span class="hp-sr">${x.ok ? "spełnione:" : "niespełnione:"}</span> ${esc(x.opis)}</li>`).join("")}</ul>`;
    });
    host.querySelector(".hp-reset").addEventListener("click", () => {
      if (wynik) wynik.hidden = true;
      pola.forEach((j) => { pole(j).value = zrodla[j]; pole(j).dispatchEvent(new Event("input")); });
      odswiez();
    });
    host.querySelectorAll(".hp-szer").forEach((b) => b.addEventListener("click", () => {
      host.querySelectorAll(".hp-szer").forEach((x) => x.classList.toggle("hp-wyb", x === b));
      ramka.style.width = b.dataset.szer ? b.dataset.szer + "px" : "";
    }));
    odswiez();
  }

  function start() {
    document.querySelectorAll(".html-podglad").forEach(uruchom);
  }

  // navigation.instant podmienia treść bez przeładowania strony, więc
  // montujemy się na document$, a nie na DOMContentLoaded.
  if (typeof document$ !== "undefined") document$.subscribe(start);
  else document.addEventListener("DOMContentLoaded", start);
})();
