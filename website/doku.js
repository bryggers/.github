// Der Suchindex steht beim Bauen direkt vor diesem Skript.
const kapitel = document.querySelector('#kapitel');
const menu = document.querySelector('.mobil');
const suche = document.querySelector('.suche');
const feld = suche.querySelector('input');
const treffer = document.querySelector('#treffer');
const schmal = matchMedia('(max-width: 760px)');
function zeigen(offen) {
  menu.hidden = !schmal.matches;
  menu.setAttribute('aria-expanded', String(offen));
  kapitel.hidden = !offen;
}
zeigen(!schmal.matches);
schmal.addEventListener('change', () => zeigen(!schmal.matches));
menu.onclick = () => zeigen(kapitel.hidden);
suche.hidden = false;
const normal = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ß', 'ss');
feld.oninput = () => {
  const q = normal(feld.value.trim());
  treffer.replaceChildren();
  treffer.hidden = !q;
  kapitel.querySelector('nav').hidden = !!q;
  if (!q) return;
  const passt = (s) => q.split(/\s+/).every((w) => normal(s.titel + ' ' + s.inhalt).includes(w));
  for (const s of index.filter(passt)) {
    const a = document.createElement('a');
    a.href = new URL(s.url, document.querySelector('.dokumentation').href);
    a.textContent = s.titel;
    treffer.append(a);
  }
  if (!treffer.childElementCount) treffer.textContent = 'Kein Treffer. Probiere einen anderen Begriff.';
};
feld.onkeydown = (e) => {
  if (e.key === 'Enter') treffer.querySelector('a')?.click();
  if (e.key === 'Escape') {
    e.preventDefault();
    feld.value = '';
    feld.oninput();
  }
};
for (const block of document.querySelectorAll('pre')) {
  const btn = document.createElement('button');
  btn.textContent = 'Kopieren';
  btn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(block.textContent);
      btn.textContent = 'Kopiert';
    } catch {
      const r = document.createRange();
      r.selectNodeContents(block);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(r);
      btn.textContent = 'Markiert · bitte selbst kopieren';
    }
    setTimeout(() => (btn.textContent = 'Kopieren'), 2500);
  };
  block.before(btn);
}
