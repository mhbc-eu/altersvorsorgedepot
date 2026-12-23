// Prüft die Seite vor jeder Veröffentlichung: node pruefen.mjs
import fs from 'node:fs';
const s = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8'), t = s.replace(/ /g, ' ').replace(/base64,[^)]*/g, '');
let fehler = 0; const pruefe = (ok, m) => { console.log((ok ? 'ok      ' : 'FEHLER  ') + m); if (!ok) fehler++; };
for (const x of ['Keine Anlage- oder Steuerberatung', 'Keine Empfehlung für einen Anbieter oder ein Produkt', 'Keine Provisionen', 'Offenlegung.', 'Eigene Angaben ohne Gewähr', 'Stand der Daten:', 'Keine Garantie und keine Pflicht zur Aktualisierung']) pruefe(t.includes(x), 'Hinweis vorhanden: ' + x);
// Die Hinweise auf der GitHub-Startseite müssen Wort für Wort denen auf der Seite entsprechen
const punkte = t.slice(t.indexOf('class="hinweis"')).split('</ul>')[0].match(/<li>(.*?)<\/li>/g).map(x => x.replace(/<[^>]+>/g, '').trim());
const lies = fs.readFileSync(new URL('./README.md', import.meta.url), 'utf8').replace(/\*\*/g, '');
pruefe(punkte.length >= 5 && punkte.every(p => lies.includes(p)), `alle ${punkte.length} Hinweise stehen auch in der README`);
pruefe([...lies.matchAll(/\]\((bilder\/[^)]+)\)/g)].every(m => fs.existsSync(new URL('./' + m[1], import.meta.url))), 'Bilder der README vorhanden');
pruefe(/class="hinweis" role="note"><details open>/.test(t), 'Hinweiskasten startet ausgeklappt');
pruefe(/href="https:[^"]+\/impressum"/.test(t) && /href="https:[^"]+\/datenschutz"/.test(t), 'Impressum und Datenschutz verlinkt');
const ERLAUBT = ['#0D2040', '#0D52BF', '#116DFF', '#E8730E', '#F59E3F', '#F0F5FF', '#F5F6F8', '#DFE3E8', '#1A1A1A', '#4A5056', '#6E747A', '#E3E3E3', '#C9CED4', '#C7D7F5', '#FFFFFF'];
const fremd = [...new Set(t.match(/#[0-9a-f]{6}\b/gi).map(f => f.toUpperCase()))].filter(f => !ERLAUBT.includes(f));
pruefe(fremd.length === 0, 'nur Farben der Palette' + (fremd.length ? ': ' + fremd : ''));
pruefe(!/prefers-color-scheme/.test(t) && t.includes('id="ansicht"'), 'startet immer hell, dunkel nur über den Knopf');
pruefe(!/EMPFEHLUNG|Empfehlung für das|Passt, wenn|Lohnt sich das|sind sinnvoll|ist besser<|beste Einstieg|Nichts überstürzen/.test(t), 'keine Empfehlungen und keine Ratschläge');
const zaehlaufruf="fetch('https://www.mhbc.eu/avd/'+art,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',keepalive:true})";
pruefe(t.includes(zaehlaufruf) && !/<(script|link|img|iframe)[^>]+(src|href)=/.test(t) && !/url\(\s*["']?https?:|@import|fetch\(|sendBeacon|XMLHttpRequest/.test(t.replace(zaehlaufruf,'')), 'nur leere Zählanfrage ohne Cookies, keine externen Ressourcen');
const js = s.slice(s.lastIndexOf('<script>') + 8, s.lastIndexOf('</script>')), kern = js.slice(0, js.indexOf('// ---------- Oberfläche'));
const zaehlcode=js.slice(js.indexOf('// Nur die öffentliche Fassung'));
function messung(origin,referrer){
  const events=[];
  let klick;
  new Function('location','document','fetch','$',zaehlcode)(
    {origin,pathname:'/altersvorsorgedepot/'},{referrer},
    url=>{events.push(url.split('/').pop());return Promise.resolve();},
    ()=>({querySelector:()=>({addEventListener:(_,fn)=>{klick=fn;}})}));
  klick?.();
  return events.join(',');
}
const live='https://mhbc-eu.github.io';
pruefe(messung(live,'https://www.linkedin.com/feed/')==='linkedin,download' &&
  messung(live,'https://notlinkedin.com/')==='aufruf,download' &&
  messung(live,'')==='aufruf,download' && messung('null','')==='' &&
  messung('https://localhost','')==='', 'nur Onlinefassung zählt, LinkedIn nur bei erkennbarer Herkunft');
const N = new Function(kern + ';return {rechne,heutigerWert,rentenvergleich,kvBeitrag,PROFILE,ANBIETER,zulage,kostenBis,setzeEigen,findeAnbieter,liste:()=>LISTE,einzeln}')();
pruefe(N.zulage(1800, 0) === 540 && N.zulage(1800, 2) === 1140 && N.zulage(119, 0) === 0, 'Zulage nach §§ 84 bis 86 EStG');
let z = 0; for (const p of Object.values(N.PROFILE)) for (const a of ['plan', 'rente', 'alles']) for (const k of [false, true]) { const r = N.rechne({ ...p, auszahlung: a, kombi: k }); if (![r.K0, r.sumA, r.sumE, r.plus].every(Number.isFinite)) z++; }
pruefe(z === 0, 'alle Beispiele rechnen ohne Fehler');
// Eigene Angaben: wirken in der Rechnung, können keinen Code einschleusen und lassen sich ganz entfernen
const vorher = JSON.stringify(N.liste()), P1 = N.PROFILE.person1, mitAnbieter = n => N.rechne({ ...P1, anbieter: { ...P1.anbieter, gleit: n } }).K0, dkb = mitAnbieter('DKB');
N.setzeEigen({ neu: [{ a: 'gleit', n: '<img src=x onerror=1>"Test', k: '0,19', f: 0 }, { a: 'gleit', n: 'dkb', k: 1, f: 0 }, { a: 'gleit', n: 'Zu teuer', k: 99, f: 0 }, null], kosten: { 'gleit|DKB': { k: 2, f: 10 }, 'gleit|quirion': { k: 'x' } } });
const neu = N.liste().gleit.filter(x => x.neu);
pruefe(neu.length === 1 && !/[<>"]/.test(neu[0].n) && Math.abs(mitAnbieter(neu[0].n) - dkb) < .01, 'eigener Anbieter wird bereinigt und richtig gerechnet');
pruefe(mitAnbieter('DKB') < dkb && !N.findeAnbieter('gleit', 'quirion').geaendert, 'geänderte Kosten wirken, ungültige werden verworfen');
N.setzeEigen(null); pruefe(JSON.stringify(N.liste()) === vorher && mitAnbieter('DKB') === dkb, 'eigene Angaben lassen sich vollständig zurücknehmen');
const varianten = new Function(kern + js.slice(js.indexOf('const pct='),js.indexOf('const KEY=')) +
  js.slice(js.indexOf('function szenarien('),js.indexOf('function zeigeSzenarien(')) + ';return szenarien')();
const offen = ['gleit','eigen'].flatMap(a => N.liste()[a].filter(x => x.s[0][1] === 0 && x.h?.includes('offener Dauer')));
pruefe(offen.length === 5 && offen.every(x => x.s[1][0] === 2 && x.s[1][1] === (x.n === 'quirion' ? .08 : .2)), 'gleiche Dauer und getrennte Fondskosten bei offenen Fristen');
let korrekt = true;
for (const profil of Object.values(N.PROFILE)) for (const auszahlung of ['plan','rente','alles']) for (const kombi of [false,true]) {
  const p = {...profil,auszahlung,kombi}, vor = JSON.stringify(p), r = N.rechne(p);
  const rows = varianten(p,r);
  korrekt &&= rows.length === 4 && rows.every(([,x]) => Number.isFinite(x.plus)) &&
    rows[0][1] === r && rows[3][1].sumE === r.sumE && rows[3][1].sumA <= r.sumA && JSON.stringify(p) === vor;
}
pruefe(korrekt, 'Szenarien für alle Beispiele, Auszahlungsarten und Vertragszahlen ohne Änderung der Eingaben');
const kaufProbe={m1:121,lumpNet:242}, kurz={alter:65,start:67,inflation:.1};
pruefe(Math.abs(N.heutigerWert(kaufProbe,kurz)-100)<1e-8 && N.heutigerWert(kaufProbe,kurz,0)===121 &&
  Math.abs(N.heutigerWert(kaufProbe,{...kurz,auszahlung:'alles'})-200)<1e-8 &&
  N.rechne({...P1,inflation:.05}).sumA===N.rechne(P1).sumA,'Inflation ändert nur die Kaufkraft von Monatsrate und Einmalzahlung');
const freiwillig = {...N.PROFILE.person2,kv:.21,kvAndere:75500};
pruefe(N.kvBeitrag(freiwillig,2000)===210 && N.kvBeitrag(freiwillig,500)===105 &&
  N.kvBeitrag({...freiwillig,kvAndere:80000},2000)===0, 'Beiträge nur bis zur verbleibenden Beitragsbemessungsgrenze');
let deckel=true,crash=true;
for (const profil of Object.values(N.PROFILE)) for (const kombi of [true,false]) {
  const p={...profil,kombi,teil:.3};
  for (const auszahlung of ['plan','rente','alles']) {
    const a=N.rechne({...p,auszahlung}),b=N.rechne({...p,auszahlung,kv:.21,kvAndere:76500});
    deckel &&= a.sumA===b.sumA && a.sumE===b.sumE;
  }
  const raten=q=>N.rechne(q).reihe.filter(j=>j.phase==='aus').map(j=>j.nettoA);
  const a=raten(p),b=raten({...p,crashImPlan:true});
  crash &&= a[0]===b[0] && a[1]===b[1] && a[2]>b[2];
}
pruefe(deckel,'keine Zusatzbeiträge bei ausgeschöpfter Grenze in beiden Depots');
pruefe(crash,'Aktiencrash im zweiten Jahr verändert erst die dritte Rate');
const ohneAktien={...P1,anteil:{...P1.anteil,gleit:0}};
pruefe(N.rechne(ohneAktien).sumA===N.rechne({...ohneAktien,crashImPlan:true}).sumA,'kein Crashverlust ohne Aktien');
const muster={...N.PROFILE.person2,rAktien:0,rSicher:0,kAvd:0,rf:40,zveAlter:0};
pruefe(N.rentenvergleich(muster).ab===88 && N.rentenvergleich({...muster,rf:15}).ab===null &&
  N.rentenvergleich({...muster,auszahlung:'alles',teil:.3}).teil===0,'Rentenvergleich inklusive fehlendem Vorsprung und Einmalzahlung');
try { new Function(js); pruefe(true, 'Skript ist gültig'); } catch (e) { pruefe(false, 'Skript: ' + e.message); }
process.exit(fehler ? 1 : 0);
