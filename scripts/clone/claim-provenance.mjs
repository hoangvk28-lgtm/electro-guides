// Coordinator gate, zero AI tokens. The provenance gates only compare NUMBERS,
// so a standard, a protocol, a certification or a format with no digit in it is
// invisible to both. One wave attributed "BIFMA certified" to a product whose
// record says no such thing; the equivalents here are "true HEPA", "Matter",
// "Dolby Vision", "ANSI Grade 2" and "Energy Star".
//
// Usage: node scripts/clone/claim-provenance.mjs <listfile>
//
// Two lessons are built in, and both were paid for by this gate's own false
// alarms during wave 7, on the coordinator's side rather than a writer's:
//
//  * A NEGATION IS NOT A CLAIM. "No Dolby Vision claim" and "HDR10+ named, no
//    Dolby Vision" are the copy doing exactly the right thing. A first version
//    flagged 11 products and every one was either a negation or the case below.
//  * A RECORD MAY USE ANOTHER WORD ENTIRELY. Wave 8: a Nostalgia record says
//    "rotating glass carousel" where the copy says "rotating carousel", and a
//    Panasonic record says "Genius Technology" and "advanced sensor tech" where
//    the copy says "Genius sensor". Both were correct and the gate was not.
//    This is the fifth time this gate or its hand-run predecessor has produced
//    a first number that was entirely false positives.
//  * A RECORD MAY ABBREVIATE. One Roku record reads "Stream in 4K, D. Vision,
//    and HDR10+", so the writer expanding it to Dolby Vision was correct and
//    the gate was wrong. The same shape cost an Echo Hub claim a false flag,
//    where the record hyphenates "power-over-ethernet". Every claim here
//    therefore carries a LIST of patterns, not one.
//
// When this gate flags something, open the record and read it. Order the
// re-read, never the deletion.
import fs from "fs";
const [listfile, ...rest] = process.argv.slice(2);
const root="";
const list=fs.readFileSync(listfile,"utf8").trim().split("\n");
const CLAIMS=[
 ["Dolby Vision",[/dolby ?vision/i,/\bd\.? ?vision/i]],
 ["Dolby Atmos",[/dolby ?atmos/i,/\batmos\b/i]],
 ["HDR10+",[/hdr10\s*\+/i]],
 ["HLG",[/\bhlg\b/i]],
 ["AirPlay",[/air ?play/i]],
 ["Gigabit Ethernet",[/gigabit/i,/1000 ?m/i,/\bgbe\b/i,/1 ?gbps/i]],
 ["ANSI grade",[/ansi[ /]*(bhma)?[ ]*grade|bhma[ ]*(ansi)?[ ]*grade/i,/grade [123]\b/i]],
 ["BHMA",[/bhma/i]],
 ["Matter",[/\bmatter\b/i]],
 ["Thread",[/\bthread\b/i]],
 ["Z-Wave",[/z-? ?wave/i]],
 ["Apple Home Key",[/home ?key/i]],
 ["IP rating",[/\bip[46][0-9]\b/i,/ipx?[0-9]\b/i]],
 ["UL / ETL",[/\bul listed\b|\bul certified\b|\betl\b/i]],
 ["Energy Star",[/energy ?star/i]],
 // Kitchen and appliance claims, added wave 8. The gate checked ZERO claims
 // across 16 microwave guides before these existed, which is the same failure
 // as a provenance gate that does not know a unit: a gate with nothing to say
 // is not a pass.
 ["inverter",[/inverter/i]],
 ["sensor cooking",[/sensor cook/i,/smart sensor/i,/genius/i,/humidity sensor/i,/sensor tech/i]],
 ["convection",[/convection/i]],
 ["air fry",[/air ?fry/i]],
 ["child lock",[/child ?lock/i,/child safety lock/i]],
 ["flatbed",[/flatbed/i]],
 ["turntable",[/turntable/i,/carousel/i,/rotating (glass )?(plate|tray|dish)/i]],
 ["mute / sound off",[/mute/i,/sound on\/off/i,/sound off/i]],
 // Mini PC and smoke alarm claims, same wave.
 ["Quick Sync",[/quick ?sync/i]],
 ["Thunderbolt",[/thunderbolt/i]],
 ["dual channel",[/dual.channel/i]],
 ["fanless",[/fanless/i,/passive(ly)? cool/i]],
 ["Windows Pro",[/windows 11 pro/i,/win ?11 ?pro/i]],
 // Wave 8: the records say "2.5G", "2.5G dual RJ45" and "1000M LAN" where copy
 // says 2.5GbE and Gigabit Ethernet. Writer E called five flags false and was
 // right on all five; the patterns were the fault.
 ["2.5GbE",[/2\.5 ?g\b/i,/2\.5 ?gbe/i,/2\.5g lan/i,/2500 ?m/i]],
 ["photoelectric",[/photo ?electric/i]],
 ["ionisation",[/ioni[sz]ation/i]],
 ["UL 217",[/ul ?217/i]],
 ["UL 2034",[/ul ?2034/i]],
 ["10-year sealed battery",[/10.?year/i,/ten.?year/i]],
 ["interconnect",[/interconnect/i]],
];
const NEG=/\b(no|not|never|without|none|absent|silent|unstated|unpublished|lacks?|missing)\b[^.]{0,40}$|^[^.]{0,60}\b(no|not|never|without)\b/i;
let checked=0,bad=0;
for(const s of list){
 const sp=JSON.parse(fs.readFileSync(root+"scripts/clone/specs/"+s+".json","utf8"));
 let pool=new Map();
 try{const j=JSON.parse(fs.readFileSync(root+"scripts/clone/work/"+s+".compact.json","utf8"));
   pool=new Map((j.items||j.products||[]).map(i=>[i.asin,JSON.stringify(i)]));}catch{}
 for(const p of sp.products||[]){
  const fields=[p.name,...(p.specs||[]),...((p.specList||[]).map(x=>`${x.label}: ${x.value}`))];
  const rec=pool.get(p.asin)||"";
  for(const [label,res] of CLAIMS){
   const asserted=fields.filter(f=>res.some(r=>r.test(f)) && !NEG.test(f));
   if(!asserted.length) continue;
   checked++;
   if(!res.some(r=>r.test(rec))){bad++;console.log(`  UNBACKED ${label} | ${s} | ${p.name.slice(0,52)}\n     field: ${asserted[0].slice(0,110)}`);}
  }}}
console.log(`${checked} asserted non-numeric claims checked, ${bad} not found in that product's record`);
