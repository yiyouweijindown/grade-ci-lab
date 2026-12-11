const fs = require('fs');
const p = 'postman/grade.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
let src = null;
for (const it of j.item) { if (it.name && it.name.indexOf('60') >= 0) { src = it; break; } }
if (!src) { console.log('NOT FOUND 60'); process.exit(1); }
const nw = JSON.parse(JSON.stringify(src));
nw.name = '05 Score 100';
if (nw.request && nw.request.body && nw.request.body.raw) { nw.request.body.raw = nw.request.body.raw.replace(/("score"\s*:\s*)60/, '$1100'); }
if (Array.isArray(nw.event)) { for (const ev of nw.event) { if (ev.script && Array.isArray(ev.script.exec)) { ev.script.exec = ev.script.exec.map(s => s.replace(/60 is passing/g, '100 is passing')); } } }
j.item = j.item.filter(it => !(it.name && it.name.indexOf('100') >= 0));
j.item.push(nw);
fs.writeFileSync(p, JSON.stringify(j, null, 2), 'utf8');
console.log('OK: 05 Score 100 added');