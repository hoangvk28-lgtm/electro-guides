import { readFileSync, readdirSync } from "fs";
// Usage: node scripts/clone/frame-locate.mjs <list file> [threshold]
//
// template-frame.mjs names a frame but never the sentences carrying it, and it
// collapses overlapping windows, so its headline count understates the work by
// about two and a half times. Writer AD wrote this during wave 4's toaster
// repair and writer AF used it to clear 26 NVMe frames in about 75 targeted
// edits. Kept in the repo rather than the scratchpad because both repairs said
// the same thing: hunting sentences by the headline phrase is what makes a
// frame repair slow.
//
// Run it at threshold 4 only. At lower thresholds it flags most of a guide and
// most of that is noise. The greedy hitting set at the end names the guides to
// clear first: on both clusters the first few did most of the work.
const listPath = process.argv[2];
if (!listPath) { console.error("Usage: node scripts/clone/frame-locate.mjs <list file> [threshold]"); process.exit(1); }
const list=new Set(readFileSync(listPath,"utf8").split(/\s+/).filter(Boolean));
const SKIP=new Set(["asin","amazonUrl","imageUrl","heroImage","href","slug","id","ctaLabel","shortCtaLabel","price","priceTier","label","value","metaTitle","metaDescription","guideTitle","title","name","badge","criterion","subheading","q","categorySlug","mainKeyword","headers"]);
function* strings(node,key,path){
  if(typeof node==="string"){ if(!SKIP.has(key)) yield [node,path]; }
  else if(Array.isArray(node)) for(let i=0;i<node.length;i++) yield* strings(node[i],key,path+"["+i+"]");
  else if(node&&typeof node==="object") for(const [k,v] of Object.entries(node)) yield* strings(v,k,path+"."+k);
}
const frameOf=s=>s.replace(/[^A-Za-z0-9 ]/g," ").split(/\s+/).filter(Boolean).map(w=>/^[0-9.]+$/.test(w)?"#":(/^[A-Z]/.test(w)&&w.length>2?"@":w.toLowerCase())).filter(w=>w!=="@");
const T=4;
const frames=new Map(); const occ=new Map(); // slug -> [{sentence,path,keys}]
for(const slug of list){
  const spec=JSON.parse(readFileSync(`scripts/clone/specs/${slug}.json`,"utf8"));
  const seen=new Set(); const o=[];
  for(const [text,path] of strings(spec,undefined,"")){
    for(const raw of text.split(/(?<=[.!?])\s+/)){
      const toks=frameOf(raw); if(toks.length<7) continue;
      const keys=[];
      for(let i=0;i+6<=toks.length;i++){const k=toks.slice(i,i+6).join(" "); if(k.includes("#"))continue; keys.push(k); if(!frames.has(k)) frames.set(k,new Set()); frames.get(k).add(slug);}
      o.push({raw,path,keys});
    }
  }
  occ.set(slug,o);
}
const bad=new Set([...frames].filter(([k,s])=>s.size>=T).map(([k])=>k));
const mode=process.argv[3]; const FORB=new Set(readFileSync("scripts/clone/list-b4-last10.txt","utf8").split(/\s+/).filter(Boolean));
if(mode==="guide"){
  const slug=process.argv[4];
  for(const o of occ.get(slug)){ const h=o.keys.filter(k=>bad.has(k)); if(h.length) console.log(`[${o.path}] (${h.length}w: ${[...new Set(h.map(k=>frames.get(k).size))].join(",")}) ${o.raw}\n`); }
} else {
  const per={}; for(const [slug,o] of occ){ per[slug]=o.filter(x=>x.keys.some(k=>bad.has(k))).length; }
  console.log("windows>=T:",bad.size); console.log(per);
}
if(mode==="greedy"){
  const W=new Map([...frames].filter(([k,s])=>s.size>=T).map(([k,s])=>[k,new Set(s)]));
  const chosen=[];
  while(true){
    const viol=[...W].filter(([k,s])=>s.size>3);
    if(!viol.length)break;
    const score={}; for(const [k,s] of viol){ for(const g of s) if(!FORB.has(g)) score[g]=(score[g]||0)+1; }
    const g=Object.entries(score).sort((a,b)=>b[1]-a[1])[0][0];
    chosen.push([g,score[g]]); for(const [k,s] of W) s.delete(g);
  }
  console.log(chosen);
}
