// Static pages and the exercise renderers share one language preference.
const siteLanguageKey = 'ai-hack-labs.language';
let siteLanguage = 'pl';
let englishRequest;
const originalText = new WeakMap();
const languageButton = document.getElementById('site-language');
const languageAttributes = ['aria-label', 'placeholder', 'title', 'alt'];
const excludedContent = 'script,style,noscript,template,[translate="no"],[data-localized],[lang="en"]:not(html)';

function preferredLanguage() {
 const urlLanguage = new URLSearchParams(location.search).get('lang');
 if (urlLanguage === 'en' || urlLanguage === 'pl') return urlLanguage;
 try {
  const saved = localStorage.getItem(siteLanguageKey) ?? localStorage.getItem('ai-hack-labs.test-language');
  return saved === 'en' ? 'en' : 'pl';
 } catch { return 'pl'; }
}

function englishText(source) {
 const text = source.trim();
 const dictionary = window.siteEnglish;
 if (!text || !dictionary) return source;
 function part(s) {
  if (Object.hasOwn(dictionary, s)) return dictionary[s];
  // Renderers combine content with counts, log entry numbers and section titles.
  const formats = [
   [/^(\d+) z (\d+) tematów$/, '$1 of $2 topics'],
   [/^(\d+) zagrożeń$/, '$1 threats'], [/^(\d+) scenariuszy testowych$/, '$1 test cases'],
   [/^Zaliczone: ([\d /]+)( scenariuszy)?$/, (_, n, unit) => 'Completed: ' + n + (unit ? ' scenarios' : '')],
   [/^Etap (\d+) z (\d+)$/, 'Stage $1 of $2'], [/^Etap (\d+)$/, 'Stage $1'],
   [/^Scenariusz (\d+) z (\d+)$/, 'Scenario $1 of $2'], [/^Lekcja (\d+)$/, 'Lesson $1'],
   [/^Tematy etapu (\d+)$/, 'Stage $1 topics'], [/^Wpis (\d+)$/, 'Entry $1'],
   [/^poziom (.+)$/, (_, v) => part(v) + ' level'],
   [/^Trafnie wskazany wpis (\d+)$/, 'Correctly identified entry $1'],
   [/^Twój wybór to wpis (\d+)\. Właściwy wpis to (\d+)$/, 'You chose entry $1. The correct entry is $2'],
   [/^(Twój wpis|Właściwy wpis|Rozwiązane): (.+)$/, (_, label, v) => part(label + ':') + ' ' + v],
   [/^(.+?) \((\d+)\)(\.?)$/, (_, name, count, stop) => part(name) + ' (' + count + ')' + stop],
   [/^„(.+)”$/, (_, quoted) => '“' + part(quoted) + '”'],
   [/^(\d+[.:]\d+)(\s+·\s+)(.+)$/, (_, time, sep, label) => time + sep + part(label)]
  ];
  for (const [pattern, replacement] of formats) if (pattern.test(s)) return s.replace(pattern, replacement);
  if (/^[.·—] /.test(s)) return s.slice(0,2) + part(s.slice(2));
  if (s.endsWith(' ·')) return part(s.slice(0,-2)) + ' ·';
  for (const sep of [' · ', ' — ', '. ']) {
   if (s.includes(sep)) return s.split(sep).map(chunk => part(chunk)).join(sep);
  }
  if (s.endsWith('.')) return part(s.slice(0,-1)) + '.';
  return s;
 }
 return source.replace(text, () => part(text));
}

function rememberTranslation(node, key, read, write) {
 const value = read();
 if (!value) return;
 let fields = originalText.get(node);
 const prior = fields?.get(key);
 const source = prior && prior.rendered === value ? prior.source : value;
 const rendered = siteLanguage === 'en' ? englishText(source) : source;
 if (rendered !== value) write(rendered);
 if (rendered !== source) {
  if (!fields) originalText.set(node, fields = new Map());
  fields.set(key, {source, rendered});
 } else if (fields) fields.delete(key);
}

function localizeNode(node) {
 if (node.nodeType === Node.TEXT_NODE) {
  if (node.parentElement?.matches('textarea')) return;
  rememberTranslation(node, 'text', () => node.data, value => { node.data = value; });
 } else if (node.nodeType === Node.ELEMENT_NODE) {
  const attrs = node.matches('meta[name="description"]') ? ['content'] : languageAttributes;
  for (const attr of attrs) if (node.hasAttribute(attr)) {
   rememberTranslation(node, attr, () => node.getAttribute(attr), value => node.setAttribute(attr, value));
  }
 }
}

function localizeTree(root) {
 const element = root.nodeType === Node.TEXT_NODE ? root.parentElement : root;
 if (!element || element.closest(excludedContent)) return;
 localizeNode(root);
 const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
  acceptNode(node) {
   return node.nodeType === Node.ELEMENT_NODE && node.matches(excludedContent) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
  }
 });
 while (walker.nextNode()) localizeNode(walker.currentNode);
}

const languageObserver = new MutationObserver(changes => {
 for (const change of changes) {
  if (change.type === 'childList') change.addedNodes.forEach(localizeTree);
  else if (change.type === 'attributes') {
   if (!change.target.closest(excludedContent)) localizeNode(change.target);
  } else localizeTree(change.target);
 }
});

function loadEnglish() {
 if (!englishRequest) englishRequest = new Promise((resolve, reject) => {
  const script = document.createElement('script');
  script.src = rootPath + 'assets/js/english.js';
  script.onload = resolve;
  script.onerror = () => { englishRequest = null; script.remove(); reject(new Error('language file')); };
  document.head.append(script);
 });
 return englishRequest;
}

function applySiteLanguage(lang) {
 languageObserver.disconnect();
 siteLanguage = lang;
 document.documentElement.lang = lang;
 languageButton.lang = lang === 'en' ? 'pl' : 'en';
 languageButton.textContent = lang === 'en' ? 'Polski' : 'English';
 languageButton.setAttribute('aria-label', lang === 'en' ? 'Przełącz na polski' : 'Switch to English');
 document.dispatchEvent(new Event('site-language-change'));
 localizeTree(document.documentElement);
 if (lang === 'en') languageObserver.observe(document.documentElement, {
  childList:true, characterData:true, subtree:true, attributes:true, attributeFilter:languageAttributes
 });
}

let languageRequestId = 0;
async function switchSiteLanguage(lang, save = false) {
 const id = ++languageRequestId;
 if (lang === 'en') {
  try { await loadEnglish(); }
  catch {
   if (id === languageRequestId) document.getElementById('live').textContent = 'Nie udało się wczytać angielskiej wersji. Spróbuj ponownie.';
   return;
  }
 }
 if (id !== languageRequestId) return;
 applySiteLanguage(lang);
 if (save) {
  let needsQuery = new URLSearchParams(location.search).has('lang');
  try { localStorage.setItem(siteLanguageKey, lang); } catch { needsQuery = true; }
  if (needsQuery) {
   const url = new URL(location.href);
   url.searchParams.set('lang', lang);
   history.replaceState(history.state, '', url);
  }
 }
}
languageButton.addEventListener('click', () => switchSiteLanguage(siteLanguage === 'pl' ? 'en' : 'pl', true));
window.addEventListener('pageshow', () => {
 const lang = preferredLanguage();
 if (lang !== siteLanguage) switchSiteLanguage(lang);
});
window.addEventListener('storage', event => {
 if (event.key === siteLanguageKey || event.key === null) switchSiteLanguage(preferredLanguage());
});
// Keep explicit language links usable when storage is disabled.
document.addEventListener('click', event => {
 const anchor = event.target.closest('a[href]');
 const lang = new URLSearchParams(location.search).get('lang');
 if (!anchor || !lang || anchor.hasAttribute('download') || anchor.getAttribute('href').startsWith('#')) return;
 const url = new URL(anchor.href);
 if (url.origin === location.origin && url.protocol === location.protocol) {
  url.searchParams.set('lang', siteLanguage);
  anchor.href = url.href;
 }
}, true);
if (preferredLanguage() === 'en') switchSiteLanguage('en');
