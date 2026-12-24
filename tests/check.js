/* Run with: node tests/check.js   (no packages needed)
   Checks the note rules and the try-out summary. The browser screens are not covered here. */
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
 ["open tib/fib #, admitted",{event:6,outcome:34}]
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
console.log((n-bad)+" of "+n+" checks pass"); process.exit(bad?1:0);
