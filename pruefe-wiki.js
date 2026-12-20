// Prüft das Wiki auf kaputte Links und verwaiste Seiten. Aufruf: node pruefe-wiki.js wiki
const fs=require("fs"),path=require("path");const W=process.argv[2];
const files=[];(function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?walk(p):f.endsWith(".md")&&files.push(path.relative(W,p))}})(W);
const set=new Set(files);const incoming={};const broken=[],fmBroken=[],fmMissing=[],stubs=[];let links=0;
const REQ={epoch:["title","slug","type"],entity:["title","slug","type","subtype"],concept:["title","slug","type"],source:["title","slug","type","date_ingested"]};
for(const f of files){const t=fs.readFileSync(path.join(W,f),"utf8");
 const m=t.match(/^---\n([\s\S]*?)\n---\n/);const fm={};if(m)m[1].split("\n").forEach(l=>{const i=l.indexOf(":");fm[l.slice(0,i)]=l.slice(i+1).trim()});
 const body=(m?t.slice(m[0].length):t).replace(/`[^`\n]*`/g,"");
 if(/^(epochen|personen|begriffe|quellen)\//.test(f)){const req=REQ[JSON.parse(fm.type||'""')]||["type"];req.forEach(k=>{if(!(k in fm))fmMissing.push(f+":"+k)});
  if(JSON.parse(fm.slug)!==path.basename(f,".md"))fmMissing.push(f+": slug≠Dateiname");
  if(body.split("\n").filter(l=>l.trim()).length<3)stubs.push(f);
  for(const k of Object.keys(fm).filter(k=>k.startsWith("related_")||k==="epoche")){const v=JSON.parse(fm[k]);[].concat(v).forEach(s=>{if(!set.has(s+".md"))fmBroken.push(f+" → "+s);else{(incoming[s+".md"]=incoming[s+".md"]||new Set()).add(f)}})}}
 for(const [,url] of body.matchAll(/\]\(([^)\s]+)\)/g)){if(/^[a-z]+:/.test(url))continue;links++;const tgt=path.normalize(path.join(path.dirname(f),url.split("#")[0]));
  if(tgt.startsWith("..")){if(!fs.existsSync(path.join(W,tgt)))broken.push(f+" → "+url);continue}
  if(!set.has(tgt))broken.push(f+" → "+url);else if(tgt!==f)(incoming[tgt]=incoming[tgt]||new Set()).add(f)}
 for(const [,w] of body.matchAll(/\[\[([^\]|]+)/g)){if(!set.has(w+".md"))broken.push(f+" → [["+w+"]]")}
}
const content=files.filter(f=>/^(epochen|personen|begriffe|quellen)\//.test(f));
const idx=fs.readFileSync(path.join(W,"index.md"),"utf8");
const notInIndex=content.filter(f=>!idx.includes("("+"./"+f+")"));
const orphans=content.filter(f=>![...(incoming[f]||[])].some(s=>s!=="index.md"));
const allOrph=files.filter(f=>!incoming[f]&&f!=="index.md");
const cnt={};content.forEach(f=>{const k=f.split("/")[0];cnt[k]=(cnt[k]||0)+1});
console.log(JSON.stringify({files:files.length,cnt,links,broken,fmBroken,fmMissing,stubs,notInIndex,orphans,unlinkedNavFiles:allOrph},null,1));
