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
// ── Argument parsing, rewritten 2026-12-08 (wave 8). ─────────────────────────
// THE BUG THIS FIXES, because it made the tool useless in both of its modes and
// two writers reported it as "it only prints per-guide counts":
// argv[3] was read BOTH as the threshold and as the mode. So
//   frame-locate <list> 4          -> T=4, mode="4", falls through to the
//                                     per-guide count branch and never names a
//                                     sentence, which is the tool's whole point
//   frame-locate <list> guide <s>  -> mode="guide" but T=Number("guide")=NaN,
//                                     so `s.size >= T` is false for every
//                                     window and it prints nothing at all
// CLAUDE.md has credited this script with naming the carrying sentences plus a
// greedy hitting set since wave 4. That capability has been unreachable.
//
// Usage now, with the threshold always a flag-free number and the mode a word:
//   node scripts/clone/frame-locate.mjs <list> [threshold]            counts +
//                                                                     sentences
//   node scripts/clone/frame-locate.mjs <list> [threshold] guide <slug>
//   node scripts/clone/frame-locate.mjs <list> [threshold] greedy
const listPath = process.argv[2];
if (!listPath) { console.error("Usage: node scripts/clone/frame-locate.mjs <list file> [threshold] [guide <slug> | greedy]"); process.exit(1); }
const rest = process.argv.slice(3);
const T = Number(rest.find((a) => /^[0-9]+$/.test(a)) ?? 4);
const mode = rest.find((a) => a === "guide" || a === "greedy") || "all";
const onlySlug = mode === "guide" ? rest[rest.indexOf("guide") + 1] : null;
const list=new Set(readFileSync(listPath,"utf8").split(/\s+/).filter(Boolean));
const SKIP=new Set(["asin","amazonUrl","imageUrl","heroImage","href","slug","id","ctaLabel","shortCtaLabel","price","priceTier","label","value","metaTitle","metaDescription","guideTitle","title","name","badge","criterion","subheading","q","categorySlug","mainKeyword","headers"]);
function* strings(node,key,path){
  if(typeof node==="string"){ if(!SKIP.has(key)) yield [node,path]; }
  else if(Array.isArray(node)) for(let i=0;i<node.length;i++) yield* strings(node[i],key,path+"["+i+"]");
  else if(node&&typeof node==="object") for(const [k,v] of Object.entries(node)) yield* strings(v,k,path+"."+k);
}
const frameOf=s=>s.replace(/[^A-Za-z0-9 ]/g," ").split(/\s+/).filter(Boolean).map(w=>/^[0-9.]+$/.test(w)?"#":(/^[A-Z]/.test(w)&&w.length>2?"@":w.toLowerCase())).filter(w=>w!=="@");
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

if(mode==="guide"){
  const o=occ.get(onlySlug);
  if(!o){ console.error(`${onlySlug} is not in ${listPath}`); process.exit(1); }
  for(const x of o){ const h=x.keys.filter(k=>bad.has(k)); if(h.length) console.log(`[${x.path}] (${h.length}w, shared by ${[...new Set(h.map(k=>frames.get(k).size))].join(",")} guides) ${x.raw}\n`); }
} else if(mode==="all"){
  const per={}; for(const [slug,o] of occ){ const n=o.filter(x=>x.keys.some(k=>bad.has(k))).length; if(n) per[slug]=n; }
  console.log(`windows shared by >= ${T} guides: ${bad.size}`);
  console.log(`\nsentences carrying one, per guide (guides at 0 omitted):`);
  console.log(per);
  // The point of the tool: name the sentences, worst window first.
  const byWindow=[...frames].filter(([k,s])=>s.size>=T).sort((a,b)=>b[1].size-a[1].size);
  console.log(`\nTHE CARRYING SENTENCES, worst window first:`);
  for(const [k,slugs] of byWindow.slice(0,12)){
    console.log(`\nx${slugs.size}  "${k}"`);
    for(const slug of slugs){
      const hit=(occ.get(slug)||[]).find(x=>x.keys.includes(k));
      if(hit) console.log(`   ${slug}\n     [${hit.path}] ${hit.raw.trim().slice(0,150)}`);
    }
  }
  if(byWindow.length>12) console.log(`\n... ${byWindow.length-12} more windows. Narrow the list or raise the threshold.`);
}
if(mode==="greedy"){
  const W=new Map([...frames].filter(([k,s])=>s.size>=T).map(([k,s])=>[k,new Set(s)]));
  const chosen=[];
  while(true){
    const viol=[...W].filter(([k,s])=>s.size>3);
    if(!viol.length)break;
    const score={}; for(const [k,s] of viol){ for(const g of s) score[g]=(score[g]||0)+1; }
    const g=Object.entries(score).sort((a,b)=>b[1]-a[1])[0][0];
    chosen.push([g,score[g]]); for(const [k,s] of W) s.delete(g);
  }
  console.log(chosen);
}
