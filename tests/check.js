/* Run with: node tests/check.js   (no packages needed)
   Checks the note rules, the try-out summary and the patient copy. The browser screens are not covered here. */
var fs=require("fs"), vm=require("vm"), path=require("path");
var page=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
var S={}; vm.createContext(S); vm.runInContext(/<script id="core">([\s\S]*?)<\/script>/.exec(page)[1],S);
var bad=0, n=0;
function eq(got,want,what){ n++; if(JSON.stringify(got)!==JSON.stringify(want)){ bad++; console.log("FAIL "+what+": got "+JSON.stringify(got)+", want "+JSON.stringify(want)); } }
/* note, then what the rules should read (internal codes; null means they should stay silent) */
[
 ["M 45, cough 2 months, no fever",{age:"18-64",event:9}],
 ["66 yr M, 1/12 supply of amlodipine",{age:"65+",event:25,sub:"Hypertension"}],
 ["8 month old boy, fever",{age:"<1",event:18}],
 ["28F cough",{sex:2,age:"18-64"}],
 ["M4 fever",{sex:1,age:"1-4"}],
 ["no rash, no fever, F 4",{event:null}],
 ["denies chest pain, headache F 40",{event:25,sub:"Headache"}],
 ["fracture not displaced M 20",{relation:null}],
 ["Displaced closed wrist fracture, haematoma block",{event:7,relation:null}],
 ["family displaced, loose stools",{event:10,relation:41}],
 ["chest clear, cough. F 30",{event:9,relation:null}],
 ["76M crushing central chest pain",{event:20}],
 ["tetanus booster given, sore throat",{event:9}],
 ["M 30 mother died in the quake, not sleeping",{event:22,outcome:null,relation:40}],
 ["sore throat, home. Not storm related",{outcome:32,relation:42}],
 ["her home collapsed, cut hand, sutured",{event:8,outcome:null}],
 ["cough, home, no f/u",{outcome:32}],
 ["bloody loose stools, r/v tomorrow",{event:11,outcome:33}],
 ["section under spinal",{event:null}],
 ["GCS 9 after wall fell",{event:4}],
 ["Woman fell 3m from roof, bruised hip",{sex:2,age:null,event:8}],
 ["fever 102F, cough, male",{sex:1,age:null}],
 ["Walked 200m then chest pain",{sex:null,event:20}],
 ["6m old boy, cough",{age:"<1"}],
 ["HTN 10 years. M 60, refill metformin",{age:"18-64"}],
 ["34M, diabetic 10 yrs",{sex:1,age:"18-64"}],
 ["26 male 3/7 cough",{age:"18-64"}],
 ["Man, 5 days of diarrhoea",{age:null}],
 ["Baby 6 weeks old, cough",{age:"<1"}],
 ["Baby girl 10 days, jaundice",{age:"<1"}],
 ["No allergies F 30 sore throat",{sex:2,age:"18-64",event:9}],
 ["34M cough 3/7, f/u 1/52",{sex:1,outcome:33}],
 ["cough without delay transferred to hospital",{outcome:35}],
 ["no evidence of skull fracture, bruise to scalp",{event:8}],
 ["F 30 no fever or cough, headache",{event:25}],
 ["no need to refer, home",{outcome:32}],
 ["M 50 cough, not for admission, home",{outcome:32}],
 ["cut on rip in metal sheeting",{outcome:null}],
 ["hurt back 2 days ago lifting",{outcome:null}],
 ["in helicopter crash, bruising, home",{outcome:32}],
 ["Child died shortly after arrival",{outcome:38}],
 ["trying to cut down smoking, cough",{event:9}],
 ["previous hip fracture, cough",{event:9}],
 ["cough with chest pain, pneumonia",{event:9}],
 ["run out of breath on stairs",{relation:null}],
 ["26M bloody diarrhoea since the flood, stool sent",{event:11,relation:41}],
 ["M 40 cough since quake",{event:9,relation:41}],
 ["M 40 leg cut in the quake, sutured",{event:8,relation:40}],
 ["panic attacks since quake F 30",{event:22,relation:40}],
 ["M 50 cough, no known link to the quake",{relation:42}],
 ["Farmer 63M. Trismus. Dirty shin wound",{sex:1,age:"18-64",event:15}],
 ["9 y/o lad, nightmares",{sex:1,age:"5-17"}],
 ["50 y.o. bloke, LBP 10yrs",{sex:1,age:"18-64",event:25}],
 ["Woman, 37, anaphylaxis, BP 74/40",{sex:2,event:20}],
 ["F 27, 30/40, headache",{sex:3}],
 ["G2P1 34/40, headache",{sex:3}],
 ["3/12 boy, bronchiolitis",{sex:1,age:"<1"}],
 ["cellulitis, no systemic upset",{event:21}],
 ["hay fever",{event:null}],
 ["M 6 febrile",{event:18}],
 ["4 days fever",{event:18}],
 ["M 40 cough, stays in the camp",{outcome:null}],
 ["bronchiolitis, transferred to ward",{outcome:34}],
 ["seizure 10 min, midaz, 34F",{event:20}],
 ["F 30 no fever",{event:null}],
 ["M 40 lac arm, ?tetanus, sutured",{event:8}],
 ["M 40 GCS 7, trismus, head injury",{event:4}],
 ["M 50 brought by ambulance from home, chest pain",{event:20,outcome:null}],
 ["F 60 ICU stay 2020, cough, home",{outcome:32}],
 ["F 45 works on ward, cut finger, glued, home",{outcome:32}],
 ["M 60 stays in bed, back pain",{outcome:null}],
 ["tib/fib #, staying in.",{outcome:34}],
 ["M 70 old BKA, cough",{event:9}],
 ["M 30 ?NOF ruled out, bruised hip",{event:8}],
 ["M 30 splenectomy 2010, fever",{event:18}],
 ["F 30 emergency section 2 years ago, cough",{event:9}],
 ["F 60 parkinsons tremor, fall, bruised hip",{relation:null}],
 ["M 30 drug eruption, itchy",{relation:null}],
 ["M 20 near drowning in the flood, cough",{relation:null}],
 ["M 20 collapsed at work, chest pain",{relation:null}],
 ["gent 80mg iv, F 30, UTI",{sex:2,age:"18-64"}],
 ["chest pain, prev stent to LAD",{sex:null}],
 ["74 y/o gent, cough",{sex:1,age:"65+"}],
 ["HR 88 F cough",{age:null}],
 ["Physio r/v: 38F, stump healing",{sex:2,age:"18-64"}],
 ["open tib/fib #, admitted",{event:6,outcome:34}],
 ["M 20 tx burns dressing, home",{outcome:32}],
 ["M 20 burns 30%, tx burns unit",{outcome:35}],
 ["M 30 burns, tx burns, home",{outcome:32}],
 ["F 50 shoulder pain after house collapsed on her",{relation:null}],
 ["F 55 knee pain since falling in the flood",{relation:null}],
 ["M 33 hit head in quake, headache since",{relation:null}],
 ["M 50 reviewed on ward, home",{outcome:32}],
 ["M 50 sutured in theatre, home",{outcome:32}],
 ["F 40 cough, husband in ICU, home",{outcome:32}],
 ["M 50 GCS 6, to ICU",{outcome:34}],
 ["3yo child, mum 28F, cough",{sex:null,age:"1-4"}],
 ["5 yo with rash, father 34M also itchy",{sex:null,age:"5-17"}],
 ["Chest tube 28F L side, 40yo man, stab wound",{sex:1,age:"18-64"}],
 ["Bed 14 M chest pain",{age:null}],
 ["Fever 39 F",{age:null}],
 ["M 45 old splenectomy, fever",{event:18}],
 ["F 45 bipolar on lithium, rash",{event:21}],
 ["M 40 punched, trismus, bruised face",{event:8}],
 ["F 30 cough, review 2pm yesterday",{outcome:null}],
 ["M 30 cough, review 3 days ago, home",{outcome:32}],
 ["M 30 cough, review 3/7",{outcome:33}],
 ["F 40 anxious, husband on the ward.",{outcome:null}],
 ["F 40 cough, son in ICU",{outcome:null}],
 ["M 60 previous ICU, cough",{outcome:null}],
 ["M 60 pneumonia, needs ICU",{outcome:34}],
 ["Room 12 F cough",{age:null}],
 ["M 30 splenectomy as child, fever",{event:18}],
 ["M 30 fasciotomy scar, cough",{event:9}]
].forEach(function(c){ var r=S.classify(c[0]); Object.keys(c[1]).forEach(function(k){ eq(r[k]===undefined?null:r[k],c[1][k],k+" in \""+c[0]+"\""); }); });
/* the study's own cases must keep the suggestions they had */
eq(S.VIGNETTES.map(function(v){ return S.classify(v.text).event; }),[4,4,5,5,6,6,7,7,8,8,8,null],"study cases");
/* try-out notes: ten, none shared with the study, short enough for a phone */
eq(S.TRYOUT.length,10,"ten notes");
S.TRYOUT.forEach(function(t){ eq(t.text.length<=140,true,t.id+" length"); eq(S.VIGNETTES.some(function(v){return v.text===t.text;}),false,t.id+" is not a study case"); });
/* summary */
var a=[{n:1,ms:20000,asked:null,neither:false,sugg:{sex:1,age:"5-17",event:8,outcome:33,relation:40},final:{sex:1,age:"5-17",event:7,outcome:null,relation:40,procs:[27],prot:[]}},
       {n:2,ms:41000,asked:"How was it treated?",neither:true,sugg:{sex:null,age:null,event:null,outcome:null,relation:null},final:{sex:2,age:null,event:8,outcome:null,relation:null,procs:[],prot:[]}}];
eq(S.tryCount(a),{kept:3,changed:1,removed:1,picked:2,blank:3},"counts");
var t=S.tryText({answers:a,fb:{paper:"slower"}});
eq(["2 of 10 notes done in 1 min 1 s","changed: event 8 Minor injury -> 7 Moderate injury; outcome 37 Follow-up -> blank","Answer: neither fits.","Compared with paper: slower","also 32 Minor proc."].map(function(x){return t.indexOf(x)>=0;}),[true,true,true,true,true],"result text");
/* patient copy */
var row=function(o){ var r={sex:2,age:"18-64",event:8,outcome:33,relation:40,procs:[27],prot:[],sub:null,t:new Date(2026,11,24,9,5).getTime()}; Object.keys(o||{}).forEach(function(k){r[k]=o[k];}); return r; };
var part=function(r){ var o={}; S.copyParts(r).forEach(function(p){o[p.k]=p.text;}); return o; }, blanks={sex:null,age:null,event:null,outcome:null,relation:null,procs:[]};
eq(part(row()),{event:"A minor injury.",done:"A minor procedure.",meds:"",next:"You can leave, but you need to be seen again.",where:"",back:"",note:""},"copy, minor injury");
eq(part(row(blanks)),{event:"",done:"",meds:"",next:"",where:"",back:"",note:""},"copy with nothing confirmed stays blank");
eq(S.copyBoxes(row(blanks)),"","no boxes, no box line");
eq(S.copyBoxes(row()),"WHO form Ver 2019, box 8, 32, 37, 44","copy box numbers");
/* every box has its own wording, except the two left blank on purpose (Other with no kind) and the two deaths */
S.EVENTS.forEach(function(o){ if(o.id!==25) eq(part(row({event:o.id})).event.length>5,true,"wording for event "+o.id); });
S.PROCS.forEach(function(o){ eq(part(row({procs:[o.id]})).done.length>5,true,"wording for procedure "+o.id); });
S.OUTCOMES.forEach(function(o){ var dead=o.id===37||o.id===38; eq(S.copyAllowed(row({outcome:o.id})),!dead,"copy offered for outcome "+o.id); if(!dead) eq(part(row({outcome:o.id})).next.length>5,true,"wording for outcome "+o.id); });
S.OTHER_KINDS.forEach(function(k){ eq(part(row({event:25,sub:k[0]})).event.length>5,k[0]!=="Something else","wording for "+k[0]); });
eq(part(row({event:25})).event,"","Other with no kind is left for a pen");
S.EXTRA_LABELS[1]="SGBV"; eq([part(row({event:102})).event,S.copyBoxes(row({event:102}))],["","WHO form Ver 2019, box 32, 37, 44"],"an item the response named is left for a pen"); S.EXTRA_LABELS[1]="";
/* protection never reaches the paper, by word or by number */
S.PROT.forEach(function(o){ var r=row({prot:[o.id]}); eq([S.copyParts(r),S.copyBoxes(r)],[S.copyParts(row()),S.copyBoxes(row())],"protection "+o.id+" changes nothing on the slip"); eq(S.copyWarn(r,""),true,"protection "+o.id+" warns first"); });
eq(S.copyWarn(row(),"F 30 assaulted by husband, bruising, home"),true,"a note that reads as violence warns even if no box was ticked");
eq(S.copyWarn(row(),"M 40 cut hand on glass, home"),false,"an ordinary note does not warn");
eq(S.copyDate(row().t),"24 Dec 2026, 09:05","date on the slip");
console.log((n-bad)+" of "+n+" checks pass"); process.exit(bad?1:0);
