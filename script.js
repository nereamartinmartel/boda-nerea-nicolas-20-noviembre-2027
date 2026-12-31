// ===== Datos editables =====
const SURVEY_URL = '#';   // EDITAR: pegar aquí el enlace de la encuesta
const GIFT_IBAN = 'ES86 2100 4164 9622 0024 6451';   // EDITAR: número de cuenta, p. ej. 'ES12 3456 7890 1234 5678 9012'
const GIFT_HOLDERS = 'Nerea Martín y Nicolás Resusta';  // EDITAR: titulares, p. ej. 'Nerea … y Nicolás …'

// ===== Enlace de la encuesta (se aplica a todos los botones "data-survey") =====
document.querySelectorAll('[data-survey]').forEach(a => a.href = SURVEY_URL);

// ===== Regalo: mostrar la cuenta y el botón de copiar solo cuando haya número =====
if (GIFT_IBAN) {
  const iban = document.getElementById('gift-iban');
  const copy = document.getElementById('gift-copy');
  iban.removeAttribute('data-en');
  iban.textContent = GIFT_IBAN;
  iban.classList.add('filled');
  if (GIFT_HOLDERS) {
    const holders = document.getElementById('gift-holders');
    holders.textContent = 'Titulares: ' + GIFT_HOLDERS;
    holders.dataset.en = 'Account holders: ' + GIFT_HOLDERS.replace(' y ', ' and ');
    holders.dataset.eu = 'Titularrak: ' + GIFT_HOLDERS.replace(' y ', ' eta ');
  }
  copy.hidden = false;
  copy.addEventListener('click', () => {
    navigator.clipboard.writeText(GIFT_IBAN.replace(/\s/g, '')).then(() => {
      const label = copy.textContent;
      copy.textContent = META[document.documentElement.lang].copied;
      setTimeout(() => { copy.textContent = label; }, 2000);
    });
  });
}

// ===== Menú: resaltar la sección que se está viendo =====
const tabs = document.querySelectorAll('.tab');
const sections = [...tabs].map(t => document.querySelector(t.getAttribute('href')));

const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    tabs.forEach(t => t.classList.toggle('active', t.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

// ===== Idioma (castellano / inglés / euskera) =====
// Cada elemento con data-en / data-eu guarda su texto traducido; el castellano se guarda al cambiar.
const META = {
  es: { title: 'Nere & Nico · 19 y 20 de noviembre de 2027', countdown: 'Cuenta atrás', copied: 'Copiado ✓' },
  en: { title: 'Nere & Nico · 19–20 November 2027', countdown: 'Countdown', copied: 'Copied ✓' },
  eu: { title: 'Nere & Nico · 2027ko azaroaren 19a eta 20a', countdown: 'Atzerako kontaketa', copied: 'Kopiatuta ✓' }
};
const langButtons = document.querySelectorAll('.lang-switch button');

function setLang(lang) {
  if (!META[lang]) lang = 'es';
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
    el.innerHTML = lang === 'es' ? el.dataset.es : (el.dataset[lang] || el.dataset.es);
  });
  document.documentElement.lang = lang;
  document.title = META[lang].title;
  document.getElementById('countdown').setAttribute('aria-label', META[lang].countdown);
  langButtons.forEach(b => { b.hidden = b.dataset.lang === lang; });
  localStorage.setItem('lang', lang);
}

langButtons.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

// Idioma inicial: ?lang=en / ?lang=eu en el enlace, o el último elegido
const urlLang = new URLSearchParams(location.search).get('lang');
setLang(urlLang || localStorage.getItem('lang') || 'es');

// ===== Cuenta atrás hasta la ceremonia (hora de Canarias en noviembre = +00:00) =====
const WEDDING = new Date('2027-11-20T13:00:00+00:00');

function tick() {
  const diff = Math.max(0, WEDDING - new Date());
  const s = Math.floor(diff / 1000);
  document.getElementById('cd-days').textContent = Math.floor(s / 86400);
  document.getElementById('cd-hours').textContent = Math.floor(s / 3600) % 24;
  document.getElementById('cd-min').textContent = Math.floor(s / 60) % 60;
  document.getElementById('cd-sec').textContent = s % 60;
}
tick();
setInterval(tick, 1000);
