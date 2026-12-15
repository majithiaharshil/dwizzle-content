// Checks dwizsheets.json with the same rules the Dwizzle app uses. Run: node check.js
var SKILLS=['pattern','odd','compare','shadow','count','size','memory'];
function str(x,max){return typeof x==='string'&&x.length>0&&x.length<=max;}
function cleanQ(q){
  if(!q||typeof q!=='object')throw 0;
  if(q.puzzle==='pick'){
    if(!str(q.ask,70)||!Array.isArray(q.options)||q.options.length<2||q.options.length>4)throw 0;
    q.options.forEach(function(o,i){if(!str(o,12)||q.options.indexOf(o)!==i)throw 0;});
    if(q.options.indexOf(q.answer)<0)throw 0;
    var show=Array.isArray(q.show)?q.show:[];
    if(show.length>10)throw 0;
    show.forEach(function(x){if(!str(x,12))throw 0;});
    return{puzzle:'pick',ask:q.ask,options:q.options.slice(),answer:q.answer,show:show.slice(),skill:SKILLS.indexOf(q.skill)>=0?q.skill:null};
  }
  if(SKILLS.indexOf(q.puzzle)<0)throw 0;
  return{puzzle:q.puzzle,level:(q.level===1||q.level===2||q.level===3)?q.level:0};
}
function cleanContent(c){
  try{
    if(!c||!Array.isArray(c.lands)||!c.lands.length||c.lands.length>40)return null;
    var lands=c.lands.map(function(l){
      if(!l||!str(l.name,20)||!Array.isArray(l.stickers)||!l.stickers.length||l.stickers.length>12)throw 0;
      l.stickers.forEach(function(x){if(!str(x,8))throw 0;});
      return{name:l.name,st:l.stickers.slice(),sheets:l.stickers.map(function(_,i){
        var sh=Array.isArray(l.sheets)?l.sheets[i]:null;
        if(!sh)return null;
        if(!Array.isArray(sh.questions)||!sh.questions.length||sh.questions.length>10)throw 0;
        return{questions:sh.questions.map(cleanQ)};
      })};
    });
    return{version:typeof c.version==='number'?c.version:0,updated:str(c.updated,20)?c.updated:'',lands:lands};
  }catch(e){return null;}
}
var fs=require('fs'),raw;
try{raw=JSON.parse(fs.readFileSync(__dirname+'/dwizsheets.json','utf8'));}
catch(e){console.error('NOT VALID JSON: '+e.message);process.exit(1);}
var c=cleanContent(raw);
if(!c){console.error('The file is valid JSON but breaks a Dwizzle rule. See README.md.');process.exit(1);}
var n=0,custom=0;c.lands.forEach(function(l){n+=l.st.length;l.sheets.forEach(function(x){if(x)custom++;});});
console.log('OK: '+c.lands.length+' lands, '+n+' DwizSheets ('+custom+' hand-written), version '+c.version+'.');
