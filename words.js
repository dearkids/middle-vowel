/* Middle Vowel word list.
   To add a word, type it in the right list. Add a picture after a space if there is a clear one: "cat 🐱".
   3 letters: consonant + vowel + consonant (cat)
   4 letters: two vowels together in the middle (boat)
   5 letters: two vowels together (train, beach) or one vowel in the exact middle (truck)
   Do not add two words that sound the same (meat / meet) or a word with two sounds (read, tear). */
var WORD_LISTS={
3:"bad,fad,lax,nab,wad,yap,zag,bag 👜,ban,bat 🦇,cab 🚕,can 🥫,cap 🧢,cat 🐱,dab,dad 👨,dam,fan,gap,gas ⛽,had,ham,has,hat 👒,jab,jam,lab 🧪,lad,lap,mad 😠,man,map 🗺️,mat,nag,nap 😴,pad 📝,pal,pan 🍳,pat,rag,ram 🐏,ran,rap,rat 🐀,sad 😢,sag,sat,tab,tag 🏷️,tan,tap 🚰,tax,van 🚐,vat,wag,wax,yak 🐃,yam 🍠,zap,"+
"bed 🛏️,hex,vex,beg,bet,den,fed,gem 💎,get,hem,hen 🐔,jet ✈️,led,leg 🦵,let,men,met,net 🥅,peg,pen 🖊️,pep,pet,red 🔴,set,ten 🔟,vet,web 🕸️,wed,wet 💦,yes ✅,yet,"+
"bib,jib,zig,bid,big,bin 🗑️,bit,did,dig ⛏️,dim,dip,fib,fig,fin,fit,fix 🔧,hid,him,hip,his,hit,jig,kid 🧒,kin,kit 🧰,lid,lip 👄,lit,mix 🥣,nib,nip,pig 🐷,pin 📌,pip,pit,rib,rid,rig,rim,rip,sip,sit,six 6️⃣,tin,tip,wig,win 🏆,wit,zip 🤐,"+
"bog,bob,bot,con,lob,box 📦,cob 🌽,cod,cog ⚙️,cop 👮,cot,dog 🐶,dot,fog 🌫️,fox 🦊,got,hog,hop 🐇,hot 🔥,job,jog,jot,log 🪵,lot,mob,mom 👩,mop,nod,not,pod,pop,pot 🍲,rob,rod 🎣,rot,sob,top,tot,"+
"bud,cud,dub,dud,jut,nub,pun,tux,bug 🐛,bun,bus 🚌,but,cub,cup ☕,cut ✂️,dug,fun 🎉,gum,gut,hub,hug 🤗,hum,hut 🛖,jug,lug,mud,mug,nun,nut 🥜,pug,pup,rub,rug,run 🏃,rut,sub,sum ➕,sun ☀️,tub 🛁,tug,tum,yum 😋",
4:"bait,fail,hail,hair 💇,jail,laid,maid,mail ✉️,main,nail 💅,paid,pail 🪣,pain 🤕,pair,rail,rain 🌧️,sail ⛵,tail,wait ✋,"+
"bead,beak,beam,bean,beat,deal,heal,heap,hear 👂,heat,leaf 🍃,leak,lean,leap,meal 🍽️,mean,meat 🥩,near,neat,peak ⛰️,seal 🦭,seat 💺,team,year,"+
"beef,beep,deep,deer 🦌,feed,feel,feet 👣,jeep 🚙,keep,need,peel,peep,seed 🌱,seek,seem,seen,weed,week 📅,weep 😭,"+
"boat 🚤,coal,coat 🧥,foal,foam,goal ⚽,goat 🐐,load,loaf 🍞,loan,moan,road 🛣️,roam,roar,soak,soap 🧼,toad 🐸,"+
"book 📖,boot 👢,cook,cool 😎,food 🍱,foot 🦶,good 👍,hood,hoof,hook 🪝,hoop,hoot,look 👀,loop ➰,mood,moon 🌙,noon 🕛,pool 🏊,roof,room,root,soon,took,tool 🔨,wood 🪵,wool 🧶,zoom 🔍,"+
"boil,coil,coin 🪙,foil,join,soil,hour ⏳,loud 📢,sour 🍋",
5:"brain 🧠,chain ⛓️,chair 🪑,claim,drain,faint,grain,paint 🎨,plain,snail 🐌,stain,trail,train 🚂,waist,"+
"beach 🏖️,beast,cheap,clean ✨,clear,cream 🍦,dream 💭,feast,leash,least,peach 🍑,reach,speak 🗣️,steam ♨️,teach 👩‍🏫,treat 🍬,wheat 🌾,"+
"cheek,cheer 🥳,creek,green 🟢,greet 👋,queen 👸,sheep 🐑,sheet,sleep 😴,speed 🏎️,steel,steep,sweep,sweet 🍭,teeth 😁,tweet 🐦,wheel 🎡,"+
"board,boast,cloak,coach,coast 🏝️,croak,float,groan,roast 🍗,toast 🍞,"+
"bloom 🌼,booth,broom 🧹,gloom,goose,groom 🤵,loose,moose,proof,scoop 🍨,spook 👻,spoon 🥄,stool,stood,swoop,tooth 🦷,troop,"+
"hoist,joint,moist,noise,point 👉,spoil,voice 🎤,cloud ☁️,couch 🛋️,count 🔢,found,hound 🐕,house 🏠,mound,mouse 🐭,mouth 👄,pouch 👝,proud,round ⭕,scout,shout 📢,snout 🐽,sound,south 🧭,"+
"black ⚫,blink,block,brick 🧱,bring,brush 🪥,chick 🐤,class 🏫,clock ⏰,cloth,crack,crash 💥,cross ❌,dress 👗,drill,drink 🥤,flash 📸,flock,fresh,frost ❄️,glass 🥛,grass 🌿,plant 🪴,print 🖨️,quack,quick ⚡,shell 🐚,skunk 🦨,smash,smell 👃,snack 🥨,spell,stack 📚,stand 🧍,stick,sting,stuck,swing,thick,thing,think 🤔,track,trash 🗑️,trick,truck 🚚,trunk 🐘,trust,twist"
};
/* a picture word for each vowel sound */
var VOWEL_KEY={a:["apple","🍎"],e:["egg","🥚"],i:["ink","🖋️"],o:["octopus","🐙"],u:["umbrella","☂️"],
ai:["rain","🌧️"],ea:["leaf","🍃"],ee:["sheep","🐑"],oa:["boat","🚤"],oo:["moon","🌙"],oi:["coin","🪙"],ou:["cloud","☁️"]};

/* split each word into start + vowel + end */
var WORDS=[],BY={};
Object.keys(WORD_LISTS).forEach(function(n){WORD_LISTS[n].split(",").forEach(function(s){
  var i=s.indexOf(" "),w=i<0?s:s.slice(0,i),e=i<0?"":s.slice(i+1),V=function(c){return"aeiou".indexOf(c)>=0},a,b;
  if(w.length!==+n||BY[w])return;
  if(n==3){a=1;b=2}
  else if(V(w[1])&&V(w[2])&&w[0]!=="q"){a=1;b=3}
  else if(V(w[2])&&V(w[3])){a=2;b=4}
  else{a=2;b=3}
  var v=w.slice(a,b),o={w:w,e:e,n:+n,u:[w.slice(0,a),v,w.slice(b)],g:v.length>1?(v==="oi"||v==="ou"?"ou":v):(n==3?v:"one")};
  WORDS.push(o);BY[w]=o;
})});
