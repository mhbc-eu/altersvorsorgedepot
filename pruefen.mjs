// Prüft die Seite vor jeder Veröffentlichung: node pruefen.mjs
import fs from 'node:fs';
const s = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8'), t = s.replace(/ /g, ' ').replace(/base64,[^)]*/g, '');
let fehler = 0; const pruefe = (ok, m) => { console.log((ok ? 'ok      ' : 'FEHLER  ') + m); if (!ok) fehler++; };
for (const x of ['Keine Anlage- oder Steuerberatung', 'Keine Empfehlung für einen Anbieter oder ein Produkt', 'Stand der Daten:', 'Keine Garantie und keine Pflicht zur Aktualisierung']) pruefe(t.includes(x), 'Hinweis vorhanden: ' + x);
// Die Hinweise auf der GitHub-Startseite müssen Wort für Wort denen auf der Seite entsprechen
const punkte = t.slice(t.indexOf('class="hinweis"')).split('</ul>')[0].match(/<li>(.*?)<\/li>/g).map(x => x.replace(/<[^>]+>/g, '').trim());
const lies = fs.readFileSync(new URL('./README.md', import.meta.url), 'utf8').replace(/\*\*/g, '');
pruefe(punkte.length >= 5 && punkte.every(p => lies.includes(p)), `alle ${punkte.length} Hinweise stehen auch in der README`);
pruefe([...lies.matchAll(/\]\((bilder\/[^)]+)\)/g)].every(m => fs.existsSync(new URL('./' + m[1], import.meta.url))), 'Bilder der README vorhanden');
pruefe(/href="https:[^"]+\/impressum"/.test(t) && /href="https:[^"]+\/datenschutz"/.test(t), 'Impressum und Datenschutz verlinkt');
const ERLAUBT = ['#0D2040', '#0D52BF', '#116DFF', '#E8730E', '#F59E3F', '#F0F5FF', '#F5F6F8', '#DFE3E8', '#1A1A1A', '#4A5056', '#6E747A', '#E3E3E3', '#C9CED4', '#C7D7F5', '#FFFFFF'];
const fremd = [...new Set(t.match(/#[0-9a-f]{6}\b/gi).map(f => f.toUpperCase()))].filter(f => !ERLAUBT.includes(f));
pruefe(fremd.length === 0, 'nur Farben der Palette' + (fremd.length ? ': ' + fremd : ''));
pruefe(!/prefers-color-scheme/.test(t) && t.includes('id="ansicht"'), 'startet immer hell, dunkel nur über den Knopf');
pruefe(!/EMPFEHLUNG|Empfehlung für das/.test(t), 'keine Anbieterempfehlung');
pruefe(!/<(script|link|img|iframe)[^>]+(src|href)=/.test(t) && !/url\(\s*["']?https?:|@import|fetch\(/.test(t), 'lädt nichts von fremden Servern');
const js = s.slice(s.lastIndexOf('<script>') + 8, s.lastIndexOf('</script>')), kern = js.slice(0, js.indexOf('// ---------- Oberfläche'));
const N = new Function(kern + ';return {rechne,PROFILE,ANBIETER,zulage,kostenBis}')();
pruefe(N.zulage(1800, 0) === 540 && N.zulage(1800, 2) === 1140 && N.zulage(119, 0) === 0, 'Zulage nach §§ 84 bis 86 EStG');
let z = 0; for (const p of Object.values(N.PROFILE)) for (const a of ['plan', 'rente', 'alles']) for (const k of [false, true]) { const r = N.rechne({ ...p, auszahlung: a, kombi: k }); if (![r.K0, r.sumA, r.sumE, r.plus].every(Number.isFinite)) z++; }
pruefe(z === 0, 'alle Beispiele rechnen ohne Fehler');
try { new Function(js); pruefe(true, 'Skript ist gültig'); } catch (e) { pruefe(false, 'Skript: ' + e.message); }
process.exit(fehler ? 1 : 0);
