"use strict";
var $=function(i){return document.getElementById(i)};
var URL_BACK="https://dearkids.github.io/language.html",URL_HOME="https://dearkids.github.io/";
var LEVELS={easy:"🙂 Easy",medium:"😎 Medium",hard:"🦁 Hard"};
var KINDS={3:["3 letters","cat"],4:["4 letters","boat"],5:["5 letters","train"],all:["All","🎲"]};
var GROUPS={3:["all","a","e","i","o","u"],4:["all","ai","ea","ee","oa","oo","ou"],5:["all","ai","ea","ee","oa","oo","ou","one"]};
var GNAME={all:"All",ou:"oi ou",one:"a e i"};
var GAMES={
 vowel:{t:"🎯 Middle Vowel",easy:"2 vowels to pick from, with a picture",medium:"3 vowels to pick from, with a picture",hard:"5 vowels, listen only"},
 listen:{t:"👂 Listen",easy:"2 words, very different",medium:"3 words that look alike",hard:"4 words that are almost the same"},
 read:{t:"👀 Read it",easy:"2 pictures, with sound",medium:"3 pictures, with sound",hard:"4 pictures, read it yourself"},
 change:{t:"🔁 Change it",easy:"Change the start of the word",medium:"Change the start or the end",hard:"Change any part, even the vowel"},
 spell:{t:"🧩 Spell it",easy:"Half the letters are done",medium:"One letter is done",hard:"Spell the whole word"},
 mix:{t:"🎲 Mix Quiz",easy:"All five games, easy",medium:"All five games, medium",hard:"All five games, hard"}
};
var TYPES=["vowel","listen","read","change","spell"];
/* letters children often confuse */
var NEAR={a:"oeu",b:"dph",c:"oke",d:"bqt",e:"iao",f:"tvl",g:"qjk",h:"nbk",i:"elj",j:"gyi",k:"hxc",l:"itr",m:"nw",n:"mhu",o:"auc",p:"qbd",q:"pgk",r:"nls",s:"zcx",t:"flk",u:"nov",v:"uwf",w:"vm",x:"ksz",y:"gvj",z:"sx"};

function store(k,v){k="dk-middle-vowel-"+k;try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){}return null}
function rnd(n){return Math.floor(Math.random()*n)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x}return a}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e}
function btn(cls,html,fn,label){var b=el("button",cls,html);b.type="button";b.onclick=fn;if(label)b.setAttribute("aria-label",label);return b}
var S=Object.assign({level:"easy",kind:"3",grp:"all",count:10,lk:"3",lg:"a"},store("set")||{});
if(!LEVELS[S.level])S.level="easy";if(!KINDS[S.kind])S.kind="3";if([10,20,30].indexOf(S.count)<0)S.count=10;
if(!GROUPS[S.lk])S.lk="3";if(GROUPS[S.lk].indexOf(S.lg)<0)S.lg="all";
if(S.kind==="all"||GROUPS[S.kind].indexOf(S.grp)<0)S.grp="all";
function save(){store("set",S)}

/* ===== sound (the on/off switch is shared with the other English apps) ===== */
var sound=true;try{sound=localStorage.getItem("mykids-sound")!=="false"}catch(e){}
function drawSound(){$("snd").firstChild.textContent=sound?"🔊":"🔇"}
function setSound(v){sound=v;try{localStorage.setItem("mykids-sound",v)}catch(e){}if(!v)hush();drawSound()}
$("snd").onclick=function(){setSound(!sound)};
function hush(){try{speechSynthesis.cancel()}catch(e){}}
var voice=null;
function pickVoice(){try{var v=speechSynthesis.getVoices(),f=function(r){return v.filter(function(x){return r.test(x.lang)})[0]};voice=f(/en[-_]IN/i)||f(/en[-_]GB/i)||f(/^en/i)||null}catch(e){}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
function say(t,rate){if(!sound||!("speechSynthesis" in window))return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);if(voice)u.voice=voice;u.lang=voice?voice.lang:"en-IN";u.rate=rate||.8;speechSynthesis.speak(u)}catch(e){}}
/* a tap on a speaker button always turns the sound on */
function tapSay(t,rate){if(!sound)setSound(true);say(t,rate)}
var AC;
function beep(good){if(!sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;(good?[523,659,784]:[220,180]).forEach(function(f){var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.15);t+=.1})}catch(e){}}

/* ===== words ===== */
function pool(kind,grp){return WORDS.filter(function(x){return(kind==="all"||x.n==kind)&&(!grp||grp==="all"||x.g===grp)})}
function html(o,at){return o.u.map(function(p,i){return at===undefined?(i===1?'<span class="v">'+p+"</span>":p):(i===at?"<b>"+p+"</b>":p)}).join("")}
/* which part is different? -1 when more than one part is */
function diff(a,b){if(a.n!==b.n)return-1;var d=[0,1,2].filter(function(i){return a.u[i]!==b.u[i]});return d.length===1?d[0]:-1}
function same(a,b){return[0,1,2].filter(function(i){return a.u[i]===b.u[i]}).length}
function friends(o,at){return WORDS.filter(function(x){return diff(o,x)===at})}

/* ===== screens ===== */
var now="home",SCR=["home","setup","learn","quiz","done"],turn=0;
function show(id){turn++;hush();stopAll();SCR.forEach(function(s){$("s-"+s).classList.toggle("hidden",s!==id)});now=id;if(id==="home")drawHome();if(id==="setup")drawSetup()}
var depth=0;
function go(id){depth++;try{history.pushState({d:depth},"")}catch(e){}show(id)}
try{history.replaceState({d:0},"")}catch(e){}
addEventListener("popstate",function(e){
  var d=e.state&&e.state.d||0;if(d>depth){depth=d;history.go(-d);return} /* "forward" goes to the menu */
  depth=d;show(d===1&&(now==="quiz"||now==="done")?"setup":"home");
});
$("back").href=URL_BACK;$("home").href=URL_HOME;
$("back").onclick=function(e){if(now!=="home"){e.preventDefault();history.back()}};
$("home").onclick=function(e){if(now!=="home"){e.preventDefault();toHome()}};
function toHome(){if(depth>0){var d=depth;now="home";history.go(-d)}else show("home")}
[].forEach.call(document.querySelectorAll("[data-go]"),function(b){b.onclick=function(){var g=b.dataset.go;if(g==="learn"){go("learn");openLearn()}else{game=g;go("setup")}}});
function starsFor(p){return p>=.9?"⭐⭐⭐":p>=.6?"⭐⭐":"⭐"}
function drawHome(){[].forEach.call(document.querySelectorAll("[data-go] .stars"),function(s){var g=s.parentNode.dataset.go,b=0;["easy","medium","hard"].forEach(function(l){b=Math.max(b,store("best-"+g+"-"+l)||0)});s.textContent=b?starsFor(b):""})}

function seg(id,opts,cur,fn){var r=$(id);r.innerHTML="";opts.forEach(function(o){var b=btn("",o[1],function(){fn(o[0])});b.setAttribute("aria-pressed",o[0]===cur);r.appendChild(b)})}
function levelOpts(){return Object.keys(LEVELS).map(function(k){return[k,LEVELS[k]]})}
function kindOpts(ks){return ks.map(function(k){return[k,KINDS[k][0]+"<small>"+KINDS[k][1]+"</small>"]})}
function grpOpts(k){return GROUPS[k].map(function(g){return[g,GNAME[g]||g]})}
function cols(k){return k==="3"?6:4}

/* ===== set up a game ===== */
var game="vowel";
function hasGrp(){return S.kind!=="all"&&game!=="vowel"&&game!=="mix"}
function drawSetup(){
  $("suT").textContent=GAMES[game].t;
  seg("suKind",kindOpts(["3","4","5","all"]),S.kind,function(k){S.kind=k;S.grp="all";save();drawSetup()});
  $("suGB").classList.toggle("hidden",!hasGrp());
  if(hasGrp()){$("suGrp").style.setProperty("--c",cols(S.kind));seg("suGrp",grpOpts(S.kind),S.grp,function(g){S.grp=g;save();drawSetup()})}
  seg("suLv",levelOpts(),S.level,function(l){S.level=l;save();drawSetup()});
  seg("suCnt",[[10,"10"],[20,"20"],[30,"30"]],S.count,function(c){S.count=c;save();drawSetup()});
  $("suNote").textContent=GAMES[game][S.level];
  var b=store("best-"+game+"-"+S.level);$("suBest").textContent=b?"Best on "+LEVELS[S.level]+": "+Math.round(b*100)+"%":"";
}
$("start").onclick=function(){go("quiz");startGame()};

/* ===== learn ===== */
var LL=[],li=0,part=0,timer=0;
function openLearn(){
  seg("lKind",kindOpts(["3","4","5"]),S.lk,function(k){S.lk=k;S.lg=GROUPS[k][1];save();stopAll();openLearn()});
  $("lGrp").style.setProperty("--c",cols(S.lk));
  seg("lGrp",grpOpts(S.lk),S.lg,function(g){S.lg=g;save();stopAll();openLearn()});
  LL=pool(S.lk,S.lg).sort(function(a,b){var x=a.u[1]+a.u[2]+" "+a.u[0],y=b.u[1]+b.u[2]+" "+b.u[0];return x<y?-1:1});
  li=0;part=0;drawAll();drawLearn(LL[0]);
}
function drawLearn(o){
  cur=o;var i=LL.indexOf(o);if(i>=0)li=i;
  if(!friends(o,part).length){var p=[0,2,1].filter(function(x){return friends(o,x).length});part=p.length?p[0]:0}
  var c=$("lCard"),k=VOWEL_KEY[o.u[1]];c.innerHTML="";
  var r=el("div","picrow");
  r.appendChild(btn("say","🔊",function(){tapSay(o.w)},"Hear the word"));
  r.appendChild(el("div","pic pop",o.e||'<span class="v">'+o.u[1]+"</span>"));
  r.appendChild(btn("say lt","🐢",function(){tapSay(o.w,.4)},"Hear it slowly"));
  c.appendChild(r);
  var w=el("div","word");
  o.u.forEach(function(p,j){var b=btn("sl"+(j===1?" v":""),p,function(){part=j;drawLearn(o);if(j===1)tapSay(k[0]+". "+o.w)},"Change "+p);b.setAttribute("aria-pressed",part===j);w.appendChild(b)});
  c.appendChild(w);
  c.appendChild(el("div","trail",'<span class="v">'+o.u[1]+"</span> as in "+k[0]+" "+k[1]));
  var f=friends(o,part),box=$("lFr");box.innerHTML="";
  box.appendChild(el("h2","",f.length?"Change <span style=\"color:var(--pri)\">"+o.u[part]+"</span> to make:":"Tap ▶ for the next word"));
  var ch=el("div","chips");
  picsFirst(f).slice(0,10).forEach(function(x){ch.appendChild(btn("",html(x,part),function(){stopAll();drawLearn(x);tapSay(x.w)}))});
  box.appendChild(ch);
}
var cur=null;
/* words with a picture first */
function picsFirst(f){return f.slice().sort(function(a,b){return(b.e?1:0)-(a.e?1:0)})}
function step(d){li=(li+d+LL.length)%LL.length;part=0;drawLearn(LL[li]);say(LL[li].w)}
$("lPrev").onclick=function(){stopAll();step(-1)};$("lNext").onclick=function(){stopAll();step(1)};
function drawAll(){$("lAll").textContent=timer?"⏸ Stop":"▶ Play all"}
function stopAll(){if(timer){clearInterval(timer);timer=0;drawAll()}}
$("lAll").onclick=function(){if(timer){stopAll();hush();return}if(!sound)setSound(true);say(LL[li].w);timer=setInterval(function(){step(1)},2300);drawAll()};

/* ===== build the questions ===== */
/* n words from a list; uses every word once before repeating any */
function deal(list,n){var out=[];while(out.length<n){var b=shuffle(list);if(out.length&&b.length>1&&b[0]===out[out.length-1])b.push(b.shift());out=out.concat(b)}return out.slice(0,n)}
var PARTS={easy:[0],medium:[0,2],hard:[0,1,2]};
/* a chain where each word is the last word with one part changed */
function chain(list,n,level){
  var ok=function(a,b){return PARTS[level].indexOf(diff(a,b))>=0},out=[],used={},last=null,fresh=0;
  var starts=list.filter(function(a){return list.some(function(b){return ok(a,b)})});
  if(!starts.length)return null;
  while(out.length<n){
    if(!last){var s=starts.filter(function(x){return!used[x.w]&&list.some(function(b){return!used[b.w]&&ok(x,b)})});if(!s.length){used={};s=starts}last=shuffle(s)[0];used[last.w]=1;fresh=1}
    var nx=list.filter(function(b){return!used[b.w]&&ok(last,b)});
    if(!nx.length){last=null;continue}
    /* on Hard, change the vowel often */
    if(level==="hard"&&Math.random()<.5){var m=nx.filter(function(b){return diff(last,b)===1});if(m.length)nx=m}
    var b=shuffle(nx)[0];out.push({t:"change",o:b,from:last,first:!!fresh});used[b.w]=1;last=b;fresh=0;
  }
  return out;
}
function build(type,n){
  var g=type==="vowel"||type==="mix"||S.kind==="all"?"all":S.grp,L=pool(S.kind,g);
  if(type==="mix"){
    var q={};TYPES.forEach(function(t){q[t]=build(t,Math.ceil(n/5))});
    var out=[];for(var i=0;out.length<n;i++)shuffle(TYPES).forEach(function(t){if(out.length<n){var x=q[t][i];if(t==="change")x.first=true;out.push(x)}});
    return out;
  }
  if(type==="read")L=L.filter(function(x){return x.e});
  if(type==="change"){var c=chain(L,n,S.level);if(!c)c=chain(pool(S.kind),n,S.level);return c}
  return deal(L,n).map(function(o){return{t:type,o:o}});
}
var SOUNDALIKE={ea:"ee",ee:"ea"};
function vowelChoices(o,level,not){
  var v=o.u[1],all=v.length===1?["a","e","i","o","u"]:["ai","ea","ee","oa","oo","oi","ou"],n={easy:2,medium:3,hard:5}[level];
  var rest=shuffle(all.filter(function(x){return x!==v&&x!==not&&!(level!=="hard"&&SOUNDALIKE[v]===x)})),pick=rest.slice(0,n-1).concat(v);
  return all.filter(function(x){return pick.indexOf(x)>=0});
}
function wordChoices(o,level){
  var n={easy:2,medium:3,hard:4}[level],L=shuffle(pool(o.n)).filter(function(x){return x!==o});
  var rank=level==="easy"?function(x){return same(o,x)}:level==="medium"?function(x){return-same(o,x)-(x.u[1]===o.u[1]?.5:0)}:function(x){return-same(o,x)*2-(diff(o,x)===1?1:0)};
  L.sort(function(a,b){return rank(a)-rank(b)});
  return shuffle(L.slice(0,n-1).concat(o));
}
function picChoices(o,level){
  var n={easy:2,medium:3,hard:4}[level],out=[o],L=shuffle(pool(o.n)).filter(function(x){return x!==o&&x.e});
  if(level==="hard")L.sort(function(a,b){return same(o,b)-same(o,a)});
  L.forEach(function(x){if(out.length<n&&!out.some(function(y){return y.e===x.e}))out.push(x)});
  return shuffle(out);
}
function partChoices(q,level){
  var i=diff(q.from,q.o),right=q.o.u[i],n={easy:2,medium:3,hard:4}[level],seen={};
  if(i===1)return vowelChoices(q.o,level==="hard"?"medium":level,q.from.u[1]);
  seen[right]=seen[q.from.u[i]]=1;
  var out=[right];
  shuffle(pool(q.o.n)).forEach(function(x){var p=x.u[i];if(!seen[p]&&out.length<n&&p.length===right.length){seen[p]=1;out.push(p)}});
  return shuffle(out);
}
function spellPlan(o,level){
  var w=o.w,n=w.length,given=level==="hard"?0:level==="medium"?1:Math.ceil(n/2),vs=o.u[0].length,ve=vs+o.u[1].length;
  var idx=w.split("").map(function(_,i){return i}),isV=function(i){return i>=vs&&i<ve};
  /* the vowel is always one of the letters to find */
  var keep=shuffle(idx.filter(function(i){return!isV(i)})).slice(0,given);
  var miss=idx.filter(function(i){return keep.indexOf(i)<0}),need=miss.map(function(i){return w[i]});
  var ban=w+(SOUNDALIKE[o.u[1]]?"ae":""),near=[];
  need.forEach(function(c){NEAR[c].split("").forEach(function(x){if(ban.indexOf(x)<0&&near.indexOf(x)<0)near.push(x)})});
  var far="abcdefghijklmnopqrstuvwxyz".split("").filter(function(x){return ban.indexOf(x)<0&&near.indexOf(x)<0});
  return{miss:miss,tiles:shuffle(need.concat(shuffle(near).slice(0,level==="easy"?1:2),shuffle(far)[0]))};
}

/* ===== play ===== */
var G=null,Q=null;
function startGame(list){
  var L=list||build(game,S.count);
  G={list:L,i:0,res:[],missed:[],practice:!!list};show("quiz");nextQ();
}
function nextQ(){
  if(G.i>=G.list.length)return finish();
  turn++;var q=G.list[G.i];Q={q:q,o:q.o,t:q.t,clean:true,wrong:0,done:false,at:0,fill:{}};
  seg("qLv",levelOpts(),S.level,function(l){if(l===S.level)return;S.level=l;save();startGame()});
  $("qN").textContent=(G.i+1)+"/"+G.list.length;drawProg();$("msg").textContent="";$("hint").disabled=false;
  var o=Q.o,L=S.level;
  if(Q.t==="vowel")Q.ch=vowelChoices(o,L);
  if(Q.t==="listen")Q.ch=wordChoices(o,L);
  if(Q.t==="read")Q.ch=picChoices(o,L);
  if(Q.t==="change"){Q.part=diff(q.from,o);Q.ch=partChoices(q,L)}
  if(Q.t==="spell"){Q.plan=spellPlan(o,L);Q.ch=Q.plan.tiles}
  drawCard();drawOpts();
  var quiet=Q.t==="read"&&L==="hard";
  if(!quiet)say(Q.t==="change"?(q.first?q.from.w+". ":"")+"Make "+o.w:o.w);
}
function drawProg(){$("prog").innerHTML=G.list.map(function(_,i){return'<i class="'+(i<G.res.length?(G.res[i]?"ok":"miss"):i===G.i?"cur":"")+'"></i>'}).join("")}
function slots(list){var w=el("div","word");list.forEach(function(s){w.appendChild(el("div","sl "+(s[1]||""),s[0]))});return w}
function sayBtn(cls){return btn("say "+(cls||""),"🔊",function(){tapSay(Q.o.w)},"Hear the word")}
function drawCard(){
  var c=$("qCard"),o=Q.o,L=S.level,d=Q.done;c.innerHTML="";
  var ask={vowel:"Which vowel is in the middle?",listen:"Listen. Tap the word!",read:"Read the word. Tap the picture!",change:"Change one part to make the new word!",spell:"Spell the word!"}[Q.t];
  c.appendChild(el("div","ask",ask));
  var r=el("div","picrow"),pic=o.e&&(d||!(Q.t==="listen"||Q.t==="read"||(Q.t==="vowel"&&L==="hard")));
  if(pic)r.appendChild(el("div","pic",o.e));
  if(!(Q.t==="read"&&L==="hard"&&!d))r.appendChild(sayBtn(pic||Q.t==="read"?"":"lg"));
  if(r.children.length)c.appendChild(r);
  if(Q.t==="vowel")c.appendChild(slots([[o.u[0]],[d?o.u[1]:"",d?"v in pop":"blank next"],[o.u[2]]]));
  if(Q.t==="read"||(Q.t==="listen"&&d))c.appendChild(slots([[o.u[0]],[o.u[1],"v"],[o.u[2]]]));
  if(Q.t==="change"){
    c.appendChild(slots((d?o:Q.q.from).u.map(function(p,i){return[p,i===Q.part?(d?"in pop":"chg next"):i===1?"v":""]})));
    var tr=[],i=G.i;while(tr.length<4&&i>=0&&G.list[i].t==="change"){tr.unshift(G.list[i].from.w);if(G.list[i].first)break;i--}
    c.appendChild(el("div","trail",tr.join(" ➜ ")+" ➜ "+(d?o.w:"?")));
  }
  if(Q.t==="spell"){
    var vs=o.u[0].length,ve=vs+o.u[1].length;
    c.appendChild(slots(o.w.split("").map(function(x,i){var m=Q.plan.miss.indexOf(i),v=i>=vs&&i<ve?"v ":"";return m<0?[x,v]:m<Q.at?[x,v+"in"]:["","blank"+(m===Q.at?" next":"")]})));
  }
}
function drawOpts(){
  var box=$("opts"),n=Q.ch.length;box.innerHTML="";
  box.className="opts"+(n===5&&Q.t==="vowel"?" five":"")+(n===3&&Q.t==="listen"?" three":"");
  Q.b=Q.ch.map(function(x){
    var P=Q.t==="read",W=Q.t==="listen",b=btn("opt "+(P?"P":W?"W":"L"),P?x.e:W?html(x,-1):x,function(){tap(x,b)},P?"picture":"");
    b.x=x;box.appendChild(b);return b});
}
function answer(){return Q.t==="vowel"?Q.o.u[1]:Q.t==="change"?Q.o.u[Q.part]:Q.t==="spell"?Q.o.w[Q.plan.miss[Q.at]]:Q.o}
function right(){return Q.b.filter(function(b){return b.x===answer()&&!b.classList.contains("used")})[0]}
function miss(){Q.clean=false}
function glow(){var b=right();if(b)b.classList.add("hint")}
$("hint").onclick=function(){if(Q.done)return;miss();glow();say(Q.o.w,.5)};
function made(x){ /* the word that a wrong choice would make */
  if(Q.t==="listen"||Q.t==="read")return x.w;
  if(Q.t==="spell")return"";
  var u=Q.o.u.slice();u[Q.t==="vowel"?1:Q.part]=x;return u.join("");
}
function tap(x,b){
  if(Q.done||b.classList.contains("used"))return;
  var o=Q.o;
  if(x!==answer()){
    beep(false);b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},600);
    var isV=Q.t==="vowel"||(Q.t==="change"&&Q.part===1);
    if(isV&&SOUNDALIKE[o.u[1]]===x){$("msg").textContent=x+" sounds the same! But "+o.w+" uses the other one.";say(o.w);return}
    miss();Q.wrong++;
    var m=made(x),quiet=Q.t==="read"&&S.level==="hard";
    if(m&&BY[m]){$("msg").textContent="That is "+m+". Try again!";say("That is "+m+(quiet?"":". Find "+o.w))}
    else{$("msg").textContent="Try again!";say(quiet?"Try again":o.w)}
    if(Q.wrong>=2)glow();
    return;
  }
  Q.b.forEach(function(y){y.classList.remove("hint")});
  if(Q.t==="spell"){
    b.classList.add("used");Q.at++;Q.wrong=0;
    if(Q.at<Q.plan.miss.length){$("msg").textContent="";drawCard();return}
  }else b.classList.add("good");
  Q.done=true;G.res.push(Q.clean);if(!Q.clean&&!G.missed.some(function(q){return q.o===Q.o}))G.missed.push(Q.q);
  $("msg").textContent=Q.clean?"🎉 Yes! "+o.w:"👍 You did it! "+o.w;
  drawCard();drawProg();beep(true);
  var my=turn;setTimeout(function(){if(my===turn)say(o.w)},350);
  setTimeout(function(){if(my===turn){G.i++;nextQ()}},2000);
}
function finish(){
  var n=G.res.length,s=G.res.filter(Boolean).length,p=s/n;
  if(!G.practice){var k="best-"+game+"-"+S.level;store(k,Math.max(store(k)||0,p))}
  $("dS").textContent=starsFor(p);$("dN").textContent=s+" / "+n;$("dB").textContent=p>=.9?"Super reading!":p>=.6?"Well done!":"Good try!";
  var m=G.missed;$("dM").classList.toggle("hidden",!m.length);$("dP").classList.toggle("hidden",!m.length);
  $("dL").innerHTML="";m.slice(0,8).forEach(function(q){$("dL").appendChild(btn("",html(q.o)+(q.o.e?" "+q.o.e:""),function(){tapSay(q.o.w)}))});
  show("done");if(p>=.6)party();say($("dB").textContent);
}
$("dP").onclick=function(){startGame(shuffle(G.missed).map(function(q){return q.t==="change"?Object.assign({},q,{first:true}):q}))};
$("dA").onclick=function(){startGame()};$("dH").onclick=toHome;
function party(){var h="",e=["⭐","🎉","🍎","🐱","🎈","☀️"];for(var i=0;i<22;i++)h+='<b style="left:'+rnd(94)+"%;animation-delay:"+(Math.random()*.4).toFixed(2)+'s">'+e[i%6]+"</b>";$("party").innerHTML=h;setTimeout(function(){$("party").innerHTML=""},2200)}
drawSound();drawHome();
