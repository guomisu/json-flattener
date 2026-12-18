import fs from 'fs';
let input='';
try{ const files=fs.readdirSync('/input').filter(f=>f.endsWith('.in')); if(files.length){ input=fs.readFileSync('/input/'+files[0],'utf8'); } }catch(e){}
if(!input) input=fs.readFileSync(0,'utf8');
const data=JSON.parse(input);
const cols=new Set(); const rows=[];
for(const obj of data){ const row={}; const stack=[[obj,'']]; while(stack.length){ const [v,p]=stack.pop(); if(v&&typeof v==='object'&&!Array.isArray(v)){ for(const k in v) stack.push([v[k],p?p+'.'+k:k]); } else { row[p]=v; cols.add(p); } } rows.push(row); }
const sorted=[...cols].sort();
const esc=s=>{ s=String(s); return /[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s; };
let out=sorted.map(esc).join(',')+'\n';
for(const row of rows){ out+=sorted.map(c=>{ const v=row[c]; if(v===undefined||v===null) return ''; if(Array.isArray(v)) return esc(JSON.stringify(v)); return esc(v); }).join(',')+'\n'; }
try{ const files=fs.readdirSync('/input').filter(f=>f.endsWith('.in')); if(files.length){ fs.mkdirSync('/output',{recursive:true}); fs.writeFileSync('/output/'+files[0].replace(/\.in$/,'.out'),out); } else process.stdout.write(out); }catch(e){ process.stdout.write(out); }
