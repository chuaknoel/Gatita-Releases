import { messages } from './translations.js';

const prefs = 'gatita.pages.language';
const languages = ['ko','en','ja','fr','de'];
const names = ['한국어','English','日本語','Français','Deutsch'];
const browser = typeof window !== 'undefined';
function preferredLanguage() {
  if (!browser) return 'ko';
  return (navigator.languages?.length ? navigator.languages : [navigator.language])
    .map(s=>String(s).toLowerCase().split(/[-_]/)[0]).find(s=>languages.includes(s)) || 'en';
}
function saved() {
  try {
    const v=window.localStorage.getItem(prefs);
    if(languages.includes(v))return v;
  } catch { /* Private browsing can disable storage. */ }
  return 'auto';
}
let choice=saved();
export let locale=choice==='auto'?preferredLanguage():choice;
export function pick(ko,en,ja,fr,de) {return [ko,en,ja,fr,de][languages.indexOf(locale)];}
// Only static application text is translated. User and server data never pass through a DOM translator.
export function tr(ko) {
  const row=messages[ko];
  return locale==='ko'||!Array.isArray(row)?ko:row[languages.indexOf(locale)-1];
}
export function languageSelector() {
  const label=pick('언어','Language','言語','Langue','Sprache');
  const auto=pick('브라우저 언어','Browser language','ブラウザの言語','Langue du navigateur','Browsersprache');
  return `<label class="language-switch" title="${label}">
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.5" ry="9"/><path d="M3 12h18"/></svg>
    <span aria-hidden="true">${locale.toUpperCase()}</span>
    <select aria-label="${label}" id="ui-language">${['auto',...languages].map((k,i)=>`<option value="${k}" lang="${i?k:locale}" ${k===choice?'selected':''}>${i?names[i-1]:auto+' · '+names[languages.indexOf(preferredLanguage())]}</option>`).join('')}</select>
  </label>`;
}
export function bindLanguage(onChange) {
  function paint() {
    document.documentElement.lang=locale;
    document.title=pick('같이타 · 우리 카풀을 더 가볍게','Gatita · Carpool together','Gatita · みんなの相乗り','Gatita · Covoiturage entre proches','Gatita · Gemeinsam fahren');
    document.querySelector('.skip-link').textContent=pick('본문으로 바로가기','Skip to content','本文へ','Aller au contenu','Zum Inhalt');
    document.querySelector('meta[name=description]').content=pick('오늘의 탑승 기록부터 월말 정산까지. 같이타에서 우리 카풀을 가볍게 관리하세요.','Track your rides, groups and monthly settlements.','乗車記録から月末の精算まで、相乗りをまとめて管理。','Suivez vos trajets, groupes et décomptes mensuels.','Fahrten, Gruppen und monatliche Abrechnungen verwalten.');
  }
  function apply(value) {
    choice=value;
    locale=choice==='auto'?preferredLanguage():choice;
    paint();
    onChange();
  }
  paint();
  document.addEventListener('change',event=>{
    if(event.target.id!=='ui-language')return;
    const v=event.target.value;
    if(v!=='auto'&&!languages.includes(v))return;
    try{if(v==='auto')window.localStorage.removeItem(prefs);else window.localStorage.setItem(prefs,v)}catch { /* Keep this choice for this tab. */ }
    apply(v);
    document.getElementById('ui-language')?.focus({preventScroll:true});
  });
  function refreshChoice(){
    if(document.querySelector('dialog[open]')) return;
    const next=saved();
    if(next!==choice || (next==='auto'&&locale!==preferredLanguage()))apply(next);
  }
  window.addEventListener('storage',event=>{if(event.key===prefs)refreshChoice()});
  window.addEventListener('pageshow',event=>{if(event.persisted)refreshChoice()});
  window.addEventListener('languagechange',()=>{
    if(choice!=='auto')return;
    const modal=document.querySelector('dialog[open]');
    if(modal)modal.addEventListener('close',()=>apply('auto'),{once:true});
    else apply('auto');
  });
}
