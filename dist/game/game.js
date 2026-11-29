(()=>{var me={ADS_ENABLED:!1,SAVE_KEY:"bellyblitz_save_v1",TRACK_W:8,W_MIN:10,W_MAX:400,W_START:50,FINISH_LEVEL_FOR_100:50};function bn(i){return Math.max(0,Math.min(1.32,(i-30)/255))}function dr(i){return Math.max(0,Math.min(1,(30-i)/20))}function wn(i){return .72+2.1*bn(i)-.2*dr(i)}function Lh(i){return i<25?"TWIG":i<45?"SLIM":i<80?"SNACKY":i<130?"CHUNKY":i<200?"MEGA":i<300?"ABSOLUTE UNIT":"COLOSSAL"}var en=[{id:"bella",name:"Bella",gender:"girl",skin:"#f7c9a6",hair:"#7a3b1d",hairStyle:"bun",top:"#ff4b5c",bottom:"#ff4b5c",dress:!0,shoes:"#e0263f",acc:[],unlock:"free",price:0},{id:"benny",name:"Benny",gender:"boy",skin:"#eab58f",hair:"#2b1b14",hairStyle:"spiky",top:"#3aa7ff",bottom:"#f2c46b",dress:!1,shoes:"#ffffff",acc:[],unlock:"free",price:0},{id:"sam",name:"Sporty Sam",gender:"boy",skin:"#c98d66",hair:"#1d1410",hairStyle:"short",top:"#2ed47a",bottom:"#1f3b73",dress:!1,shoes:"#ffdd33",acc:["headband"],accColor:"#ffffff",unlock:"coins",price:400},{id:"chloe",name:"Chef Chloe",gender:"girl",skin:"#f9d3b4",hair:"#e8a33c",hairStyle:"ponytail",top:"#ffffff",bottom:"#2a2a3a",dress:!1,shoes:"#2a2a3a",acc:["chefhat","bowtie"],accColor:"#ff4b5c",unlock:"coins",price:800},{id:"bo",name:"Beach Bo",gender:"boy",skin:"#f0c19c",hair:"#f5d36b",hairStyle:"short",top:"#ff7ab8",bottom:"#29c5c5",dress:!1,shoes:"#ff9f1c",acc:["shades"],unlock:"coins",price:1200},{id:"pia",name:"Princess Pia",gender:"girl",skin:"#f7cfb2",hair:"#ffd34d",hairStyle:"long",top:"#ff8fd0",bottom:"#ff8fd0",dress:!0,shoes:"#c04dff",acc:["crown"],unlock:"coins",price:2e3},{id:"nori",name:"Ninja Nori",gender:"girl",skin:"#f2c8a0",hair:"#141018",hairStyle:"ponytail",top:"#2b2540",bottom:"#2b2540",dress:!1,shoes:"#2b2540",acc:["headband"],accColor:"#ff3355",unlock:"coins",price:3e3},{id:"max",name:"Super Snack",gender:"boy",skin:"#e6b18c",hair:"#3a2416",hairStyle:"spiky",top:"#ff3b3b",bottom:"#2f62ff",dress:!1,shoes:"#ffd23f",acc:["cape"],accColor:"#ffd23f",unlock:"coins",price:4500},{id:"sora",name:"Sumo Sora",gender:"boy",skin:"#f3c7a0",hair:"#141018",hairStyle:"topknot",top:"#f3c7a0",bottom:"#5b3ccf",dress:!1,shoes:"#f3c7a0",acc:["mawashi"],accColor:"#5b3ccf",unlock:"boss",bossLevel:10,price:0},{id:"vera",name:"Viking Vera",gender:"girl",skin:"#fad9c0",hair:"#ff8c3a",hairStyle:"braids",top:"#6d8cff",bottom:"#7a4b2a",dress:!1,shoes:"#7a4b2a",acc:["vikinghelm"],unlock:"coins",price:6500},{id:"ace",name:"Astro Ace",gender:"boy",skin:"#d99c74",hair:"#1d1410",hairStyle:"short",top:"#f4f6ff",bottom:"#f4f6ff",dress:!1,shoes:"#ff6b2c",acc:["astrohelm"],unlock:"coins",price:9e3},{id:"bea",name:"Busy Bea",gender:"girl",skin:"#f7cfae",hair:"#2b1b14",hairStyle:"bob",top:"#ffd21f",bottom:"#2b2540",dress:!0,shoes:"#2b2540",acc:["antennae","stripes"],unlock:"chest",price:0},{id:"dex",name:"Disco Dex",gender:"boy",skin:"#8d5a3b",hair:"#1d1410",hairStyle:"afro",top:"#b14dff",bottom:"#b14dff",dress:!1,shoes:"#ffffff",acc:["shades"],unlock:"chest",price:0},{id:"goldie",name:"Golden Goldie",gender:"girl",skin:"#f7c9a6",hair:"#ffef9a",hairStyle:"bun",top:"#ffc93c",bottom:"#ffc93c",dress:!0,shoes:"#ffe680",acc:["crown"],unlock:"daily",price:0,shiny:!0}],no=[{name:"Candy Coast",skyTop:"#62c6ff",skyHorizon:"#dff7ff",sun:"#fff7d1",water:"#3fd0ef",waterDeep:"#1b93dc",foam:"#f2fdff",stripeA:"#e4dcff",stripeB:"#ffffff",rail:"#a07bff",pier:"#c7b6ff",fog:"#d4f1ff",deco:"islands",night:!1},{name:"Sunset Pier",skyTop:"#ff7aa8",skyHorizon:"#ffd79a",sun:"#fff1c4",water:"#f0789f",waterDeep:"#7b3fa8",foam:"#ffe3ef",stripeA:"#ffd9bf",stripeB:"#fff5ea",rail:"#ff5c8a",pier:"#ffb38a",fog:"#ffc9b0",deco:"buoys",night:!1},{name:"Neon Night",skyTop:"#0d0830",skyHorizon:"#4c1f86",sun:"#ff7bf2",water:"#211a6b",waterDeep:"#0b0830",foam:"#ff5fe0",stripeA:"#2c2068",stripeB:"#3b2c8a",rail:"#18f0ff",pier:"#3a2a7a",fog:"#2a1660",deco:"neon",night:!0},{name:"Frosty Treats",skyTop:"#8fd0ff",skyHorizon:"#f4fbff",sun:"#ffffff",water:"#7fe3f2",waterDeep:"#3d9fe0",foam:"#ffffff",stripeA:"#dff2ff",stripeB:"#ffffff",rail:"#6fb0ff",pier:"#bfe2ff",fog:"#e4f5ff",deco:"icebergs",night:!1,snow:!0},{name:"Cosmic Diner",skyTop:"#160934",skyHorizon:"#6f36e8",sun:"#ffd36b",water:"#4a2aa0",waterDeep:"#1a0d48",foam:"#c9a6ff",stripeA:"#ffd3f3",stripeB:"#fff0fb",rail:"#ffc93c",pier:"#8a6ad8",fog:"#3a1f80",deco:"planets",night:!0}];function fr(i){return no[Math.floor((i-1)/10)%no.length]}function us(i){return Math.floor((i-1)/10)}var Dh=[{id:"snack",name:"Snack Power",desc:"Junk food packs more weight",icon:"burger",max:25,base:60},{id:"veggie",name:"Veggie Power",desc:"Veggies burn more weight",icon:"broccoli",max:25,base:60},{id:"coin",name:"Coin Bonus",desc:"+10% coins every level",icon:"coin",max:30,base:90}];function Uh(i,t){return Math.round(i.base*Math.pow(1.38,t)/5)*5}var ka=[{coins:100},{coins:150},{coins:250},{coins:350},{coins:500},{coins:750},{skin:"goldie",coins:2e3}],Vn=[{coins:50,w:22,color:"#ff8fc7"},{coins:150,w:16,color:"#ffd23f"},{coins:75,w:20,color:"#7be0ff"},{coins:500,w:5,color:"#b69cff"},{coins:100,w:18,color:"#7cf0a8"},{coins:250,w:10,color:"#ff9f5a"},{coins:60,w:21,color:"#ff8fc7"},{coins:1e3,w:2,color:"#ff4d6d"}],Fa=4*60*60*1e3,Oa=[{id:"junk",text:"Eat {n} junk snacks",min:40,max:90,reward:150},{id:"veg",text:"Eat {n} veggies",min:30,max:70,reward:150},{id:"coins",text:"Grab {n} coins on the track",min:60,max:140,reward:120},{id:"gates",text:"Run through {n} gates",min:8,max:18,reward:120},{id:"walls",text:"Smash {n} walls",min:10,max:30,reward:200},{id:"levels",text:"Finish {n} levels",min:3,max:6,reward:200},{id:"mult",text:"Hit a x{n} finish multiplier",min:5,max:8,reward:250,single:!0},{id:"perfect",text:"Get {n} three-star finishes",min:2,max:4,reward:220}],ds={smash:{title:"GET BIG!",sub:"Smash the walls at the finish",color:"#ff8c42",icon:"burger"},squeeze:{title:"GET SLIM!",sub:"Squeeze through the tiny doors",color:"#3ddc97",icon:"broccoli"},scale:{title:"HIT {t}!",sub:"Land on the scale at exactly {t}",color:"#5ac8fa",icon:"scale"},boss:{title:"BOSS: OUTWEIGH {t}!",sub:"Get heavier than the sumo boss, then mash!",color:"#ff4d6d",icon:"boss"}},Ba=[{level:2,id:"gates",title:"Choice Gates",text:"Green gates help your goal, red ones hurt it. Pick a side fast!",icon:"gate"},{level:3,id:"walls",title:"Smashable Walls",text:"Heavy enough? Crash right through for bonus coins!",icon:"wall"},{level:4,id:"balls",title:"Beach Balls",text:"Dodge the bouncing balls or you will drop coins.",icon:"ball"},{level:5,id:"boss",title:"Sumo Boss",text:"Outweigh the boss, then MASH to push them into the sea!",icon:"boss"},{level:6,id:"fever",title:"Snack Fever",text:"Chain 20 pickups without a bump to go into FEVER mode!",icon:"fever"},{level:7,id:"pads",title:"Gym & Buffet Lanes",text:"Blue lanes burn weight, orange lanes pile it on.",icon:"pads"},{level:8,id:"board",title:"Hoverboards & Magnets",text:"Grab them for speed, coin magnets and no bumps!",icon:"board"},{level:9,id:"ramps",title:"Jump Ramps",text:"Big air = big coins. Lighter runners fly higher!",icon:"ramp"},{level:11,id:"hammers",title:"Party Hammers",text:"Time your run past the swinging hammers.",icon:"hammer"},{level:12,id:"gaps",title:"Tight Squeeze",text:"Too wide for the gap? It squeezes the snacks right out of you!",icon:"gap"},{level:13,id:"mystery",title:"Mystery Gates",text:"Purple gates are a gamble. Feeling lucky?",icon:"mystery"}],fs=[{id:"none",name:"No Hat",price:0},{id:"cap",name:"Ball Cap",price:120,color:"#ff4d6d"},{id:"headband",name:"Sweatband",price:150,color:"#3ddc97"},{id:"flower",name:"Hibiscus",price:220,color:"#ff5fa2"},{id:"partyhat",name:"Party Hat",price:300,color:"#5ac8fa"},{id:"shades",name:"Cool Shades",price:380},{id:"bunny",name:"Bunny Ears",price:520,color:"#ffffff"},{id:"chefhat",name:"Chef Hat",price:650},{id:"antennae",name:"Bug Antennae",price:800},{id:"vikinghelm",name:"Viking Helm",price:1100},{id:"halo",name:"Halo",price:1500,chestOnly:!1},{id:"crown",name:"Royal Crown",price:2400},{id:"astrohelm",name:"Space Helmet",price:3200}],Mf=["headband","chefhat","crown","shades","vikinghelm","astrohelm","antennae","cap","partyhat","bunny","flower","halo","mask"],Vi=[{id:"none",name:"Original",price:0},{id:"cherry",name:"Cherry",price:90,top:"#ff3355",bottom:"#ff3355"},{id:"bubblegum",name:"Bubblegum",price:110,top:"#ff8fd0",bottom:"#ff8fd0"},{id:"mint",name:"Mint",price:130,top:"#3ddc97",bottom:"#2a9d74"},{id:"ocean",name:"Ocean",price:160,top:"#2f8cff",bottom:"#1f3b73"},{id:"sunny",name:"Sunny",price:190,top:"#ffd23f",bottom:"#ff8c42"},{id:"grape",name:"Grape",price:240,top:"#9b5cff",bottom:"#5b3ccf"},{id:"noir",name:"Noir",price:320,top:"#2b2540",bottom:"#141018"},{id:"candy",name:"Candy Stripe",price:450,top:"#ffffff",bottom:"#ff5fa2"},{id:"gold",name:"Gold Rush",price:900,top:"#ffc93c",bottom:"#e0a21c",shiny:!0}],ps={wood:{name:"Snack Chest",price:280,color:"#c07a3a",trim:"#ffd23f",coins:[70,160],items:1,itemChance:.45,skinChance:0},silver:{name:"Silver Chest",price:750,color:"#b9c6e0",trim:"#5ac8fa",coins:[160,360],items:2,itemChance:.7,skinChance:.06},gold:{name:"Golden Chest",price:1900,color:"#ffc93c",trim:"#ff5fa2",coins:[380,800],items:2,itemChance:1,skinChance:.22},key:{name:"Key Chest",price:0,color:"#9b5cff",trim:"#ffd23f",coins:[40,260],items:1,itemChance:.12,skinChance:.03}};function Un(i,t="none",e="none"){let n=en.find(a=>a.id===i)||en[0],s={...n,acc:[...n.acc]},r=fs.find(a=>a.id===t);r&&r.id!=="none"&&(s.acc=s.acc.filter(a=>!Mf.includes(a)),s.acc.push(r.id),s.hatColor=r.color);let o=Vi.find(a=>a.id===e);return o&&o.id!=="none"&&(s.top=o.top,s.bottom=o.bottom,o.shiny&&(s.shiny=!0),s.acc.includes("stripes")&&(s.acc=s.acc.filter(a=>a!=="stripes"))),s}var Nh=new Set,Be=null,mr="disabled",an=!1,pr=!1,io=!1,za=!1;function kh(...i){mr==="local"&&console.log("[CG]",...i)}function fn(i,t){try{return i()}catch(e){return kh("sdk call failed",e),t}}var ne={get environment(){return mr},get ready(){return an},get adPlaying(){return za},async init(){let i=window.CrazyGames&&window.CrazyGames.SDK;if(!i)return!1;try{await Promise.race([i.init(),new Promise((t,e)=>setTimeout(()=>e(new Error("sdk init timeout")),8e3))]),mr=i.environment||"disabled",(mr==="local"||mr==="crazygames")&&(Be=i,an=!0,fn(()=>Be.game.addSettingsChangeListener(t=>{Nh.forEach(e=>e(t))})))}catch(t){console.warn("CrazyGames SDK unavailable, continuing without it.",t)}return an},loadingStart(){!an||io||(io=!0,fn(()=>Be.game.loadingStart()))},loadingStop(){!an||!io||(io=!1,fn(()=>Be.game.loadingStop()))},gameplayStart(){pr||(pr=!0,an&&fn(()=>Be.game.gameplayStart()))},gameplayStop(){pr&&(pr=!1,an&&fn(()=>Be.game.gameplayStop()))},get isPlaying(){return pr},happytime(){an&&fn(()=>Be.game.happytime())},reportProgress(i){if(!an)return;let t=Math.max(0,Math.min(100,Math.round(i)));fn(()=>Be.game.reportGameCompletedPercentage&&Be.game.reportGameCompletedPercentage(t))},setContext(i){an&&fn(()=>Be.game.setGameContext&&Be.game.setGameContext(i))},clearContext(){an&&fn(()=>Be.game.clearGameContext&&Be.game.clearGameContext())},get muteAudio(){return an?!!fn(()=>Be.game.settings.muteAudio,!1):!1},onSettings(i){Nh.add(i)},get deviceType(){if(an){let t=fn(()=>Be.user.systemInfo.device.type,null);if(t)return t}let i=navigator.userAgent||"";return/iPad|Tablet/i.test(i)?"tablet":/Mobi|Android|iPhone/i.test(i)?"mobile":"desktop"},get dataAvailable(){return an&&!!fn(()=>Be.data,null)},dataGet(i){return fn(()=>Be.data.getItem(i),null)},dataSet(i,t){return fn(()=>(Be.data.setItem(i,t),!0),!1)},get adsEnabled(){return me.ADS_ENABLED&&an},requestAd(i,t={}){return new Promise(e=>{if(!this.adsEnabled)return e(!1);let n=!1,s=r=>{n||(n=!0,za=!1,t.onEnd&&t.onEnd(),e(r))};try{Be.ad.requestAd(i,{adStarted:()=>{za=!0,t.onStart&&t.onStart()},adFinished:()=>s(!0),adError:r=>{kh("ad error",r),s(!1)}})}catch{s(!1)}setTimeout(()=>s(!1),6e4)})}};function so(){return{v:1,level:1,coins:0,skin:"bella",owned:["bella","benny"],upgrades:{snack:0,veggie:0,coin:0},daily:{lastDay:"",streak:0,claimedToday:!1},wheel:{last:0},missions:{day:"",list:[],bonusClaimed:!1},gift:0,giftsOpened:0,keys:0,hat:"none",hats:["none"],dye:"none",dyes:["none"],chestsOpened:0,freeChest:0,nonstop:!0,bossesBeaten:0,worldsSeen:0,featuresSeen:[],stats:{junk:0,veg:0,walls:0,gates:0,coins:0,levels:0,bestMult:0,plays:0,threeStars:0},settings:{music:!0,sfx:!0,vibration:!0,quality:"auto"},firstPlay:Date.now(),lastPlay:Date.now(),tutorial:!1}}function Oh(i,t){if(!t||typeof t!="object")return i;for(let e of Object.keys(i)){if(!(e in t))continue;let n=i[e],s=t[e];n&&typeof n=="object"&&!Array.isArray(n)&&s&&typeof s=="object"&&!Array.isArray(s)?i[e]=Oh(n,s):(typeof s==typeof n||n===null)&&(i[e]=s)}return i}var Fh=null,ft={data:so(),load(){let i=null;if(ne.dataAvailable&&(i=ne.dataGet(me.SAVE_KEY)),i==null&&!ne.dataAvailable)try{i=window.localStorage.getItem(me.SAVE_KEY)}catch{i=null}if(i)try{this.data=Oh(so(),JSON.parse(i))}catch{this.data=so()}let t=this.data;return t.level=Math.max(1,Math.floor(t.level)||1),t.coins=Math.max(0,Math.floor(t.coins)||0),t.owned.includes("bella")||t.owned.push("bella"),t.owned.includes("benny")||t.owned.push("benny"),t.owned.includes(t.skin)||(t.skin="bella"),t.hats.includes(t.hat)||(t.hat="none"),t.dyes.includes(t.dye)||(t.dye="none"),t.keys=Math.max(0,Math.min(3,t.keys|0)),t},save(i=!1){clearTimeout(Fh);let t=()=>{this.data.lastPlay=Date.now();let e=JSON.stringify(this.data),n=!1;if(ne.dataAvailable&&(n=ne.dataSet(me.SAVE_KEY,e)),!n)try{window.localStorage.setItem(me.SAVE_KEY,e)}catch{}};i?t():Fh=setTimeout(t,250)},reset(){let i=this.data.settings;this.data=so(),this.data.settings=i,this.save(!0)}};function ms(i=new Date){return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}function Bh(i,t){let e=i.split("-").map(Number),n=t.split("-").map(Number),s=Date.UTC(e[0],e[1]-1,e[2]),r=Date.UTC(n[0],n[1]-1,n[2]);return Math.round((r-s)/864e5)}var se=null,gr,ln,Ct,Si,Wa,Gh=!0,$a=!0,zh=!0,Xa=!1,qa=!1,Ya=!1,ze=i=>440*Math.pow(2,(i-69)/12);function bf(){if(se)return se;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;se=new i,Si=se.createDynamicsCompressor(),Si.threshold.value=-14,Si.knee.value=10,Si.ratio.value=4,Si.attack.value=.004,Si.release.value=.2,gr=se.createGain(),gr.gain.value=.9,ln=se.createGain(),Ct=se.createGain(),ln.connect(gr),Ct.connect(gr),gr.connect(Si),Si.connect(se.destination),Wa=se.createBuffer(1,se.sampleRate*1,se.sampleRate);let t=Wa.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return xr(!0),se}function xr(i){if(!se)return;let t=Xa||qa||Ya,e=se.currentTime,n=t||!Gh?0:.42,s=t||!$a?0:.85;ln.gain.cancelScheduledValues(e),Ct.gain.cancelScheduledValues(e),i?(ln.gain.value=n,Ct.gain.value=s):(ln.gain.setTargetAtTime(n,e,.08),Ct.gain.setTargetAtTime(s,e,.03))}function wf(i,t,e,n,s,r=.05){i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.setValueAtTime(n,t+Math.max(e,s-r)),i.gain.exponentialRampToValueAtTime(1e-4,t+s)}function Gt(i,{type:t="sine",f:e=440,f1:n=null,t:s=0,dur:r=.15,vol:o=.3,a=.005,curve:l="exp",detune:c=0,lp:h=null,q:d=1,vib:f=0,vibF:u=6,decay:p=!0}){let _=se.createOscillator(),g=se.createGain();_.type=t,_.frequency.setValueAtTime(e,s),c&&(_.detune.value=c),n!=null&&(l==="exp"?_.frequency.exponentialRampToValueAtTime(Math.max(20,n),s+r):_.frequency.linearRampToValueAtTime(n,s+r));let m=_;if(h){let x=se.createBiquadFilter();x.type="lowpass",x.frequency.value=h,x.Q.value=d,_.connect(x),m=x}if(f){let x=se.createOscillator(),b=se.createGain();x.frequency.value=u,b.gain.value=f,x.connect(b),b.connect(_.frequency),x.start(s),x.stop(s+r+.05)}m.connect(g),g.connect(i),p?(g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(o,s+a),g.gain.exponentialRampToValueAtTime(1e-4,s+r)):wf(g,s,a,o,r),_.start(s),_.stop(s+r+.05)}function ke(i,{t=0,dur:e=.1,vol:n=.3,type:s="bandpass",f:r=1e3,f1:o=null,q:a=1,a:l=.002}){let c=se.createBufferSource();c.buffer=Wa,c.loop=!0;let h=se.createBiquadFilter();h.type=s,h.frequency.setValueAtTime(r,t),o&&h.frequency.exponentialRampToValueAtTime(o,t+e),h.Q.value=a;let d=se.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(n,t+l),d.gain.exponentialRampToValueAtTime(1e-4,t+e),c.connect(h),h.connect(d),d.connect(i),c.start(t,Math.random()*.5),c.stop(t+e+.05)}var Ha={},Hh={eatJunk(i,t=0){let e=Math.pow(2,t/12);ke(Ct,{t:i,dur:.06,vol:.35,f:900,q:1.5}),Gt(Ct,{type:"square",f:260*e,f1:130*e,t:i,dur:.09,vol:.12,lp:1400}),ke(Ct,{t:i+.085,dur:.05,vol:.25,f:1300,q:2}),Gt(Ct,{type:"sine",f:520*e,f1:700*e,t:i+.08,dur:.07,vol:.12})},eatVeg(i,t=0){let e=Math.pow(2,t/12);ke(Ct,{t:i,dur:.04,vol:.3,type:"highpass",f:3e3}),ke(Ct,{t:i+.045,dur:.04,vol:.25,type:"highpass",f:4e3}),Gt(Ct,{type:"sine",f:880*e,f1:1400*e,t:i,dur:.1,vol:.12})},coin(i,t=0){let e=Math.pow(2,Math.min(t,14)/12);Gt(Ct,{type:"triangle",f:988*e,t:i,dur:.07,vol:.18}),Gt(Ct,{type:"triangle",f:1319*e,t:i+.055,dur:.16,vol:.18})},gateGood(i){Gt(Ct,{type:"sine",f:380,f1:1300,t:i,dur:.22,vol:.2}),[0,4,7,12].forEach((t,e)=>Gt(Ct,{type:"triangle",f:ze(72+t),t:i+.05+e*.05,dur:.18,vol:.12})),ke(Ct,{t:i,dur:.25,vol:.12,f:600,f1:3e3,q:.8})},gateBad(i){Gt(Ct,{type:"sawtooth",f:520,f1:160,t:i,dur:.35,vol:.14,lp:1200}),Gt(Ct,{type:"square",f:260,f1:90,t:i+.04,dur:.3,vol:.06,lp:900})},gateMystery(i){[0,3,6,9,12,15].forEach((t,e)=>Gt(Ct,{type:"triangle",f:ze(67+t),t:i+e*.035,dur:.12,vol:.1}))},smash(i){ke(Ct,{t:i,dur:.45,vol:.55,type:"lowpass",f:2400,f1:200}),Gt(Ct,{type:"sine",f:120,f1:38,t:i,dur:.35,vol:.6});for(let t=0;t<4;t++)ke(Ct,{t:i+.04+t*.045,dur:.05,vol:.18,f:1800+t*500,q:3})},bonk(i){Gt(Ct,{type:"sine",f:330,f1:90,t:i,dur:.32,vol:.4,vib:30,vibF:18}),ke(Ct,{t:i,dur:.12,vol:.3,type:"lowpass",f:700})},squeeze(i){Gt(Ct,{type:"sine",f:700,f1:1500,t:i,dur:.18,vol:.18,vib:80,vibF:30,curve:"lin"}),Gt(Ct,{type:"sine",f:1500,f1:650,t:i+.18,dur:.2,vol:.16,vib:80,vibF:30,curve:"lin"})},whoosh(i){ke(Ct,{t:i,dur:.35,vol:.25,f:400,f1:2400,q:1.2,a:.08})},jump(i){Gt(Ct,{type:"square",f:240,f1:760,t:i,dur:.18,vol:.1,lp:2400}),ke(Ct,{t:i,dur:.2,vol:.15,f:800,f1:3e3,q:1})},land(i){ke(Ct,{t:i,dur:.18,vol:.35,type:"lowpass",f:500}),Gt(Ct,{type:"sine",f:140,f1:50,t:i,dur:.18,vol:.35})},power(i){[0,4,7,12,16,19,24].forEach((t,e)=>Gt(Ct,{type:"square",f:ze(64+t),t:i+e*.045,dur:.12,vol:.07,lp:3200}))},fever(i){Gt(Ct,{type:"sawtooth",f:200,f1:1600,t:i,dur:.9,vol:.12,lp:3e3,curve:"exp"}),ke(Ct,{t:i,dur:.9,vol:.18,f:300,f1:6e3,q:1.5,a:.5}),[0,7,12,19,24].forEach((t,e)=>Gt(Ct,{type:"triangle",f:ze(72+t),t:i+.7+e*.05,dur:.3,vol:.12}))},tick(i,t=0){Gt(Ct,{type:"square",f:1800*Math.pow(2,t/12),t:i,dur:.025,vol:.06,lp:5e3})},multi(i,t=0){let e=Math.pow(2,t/12);Gt(Ct,{type:"triangle",f:523*e,t:i,dur:.12,vol:.18}),Gt(Ct,{type:"square",f:1046*e,t:i,dur:.08,vol:.05,lp:3e3})},win(i){[60,64,67,72,76,79,84].forEach((e,n)=>Gt(Ct,{type:"square",f:ze(e),t:i+n*.07,dur:.16,vol:.07,lp:3500})),[72,76,79,84].forEach(e=>Gt(Ct,{type:"triangle",f:ze(e),t:i+.5,dur:.9,vol:.1,decay:!1})),ke(Ct,{t:i+.5,dur:.8,vol:.12,type:"highpass",f:6e3})},lose(i){[67,66,65].forEach((t,e)=>Gt(Ct,{type:"sawtooth",f:ze(t-12),t:i+e*.28,dur:.26,vol:.12,lp:1100,decay:!1})),Gt(Ct,{type:"sawtooth",f:ze(52),f1:ze(50),t:i+.84,dur:.7,vol:.12,lp:900,vib:6,vibF:5,decay:!1})},click(i){Gt(Ct,{type:"sine",f:520,f1:980,t:i,dur:.06,vol:.22})},back(i){Gt(Ct,{type:"sine",f:760,f1:420,t:i,dur:.07,vol:.18})},buy(i){Gt(Ct,{type:"triangle",f:1568,t:i,dur:.1,vol:.18}),Gt(Ct,{type:"triangle",f:2093,t:i+.08,dur:.3,vol:.18}),ke(Ct,{t:i+.05,dur:.35,vol:.1,type:"highpass",f:7e3})},stamp(i){Gt(Ct,{type:"sine",f:160,f1:45,t:i,dur:.3,vol:.55}),ke(Ct,{t:i,dur:.15,vol:.4,f:1500,q:.7})},tap(i,t=0){Gt(Ct,{type:"sine",f:180*Math.pow(2,t/12),f1:60,t:i,dur:.14,vol:.45}),ke(Ct,{t:i,dur:.07,vol:.25,f:1200,q:1})},splash(i){ke(Ct,{t:i,dur:.9,vol:.45,type:"lowpass",f:3e3,f1:300,a:.01}),ke(Ct,{t:i+.05,dur:.6,vol:.2,type:"highpass",f:3e3})},gift(i){ke(Ct,{t:i,dur:.4,vol:.2,f:500,f1:5e3,q:1}),[0,4,7,11,14,19,24].forEach((t,e)=>Gt(Ct,{type:"triangle",f:ze(76+t),t:i+.25+e*.05,dur:.25,vol:.12}))},star(i,t=0){Gt(Ct,{type:"triangle",f:ze(79+t*4),t:i,dur:.35,vol:.2}),Gt(Ct,{type:"sine",f:ze(91+t*4),t:i+.02,dur:.3,vol:.08})},pop(i){Gt(Ct,{type:"sine",f:300,f1:1200,t:i,dur:.05,vol:.25})},sweat(i){Gt(Ct,{type:"sine",f:1200,f1:600,t:i,dur:.05,vol:.06})},burp(i){Gt(Ct,{type:"sawtooth",f:110,f1:80,t:i,dur:.35,vol:.2,lp:500,vib:20,vibF:25})}},Ef={menu:{bpm:96,chords:[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],roots:[48,43,45,41],drums:"soft",lead:!1},run:{bpm:118,chords:[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],roots:[48,43,45,41],drums:"full",lead:!0},boss:{bpm:138,chords:[[57,60,64],[53,57,60],[55,59,62],[52,56,59]],roots:[45,41,43,40],drums:"boss",lead:!1}},Sf=[[0,76,2],[2,79,2],[4,81,1],[5,79,1],[6,76,2],[10,74,1],[11,76,1],[12,79,3],[16,79,2],[18,81,1],[19,79,1],[20,74,2],[24,71,2],[26,74,2],[28,79,4],[32,81,2],[34,84,2],[36,83,1],[37,81,1],[38,79,2],[42,76,1],[43,79,1],[44,81,3],[48,77,2],[50,76,1],[51,74,1],[52,72,2],[56,74,2],[58,76,2],[60,72,4]],Tf=[0,0,12,0,3,0,7,0,0,0,12,0,5,3,7,10],Pe=null;function ro(i,t=1){Gt(ln,{type:"sine",f:150,f1:42,t:i,dur:.28,vol:.9*t})}function Vh(i,t=1){for(let e=0;e<3;e++)ke(ln,{t:i+e*.012,dur:.06+(e===2?.08:0),vol:.32*t,f:1400,q:1.2})}function Va(i,t=1,e=!1){ke(ln,{t:i,dur:e?.12:.035,vol:.16*t,type:"highpass",f:7500})}function Ga(i,t,e,n=1){Gt(ln,{type:"triangle",f:ze(t),t:i,dur:e,vol:.42*n,a:.006}),Gt(ln,{type:"square",f:ze(t),t:i,dur:e*.8,vol:.05*n,lp:600})}function oo(i,t,e=1){Gt(ln,{type:"triangle",f:ze(t),t:i,dur:.32,vol:.13*e}),Gt(ln,{type:"sine",f:ze(t+12),t:i,dur:.12,vol:.06*e})}function Af(i,t,e,n=1){Gt(ln,{type:"square",f:ze(t),t:i,dur:e,vol:.06*n,lp:2600,a:.01,decay:!1,vib:3,vibF:5.5}),Gt(ln,{type:"triangle",f:ze(t),t:i,dur:e,vol:.09*n,a:.01,decay:!1,detune:7})}function Rf(){if(!Pe||!se)return;let i=Ef[Pe.track],t=60/i.bpm/4/Pe.rate;for(;Pe.next<se.currentTime+.14;){let e=Pe.next,n=Pe.step%64,s=Math.floor(n/16),r=n%16,o=Math.floor(Pe.step/64),a=i.chords[s],l=i.roots[s],c=r%2===1?t*.12:0,h=e+c;if(i.drums==="full"){if(r%4===0&&ro(h),(r===4||r===12)&&Vh(h,.9),r%2===1&&Va(h,r%4===3?.9:.5,r===14),[0,3,6,8,11,14].includes(r)&&Ga(h,l+(r===6||r===14?7:r===8?12:0),t*1.6),[2,5,10,13].includes(r)&&a.forEach(d=>oo(h,d+12,.8)),i.lead&&(o%4===1||o%4===2||Pe.fever))for(let d of Sf)d[0]===n&&Af(h,d[1]+(o%4===2,0),d[2]*t*.95,Pe.fever?1.1:1);else r%2===0&&oo(h,a[r/2%3]+24,.45);Pe.fever&&r%2===0&&oo(h,a[r/2%3]+24,.6)}else i.drums==="soft"?(r===0&&ro(h,.45),r===8&&ro(h,.3),r%4===2&&Va(h,.35),[0,6,10].includes(r)&&Ga(h,l,t*3,.7),r%2===0&&oo(h,a[r/2%3]+12+(r>=8?12:0),.7)):i.drums==="boss"&&(r%4===0&&ro(h,1),(r===4||r===12)&&Vh(h,1),r%2===1&&Va(h,.6),Ga(h,l+Tf[r],t*.9,.9),(r===0||r===10)&&a.forEach(d=>Gt(ln,{type:"sawtooth",f:ze(d+12),t:h,dur:t*3,vol:.035,lp:1800})));Pe.step++,Pe.next+=t}}var X={unlock(){let i=bf();i&&i.state!=="running"&&!Ya&&i.resume().catch(()=>{})},get ready(){return!!se},setPrefs(i,t,e=!0){Gh=i,$a=t,zh=e,xr()},setPlatformMute(i){Xa=!!i,xr()},setAdMute(i){qa=!!i,xr()},setHidden(i){Ya=i,se&&(i?se.suspend().catch(()=>{}):se.resume().catch(()=>{}),xr(!0))},play(i,t=0,e=0){if(!se||!Hh[i]||!$a||Xa||qa||se.state!=="running")return;let n=se.currentTime;Ha[i]&&n-Ha[i]<.025&&!e||(Ha[i]=n,Hh[i](n+.005+e,t))},music(i){if(!se){this._pending=i;return}Pe&&Pe.track===i||(Pe?(Pe.track=i,Pe.step=0,Pe.next=Math.max(Pe.next,se.currentTime+.05)):(Pe={track:i,step:0,next:se.currentTime+.05,rate:1,fever:!1},this._timer=setInterval(Rf,30)))},startPending(){if(this._pending&&se){let i=this._pending;this._pending=null,this.music(i)}},setFever(i){Pe&&(Pe.fever=i,Pe.rate=i?1.08:1)},vibrate(i){if(zh)try{navigator.vibrate&&navigator.vibrate(i)}catch{}}};var Kc="170";var Cf=0,Wh=1,If=2;var ld=1,Jc=2,ai=3,Xn=0,Je=1,un=2,Di=0,Us=1,$h=2,Xh=3,qh=4,Pf=5,Ki=100,Lf=101,Df=102,Uf=103,Nf=104,kf=200,Ff=201,Of=202,Bf=203,Cl=204,Il=205,zf=206,Hf=207,Vf=208,Gf=209,Wf=210,$f=211,Xf=212,qf=213,Yf=214,Pl=0,Ll=1,Dl=2,Os=3,Ul=4,Nl=5,kl=6,Fl=7,cd=0,Zf=1,Kf=2,$n=0,Jf=1,jf=2,Qf=3,tp=4,ep=5,np=6,ip=7,Yh="attached",sp="detached",hd=300,Bs=301,zs=302,Ol=303,Bl=304,ma=306,Ui=1e3,Qi=1001,zl=1002,qe=1003,rp=1004;var ao=1005;var Wn=1006,Za=1007;var ts=1008;var ui=1009,ud=1010,dd=1011,Lr=1012,jc=1013,es=1014,On=1015,Xr=1016,Qc=1017,th=1018,Hs=1020,fd=35902,pd=1021,md=1022,Sn=1023,gd=1024,xd=1025,Ns=1026,Vs=1027,qr=1028,eh=1029,yd=1030,nh=1031;var ih=1033,Fo=33776,Oo=33777,Bo=33778,zo=33779,Hl=35840,Vl=35841,Gl=35842,Wl=35843,$l=36196,Xl=37492,ql=37496,Yl=37808,Zl=37809,Kl=37810,Jl=37811,jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,Ho=36492,lc=36494,cc=36495,vd=36283,hc=36284,uc=36285,dc=36286;var Vo=2300,fc=2301,Ka=2302,Zh=2400,Kh=2401,Jh=2402;var op=3200,ap=3201;var sh=0,lp=1,Li="",Le="srgb",tr="srgb-linear",ga="linear",ye="srgb";var gs=7680;var jh=519,cp=512,hp=513,up=514,_d=515,dp=516,fp=517,pp=518,mp=519,Qh=35044,Md=35048;var tu="300 es",ci=2e3,Go=2001,Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Tr=Math.PI/180,Dr=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function gp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xp(i,t,e){return i!==t?(e-i)/(t-i):0}function Ar(i,t,e){return(1-e)*i+e*t}function yp(i,t,e,n){return Ar(i,t,1-Math.exp(-e*n))}function vp(i,t=1){return t-Math.abs(rh(i,t*2)-t)}function _p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Mp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wp(i,t){return i+Math.random()*(t-i)}function Ep(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(eu=i);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tp(i){return i*Tr}function Ap(i){return i*Dr}function Rp(i){return(i&i-1)===0&&i!==0}function Cp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yr={DEG2RAD:Tr,RAD2DEG:Dr,generateUUID:ki,clamp:Xe,euclideanModulo:rh,mapLinear:gp,inverseLerp:xp,lerp:Ar,damp:yp,pingpong:vp,smoothstep:_p,smootherstep:Mp,randInt:bp,randFloat:wp,randFloatSpread:Ep,seededRandom:Sp,degToRad:Tp,radToDeg:Ap,isPowerOfTwo:Rp,ceilPowerOfTwo:Cp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Pp,normalize:cn,denormalize:Ps},at=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],_=s[0],g=s[3],m=s[6],x=s[1],b=s[4],M=s[7],I=s[2],A=s[5],E=s[8];return r[0]=o*_+a*x+l*I,r[3]=o*g+a*b+l*A,r[6]=o*m+a*M+l*E,r[1]=c*_+h*x+d*I,r[4]=c*g+h*b+d*A,r[7]=c*m+h*M+d*E,r[2]=f*_+u*x+p*I,r[5]=f*g+u*b+p*A,r[8]=f*m+u*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,p=e*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ja.makeScale(t,e)),this}rotate(t){return this.premultiply(Ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new jt;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){let i=Wo("canvas");return i.style.display="block",i}var nu={};function Er(i){i in nu||(nu[i]=!0,console.warn(i))}function Dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Up(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Np(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ce={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var iu=[.64,.33,.3,.6,.15,.06],su=[.2126,.7152,.0722],ru=[.3127,.329],ou=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[tr]:{primaries:iu,whitePoint:ru,transfer:ga,toXYZ:ou,fromXYZ:au,luminanceCoefficients:su,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:iu,whitePoint:ru,transfer:ye,toXYZ:ou,fromXYZ:au,luminanceCoefficients:su,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});var xs,pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=Wo("canvas")),xs.width=t.width,xs.height=t.height;let n=xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ja(s[o].image)):r.push(ja(s[o]))}else r=ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ja(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fp=0,pn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=Wn,o=ts,a=Sn,l=ui,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ki(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=hd;pn.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(u+1)/2,I=(m+1)/2,A=(h+f)/4,E=(d+_)/4,R=(p+g)/4;return b>M&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=E/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=E/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=p,t[e+3]=_;return}if(d!==_||l!==f||c!==u||h!==p){let g=1-a,m=l*f+c*u+h*p+d*_,x=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let I=Math.sqrt(b),A=Math.atan2(I,m*x);g=Math.sin(g*A)/I,a=Math.sin(a*A)/I}let M=a*x;if(l=l*g+f*M,c=c*g+u*M,h=h*g+p*M,d=d*g+_*M,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-a*u,t[e+2]=c*p+h*u+a*f-l*d,t[e+3]=h*p-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new P,lu=new Ye,qn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),co.subVectors(this.max,yr),ys.subVectors(t.a,yr),vs.subVectors(t.b,yr),_s.subVectors(t.c,yr),Ti.subVectors(vs,ys),Ai.subVectors(_s,vs),Gi.subVectors(ys,_s);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Gi.z,Gi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Gi.z,0,-Gi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Gi.y,Gi.x,0];return!tl(e,ys,vs,_s,co)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,ys,vs,_s,co))?!1:(ho.crossVectors(Ti,Ai),e=[ho.x,ho.y,ho.z],tl(e,ys,vs,_s,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new P,new P,new P,new P,new P,new P,new P,new P],Nn=new P,lo=new qn,ys=new P,vs=new P,_s=new P,Ti=new P,Ai=new P,Gi=new P,yr=new P,co=new P,ho=new P,Wi=new P;function tl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Op=new qn,vr=new P,el=new P,Yn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(el)),this.expandByPoint(vr.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new P,nl=new P,uo=new P,Ri=new P,il=new P,fo=new P,sl=new P,Ur=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nl.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(nl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(uo),a=Ri.dot(this.direction),l=-Ri.dot(uo),c=Ri.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nl).addScaledVector(uo,f),u}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){il.subVectors(e,t),fo.subVectors(n,t),sl.crossVectors(il,fo);let o=this.direction.dot(sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(fo.crossVectors(Ri,fo));if(l<0)return null;let c=a*this.direction.dot(il.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,p,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,p,_,g)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,_=c*d;e[0]=f+_*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,zp)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ci.crossVectors(n,yn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ci.crossVectors(n,yn)),Ci.normalize(),po.crossVectors(yn,Ci),s[0]=Ci.x,s[4]=po.x,s[8]=yn.x,s[1]=Ci.y,s[5]=po.y,s[9]=yn.y,s[2]=Ci.z,s[6]=po.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],_=n[6],g=n[10],m=n[14],x=n[3],b=n[7],M=n[11],I=n[15],A=s[0],E=s[4],R=s[8],y=s[12],v=s[1],S=s[5],D=s[9],U=s[13],O=s[2],$=s[6],H=s[10],tt=s[14],G=s[3],lt=s[7],mt=s[11],j=s[15];return r[0]=o*A+a*v+l*O+c*G,r[4]=o*E+a*S+l*$+c*lt,r[8]=o*R+a*D+l*H+c*mt,r[12]=o*y+a*U+l*tt+c*j,r[1]=h*A+d*v+f*O+u*G,r[5]=h*E+d*S+f*$+u*lt,r[9]=h*R+d*D+f*H+u*mt,r[13]=h*y+d*U+f*tt+u*j,r[2]=p*A+_*v+g*O+m*G,r[6]=p*E+_*S+g*$+m*lt,r[10]=p*R+_*D+g*H+m*mt,r[14]=p*y+_*U+g*tt+m*j,r[3]=x*A+b*v+M*O+I*G,r[7]=x*E+b*S+M*$+I*lt,r[11]=x*R+b*D+M*H+I*mt,r[15]=x*y+b*U+M*tt+I*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*u-n*l*u)+_*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+g*(+e*c*d-e*a*u-r*o*d+n*o*u+r*a*h-n*c*h)+m*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],_=t[13],g=t[14],m=t[15],x=d*g*c-_*f*c+_*l*u-a*g*u-d*l*m+a*f*m,b=p*f*c-h*g*c-p*l*u+o*g*u+h*l*m-o*f*m,M=h*_*c-p*d*c+p*a*u-o*_*u-h*a*m+o*d*m,I=p*d*l-h*_*l-p*a*f+o*_*f+h*a*g-o*d*g,A=e*x+n*b+s*M+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=x*E,t[1]=(_*f*r-d*g*r-_*s*u+n*g*u+d*s*m-n*f*m)*E,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*m+n*l*m)*E,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*u-n*l*u)*E,t[4]=b*E,t[5]=(h*g*r-p*f*r+p*s*u-e*g*u-h*s*m+e*f*m)*E,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*E,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*E,t[8]=M*E,t[9]=(p*d*r-h*_*r-p*n*u+e*_*u+h*n*m-e*d*m)*E,t[10]=(o*_*r-p*a*r+p*n*c-e*_*c-o*n*m+e*a*m)*E,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*u-e*a*u)*E,t[12]=I*E,t[13]=(h*_*s-p*d*s+p*n*f-e*_*f-h*n*g+e*d*g)*E,t[14]=(p*a*s-o*_*s-p*n*l+e*_*l+o*n*g-e*a*g)*E,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,p=r*d,_=o*h,g=o*d,m=a*d,x=l*c,b=l*h,M=l*d,I=n.x,A=n.y,E=n.z;return s[0]=(1-(_+m))*I,s[1]=(u+M)*I,s[2]=(p-b)*I,s[3]=0,s[4]=(u-M)*A,s[5]=(1-(f+m))*A,s[6]=(g+x)*A,s[7]=0,s[8]=(p+b)*E,s[9]=(g-x)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let c=1/r,h=1/o,d=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),u,p;if(a===ci)u=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Go)u=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*c,u=(n+s)*h,p,_;if(a===ci)p=(o+r)*d,_=-2*d;else if(a===Go)p=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new P,kn=new Zt,Bp=new P(0,0,0),zp=new P(1,1,1),Ci=new P,po=new P,yn=new P,cu=new Zt,hu=new Ye,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,uu=new P,bs=new Ye,si=new Zt,mo=new P,_r=new P,Vp=new P,Gp=new Ye,du=new P(1,0,0),fu=new P(0,1,0),pu=new P(0,0,1),mu={type:"added"},Wp={type:"removed"},ws={type:"childadded",child:null},rl={type:"childremoved",child:null},je=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new rn,n=new Ye,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new jt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(_r,mo,this.up):si.lookAt(mo,_r,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(si),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new P(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new P,ri=new P,ol=new P,oi=new P,Es=new P,Ss=new P,gu=new P,al=new P,ll=new P,cl=new P,hl=new Ae,ul=new Ae,dl=new Ae,Ji=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ri.subVectors(n,e),ol.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ri),l=Fn.dot(ol),c=ri.dot(ri),h=ri.dot(ol),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hl,r.x),o.addScaledVector(ul,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ri.subVectors(t,e),Fn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Fn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),Ss.subVectors(r,n),al.subVectors(t,n);let l=Es.dot(al),c=Ss.dot(al);if(l<=0&&c<=0)return e.copy(n);ll.subVectors(t,s);let h=Es.dot(ll),d=Ss.dot(ll);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Es,o);cl.subVectors(t,r);let u=Es.dot(cl),p=Ss.dot(cl);if(p>=0&&u<=p)return e.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ss,a);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return gu.subVectors(r,s),a=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(gu,a);let m=1/(g+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(Es,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},go={h:0,s:0,l:0};function fl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=rh(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ce.fromWorkingColorSpace(sn.copy(this),t),Math.round(Xe(sn.r*255,0,255))*65536+Math.round(Xe(sn.g*255,0,255))*256+Math.round(Xe(sn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Le){ce.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(go);let n=Ar(Ii.h,go.h,e),s=Ar(Ii.s,go.s,e),r=Ar(Ii.l,go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new xt;xt.NAMES=wd;var $p=0,fi=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ki(),this.name="",this.blending=Us,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Il,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cl&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Me=class extends fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new P,xo=new at,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qh&&(t.usage=this.usage),t}};var Gs=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yo=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xp=0,En=new Zt,pl=new je,Ts=new P,vn=new qn,Mr=new qn,$e=new P,ve=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?Yo:Gs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(vn.min,Mr.min),vn.expandByPoint($e),$e.addVectors(vn.max,Mr.max),vn.expandByPoint($e)):(vn.expandByPoint(Mr.min),vn.expandByPoint(Mr.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),$e.add(Ts)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let c=new P,h=new P,d=new P,f=new at,u=new at,p=new at,_=new P,g=new P;function m(R,y,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,R),u.fromBufferAttribute(r,y),p.fromBufferAttribute(r,v),h.sub(c),d.sub(c),u.sub(f),p.sub(f);let S=1/(u.x*p.y-p.x*u.y);isFinite(S)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(S),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(S),a[R].add(_),a[y].add(_),a[v].add(_),l[R].add(g),l[y].add(g),l[v].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,y=x.length;R<y;++R){let v=x[R],S=v.start,D=v.count;for(let U=S,O=S+D;U<O;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new P,M=new P,I=new P,A=new P;function E(R){I.fromBufferAttribute(s,R),A.copy(I);let y=a[R];b.copy(y),b.sub(I.multiplyScalar(I.dot(y))).normalize(),M.crossVectors(A,y);let S=M.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,S)}for(let R=0,y=x.length;R<y;++R){let v=x[R],S=v.start,D=v.count;for(let U=S,O=S+D;U<O;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new _e(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xu=new Zt,$i=new Ur,yo=new Yn,yu=new P,vo=new P,_o=new P,Mo=new P,ml=new P,bo=new P,vu=new P,wo=new P,pt=class extends je{constructor(t=new ve,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ml.fromBufferAttribute(d,t),o?bo.addScaledVector(ml,h):bo.addScaledVector(ml.sub(e),h))}e.add(bo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(yo.containsPoint($i.origin)===!1&&($i.intersectSphere(yo,yu)===null||$i.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(xu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(xu),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=o[g.materialIndex],x=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let M=x,I=b;M<I;M+=3){let A=a.getX(M),E=a.getX(M+1),R=a.getX(M+2);s=Eo(this,m,t,n,c,h,d,A,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let x=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);s=Eo(this,o,t,n,c,h,d,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=o[g.materialIndex],x=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=x,I=b;M<I;M+=3){let A=M,E=M+1,R=M+2;s=Eo(this,m,t,n,c,h,d,A,E,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let x=g,b=g+1,M=g+2;s=Eo(this,o,t,n,c,h,d,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function qp(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xn,a),l===null)return null;wo.copy(a),wo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:i}}function Eo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,vo),i.getVertexPosition(l,_o),i.getVertexPosition(c,Mo);let h=qp(i,t,e,n,vo,_o,Mo,vu);if(h){let d=new P;Ji.getBarycoord(vu,vo,_o,Mo,d),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,d,new at)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,d,new at)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Ji.getNormal(vo,_o,Mo,f.normal),h.face=f,h.barycoord=d}return h}var de=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function p(_,g,m,x,b,M,I,A,E,R,y){let v=M/E,S=I/R,D=M/2,U=I/2,O=A/2,$=E+1,H=R+1,tt=0,G=0,lt=new P;for(let mt=0;mt<H;mt++){let j=mt*S-U;for(let bt=0;bt<$;bt++){let $t=bt*v-D;lt[_]=$t*x,lt[g]=j*b,lt[m]=O,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[g]=0,lt[m]=A>0?1:-1,h.push(lt.x,lt.y,lt.z),d.push(bt/E),d.push(1-mt/R),tt+=1}}for(let mt=0;mt<R;mt++)for(let j=0;j<E;j++){let bt=f+j+$*mt,$t=f+j+$*(mt+1),q=f+(j+1)+$*(mt+1),rt=f+(j+1)+$*mt;l.push(bt,$t,rt),l.push($t,q,rt),G+=6}a.addGroup(u,G,y),u+=G,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Ws(i[e]);for(let s in n)t[s]=n[s]}return t}function Yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ed(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Zp={clone:Ws,merge:hn},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new P,_u=new at,Mu=new at,Ke=class extends Zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,_u,Mu),e.subVectors(Mu,_u)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Rs=1,xc=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(As,Rs,t,e);s.layers=this.layers,this.add(s);let r=new Ke(As,Rs,t,e);r.layers=this.layers,this.add(r);let o=new Ke(As,Rs,t,e);o.layers=this.layers,this.add(o);let a=new Ke(As,Rs,t,e);a.layers=this.layers,this.add(a);let l=new Ke(As,Rs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(As,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ko=class extends pn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yc=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new de(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Di});r.uniforms.tEquirect.value=e;let o=new pt(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=Wn),new xc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gl=new P,jp=new P,Qp=new jt,li=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Yn,So=new P,Nr=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],u=s[8],p=s[9],_=s[10],g=s[11],m=s[12],x=s[13],b=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,g-u,M-m).normalize(),n[1].setComponents(l+r,f+c,g+u,M+m).normalize(),n[2].setComponents(l+o,f+h,g+p,M+x).normalize(),n[3].setComponents(l-o,f-h,g-p,M-x).normalize(),n[4].setComponents(l-a,f-d,g-_,M-b).normalize(),e===ci)n[5].setComponents(l+a,f+d,g+_,M+b).normalize();else if(e===Go)n[5].setComponents(a,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],_=d[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let _=d[u];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qe=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let x=m*f-o;for(let b=0;b<c;b++){let M=b*d-r;p.push(M,-x,0),_.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let b=x+c*m,M=x+c*(m+1),I=x+1+c*(m+1),A=x+1+c*m;u.push(b,M,A),u.push(M,I,A)}this.setIndex(u),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Em=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,t0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,h0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,B0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ag=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ig=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:om,aomap_fragment:am,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:dm,bsdfs:fm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:vm,color_fragment:_m,color_pars_fragment:Mm,color_pars_vertex:bm,color_vertex:wm,common:Em,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Am,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Im,colorspace_fragment:Pm,colorspace_pars_fragment:Lm,envmap_fragment:Dm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Nm,envmap_pars_vertex:km,envmap_physical_pars_fragment:qm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:zm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:$m,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:Zm,lights_phong_fragment:Km,lights_phong_pars_fragment:Jm,lights_physical_fragment:jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:t0,lights_fragment_maps:e0,lights_fragment_end:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:o0,map_fragment:a0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:d0,morphinstance_vertex:f0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:x0,normal_fragment_begin:y0,normal_fragment_maps:v0,normal_pars_fragment:_0,normal_pars_vertex:M0,normal_vertex:b0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:A0,opaque_fragment:R0,packing:C0,premultiplied_alpha_fragment:I0,project_vertex:P0,dithering_fragment:L0,dithering_pars_fragment:D0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:F0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:z0,skinning_pars_vertex:H0,skinning_vertex:V0,skinnormal_vertex:G0,specularmap_fragment:W0,specularmap_pars_fragment:$0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:Z0,uv_pars_fragment:K0,uv_pars_vertex:J0,uv_vertex:j0,worldpos_vertex:Q0,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:og,depth_frag:ag,distanceRGBA_vert:lg,distanceRGBA_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:xg,meshmatcap_vert:yg,meshmatcap_frag:vg,meshnormal_vert:_g,meshnormal_frag:Mg,meshphong_vert:bg,meshphong_frag:wg,meshphysical_vert:Eg,meshphysical_frag:Sg,meshtoon_vert:Tg,meshtoon_frag:Ag,points_vert:Rg,points_frag:Cg,shadow_vert:Ig,shadow_frag:Pg,sprite_vert:Lg,sprite_frag:Dg},gt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Gn={basic:{uniforms:hn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:hn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new xt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:hn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:hn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:hn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new xt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:hn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:hn([gt.points,gt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:hn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:hn([gt.common,gt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:hn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:hn([gt.sprite,gt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:hn([gt.common,gt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:hn([gt.lights,gt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Gn.physical={uniforms:hn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var To={r:0,b:0,g:0},qi=new rn,Ug=new Zt;function Ng(i,t,e,n,s,r,o){let a=new xt(0),l=r===!0?0:1,c,h,d=null,f=0,u=null;function p(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?e:t).get(b)),b}function _(x){let b=!1,M=p(x);M===null?m(a,l):M&&M.isColor&&(m(M,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,b){let M=p(b);M&&(M.isCubeTexture||M.mapping===ma)?(h===void 0&&(h=new pt(new de(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Ws(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(b.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(qi)),h.material.toneMapped=ce.getTransfer(M.colorSpace)!==ye,(d!==M||f!==M.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,u=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new pt(new Qe(2,2),new mn({name:"BackgroundMaterial",uniforms:Ws(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ce.getTransfer(M.colorSpace)!==ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,b){x.getRGB(To,Ed(i)),n.buffers.color.setClear(To.r,To.g,To.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:_,addToRenderList:g}}function kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,S,D,U,O){let $=!1,H=d(U,D,S);r!==H&&(r=H,c(r.object)),$=u(v,U,D,O),$&&p(v,U,D,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(v,S,D,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,S,D){let U=D.wireframe===!0,O=n[v.id];O===void 0&&(O={},n[v.id]=O);let $=O[S.id];$===void 0&&($={},O[S.id]=$);let H=$[U];return H===void 0&&(H=f(l()),$[U]=H),H}function f(v){let S=[],D=[],U=[];for(let O=0;O<e;O++)S[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:D,attributeDivisors:U,object:v,attributes:{},index:null}}function u(v,S,D,U){let O=r.attributes,$=S.attributes,H=0,tt=D.getAttributes();for(let G in tt)if(tt[G].location>=0){let mt=O[G],j=$[G];if(j===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),mt===void 0||mt.attribute!==j||j&&mt.data!==j.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function p(v,S,D,U){let O={},$=S.attributes,H=0,tt=D.getAttributes();for(let G in tt)if(tt[G].location>=0){let mt=$[G];mt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(mt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(mt=v.instanceColor));let j={};j.attribute=mt,mt&&mt.data&&(j.data=mt.data),O[G]=j,H++}r.attributes=O,r.attributesNum=H,r.index=U}function _(){let v=r.newAttributes;for(let S=0,D=v.length;S<D;S++)v[S]=0}function g(v){m(v,0)}function m(v,S){let D=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;D[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),O[v]!==S&&(i.vertexAttribDivisor(v,S),O[v]=S)}function x(){let v=r.newAttributes,S=r.enabledAttributes;for(let D=0,U=S.length;D<U;D++)S[D]!==v[D]&&(i.disableVertexAttribArray(D),S[D]=0)}function b(v,S,D,U,O,$,H){H===!0?i.vertexAttribIPointer(v,S,D,O,$):i.vertexAttribPointer(v,S,D,U,O,$)}function M(v,S,D,U){_();let O=U.attributes,$=D.getAttributes(),H=S.defaultAttributeValues;for(let tt in $){let G=$[tt];if(G.location>=0){let lt=O[tt];if(lt===void 0&&(tt==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),tt==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),lt!==void 0){let mt=lt.normalized,j=lt.itemSize,bt=t.get(lt);if(bt===void 0)continue;let $t=bt.buffer,q=bt.type,rt=bt.bytesPerElement,It=q===i.INT||q===i.UNSIGNED_INT||lt.gpuType===jc;if(lt.isInterleavedBufferAttribute){let ct=lt.data,Ot=ct.stride,Xt=lt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ht=0;Ht<G.locationSize;Ht++)m(G.location+Ht,ct.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)g(G.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Ht=0;Ht<G.locationSize;Ht++)b(G.location+Ht,j/G.locationSize,q,mt,Ot*rt,(Xt+j/G.locationSize*Ht)*rt,It)}else{if(lt.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct,lt.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ct=0;ct<G.locationSize;ct++)g(G.location+ct);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let ct=0;ct<G.locationSize;ct++)b(G.location+ct,j/G.locationSize,q,mt,j*rt,j/G.locationSize*ct*rt,It)}}else if(H!==void 0){let mt=H[tt];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(G.location,mt);break;case 3:i.vertexAttrib3fv(G.location,mt);break;case 4:i.vertexAttrib4fv(G.location,mt);break;default:i.vertexAttrib1fv(G.location,mt)}}}}x()}function I(){R();for(let v in n){let S=n[v];for(let D in S){let U=S[D];for(let O in U)h(U[O].object),delete U[O];delete S[D]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let S=n[v.id];for(let D in S){let U=S[D];for(let O in U)h(U[O].object),delete U[O];delete S[D]}delete n[v.id]}function E(v){for(let S in n){let D=n[S];if(D[v.id]===void 0)continue;let U=D[v.id];for(let O in U)h(U[O].object),delete U[O];delete D[v.id]}}function R(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Fg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let p=0;p<d;p++)u+=h[p];e.update(u,n,1)}function l(c,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_]*f[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Sn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ui&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==On&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:I,maxSamples:A}}function Bg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new li,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,b=x*4,M=m.clippingState||null;l.value=M,M=h(p,f,b,u);for(let I=0;I!==b;++I)M[I]=e[I];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=u+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=u;b!==_;++b,M+=4)o.copy(d[b]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function zg(i){let t=new WeakMap;function e(o,a){return a===Ol?o.mapping=Bs:a===Bl&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===Bl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new yc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Jo=class extends Zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ls=4,bu=[.125,.215,.35,.446,.526,.582],ji=20,xl=new Jo,wu=new xt,yl=null,vl=0,_l=0,Ml=!1,Zi=(1+Math.sqrt(5))/2,Cs=1/Zi,Eu=[new P(-Zi,Cs,0),new P(Zi,Cs,0),new P(-Cs,0,Zi),new P(Cs,0,Zi),new P(0,Zi,-Cs),new P(0,Zi,Cs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yl,vl,_l),this._renderer.xr.enabled=Ml,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Xr,format:Sn,colorSpace:tr,depthBuffer:!1},s=Su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(r)),this._blurMaterial=Vg(r,t,e)}return s}_compileMaterial(t){let e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,xl)}_sceneToCubeUV(t,e,n,s){let a=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(wu),h.toneMapping=$n,h.autoClear=!1;let u=new Me({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),p=new pt(new de,u),_=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,_=!0):(u.color.copy(wu),_=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):x===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let b=this._cubeSize;Ao(s,x*b,m>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Bs||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ao(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eu[(s-r-1)%Eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new pt(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ji-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):ji;g>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);let m=[],x=0;for(let E=0;E<ji;++E){let R=E/_,y=Math.exp(-R*R/2);m.push(y),E===0?x+=y:E<g&&(x+=2*y)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;let M=this._sizeLods[s],I=3*M*(s>b-Ls?s-b+Ls:0),A=4*(this._cubeSize-M);Ao(e,I,A,3*M,2*M),l.setRenderTarget(e),l.render(d,xl)}};function Hg(i){let t=[],e=[],n=[],s=i,r=i-Ls+1+bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ls?l=bu[o-i+Ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,p=6,_=3,g=2,m=1,x=new Float32Array(_*p*u),b=new Float32Array(g*p*u),M=new Float32Array(m*p*u);for(let A=0;A<u;A++){let E=A%3*2/3-1,R=A>2?0:-1,y=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(y,_*p*A),b.set(f,g*p*A);let v=[A,A,A,A,A,A];M.set(v,m*p*A)}let I=new ve;I.setAttribute("position",new _e(x,_)),I.setAttribute("uv",new _e(b,g)),I.setAttribute("faceIndex",new _e(M,m)),t.push(I),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Su(i,t,e){let n=new di(i,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vg(i,t,e){let n=new Float32Array(ji),s=new P(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Tu(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Au(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function oh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ol||l===Bl,h=l===Bs||l===zs;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new jo(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new jo(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $g(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let _=f.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let p in u){let _=u[p];for(let g=0,m=_.length;g<m;g++)t.update(_[g],i.ARRAY_BUFFER)}}function c(d){let f=[],u=d.index,p=d.attributes.position,_=0;if(u!==null){let x=u.array;_=u.version;for(let b=0,M=x.length;b<M;b+=3){let I=x[b+0],A=x[b+1],E=x[b+2];f.push(I,A,A,E,E,I)}}else if(p!==void 0){let x=p.array;_=p.version;for(let b=0,M=x.length/3-1;b<M;b+=3){let I=b+0,A=b+1,E=b+2;f.push(I,A,A,E,E,I)}}else return;let g=new(bd(f)?Yo:Gs)(f,1);g.version=_;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Xg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,n,1)}function d(f,u,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,u[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,p);let m=0;for(let x=0;x<p;x++)m+=u[x]*_[x];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function qg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*I*4*d),E=new Xo(A,M,I,d);E.type=On,E.needsUpdate=!0;let R=b*4;for(let v=0;v<d;v++){let S=g[v],D=m[v],U=x[v],O=M*I*4*v;for(let $=0;$<S.count;$++){let H=$*R;u===!0&&(s.fromBufferAttribute(S,$),A[O+H+0]=s.x,A[O+H+1]=s.y,A[O+H+2]=s.z,A[O+H+3]=0),p===!0&&(s.fromBufferAttribute(D,$),A[O+H+4]=s.x,A[O+H+5]=s.y,A[O+H+6]=s.z,A[O+H+7]=0),_===!0&&(s.fromBufferAttribute(U,$),A[O+H+8]=s.x,A[O+H+9]=s.y,A[O+H+10]=s.z,A[O+H+11]=U.itemSize===4?s.w:1)}}f={count:d,texture:E,size:new at(M,I)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qo=class extends pn{constructor(t,e,n,s,r,o,a,l,c,h=Ns){if(h!==Ns&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ns&&(n=es),n===void 0&&h===Vs&&(n=Hs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Td=new pn,Ru=new Qo(1,1),Ad=new Xo,Rd=new gc,Cd=new Ko,Cu=[],Iu=[],Pu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=Iu[t];e===void 0&&(e=new Int32Array(t),Iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),Ve(e,n)}}function ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Ve(e,n)}}function nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),Ve(e,n)}}function ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ru.compareFunction=_d,r=Ru):r=Td,e.setTexture2D(t||r,s)}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cd,s)}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function mx(i){switch(i){case 5126:return Kg;case 35664:return Jg;case 35665:return jg;case 35666:return Qg;case 35674:return tx;case 35675:return ex;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(i,t){i.uniform1fv(this.addr,t)}function xx(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function yx(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function vx(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function _x(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mx(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bx(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wx(i,t){i.uniform1iv(this.addr,t)}function Ex(i,t){i.uniform2iv(this.addr,t)}function Sx(i,t){i.uniform3iv(this.addr,t)}function Tx(i,t){i.uniform4iv(this.addr,t)}function Ax(i,t){i.uniform1uiv(this.addr,t)}function Rx(i,t){i.uniform2uiv(this.addr,t)}function Cx(i,t){i.uniform3uiv(this.addr,t)}function Ix(i,t){i.uniform4uiv(this.addr,t)}function Px(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Td,r[o])}function Lx(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rd,r[o])}function Dx(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cd,r[o])}function Ux(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ad,r[o])}function Nx(i){switch(i){case 5126:return gx;case 35664:return xx;case 35665:return yx;case 35666:return vx;case 35674:return _x;case 35675:return Mx;case 35676:return bx;case 5124:case 35670:return wx;case 35667:case 35671:return Ex;case 35668:case 35672:return Sx;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ux}}var vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mx(e.type)}},_c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nx(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function Uu(i,t){i.seq.push(t),i.map[t.id]=t}function kx(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),o=bl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uu(e,c===void 0?new vc(a,i,t):new _c(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Mc(a),Uu(e,d)),e=d}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fx=37297,Ox=0;function Bx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ku=new jt;function zx(i){ce._getMatrix(ku,ce.workingColorSpace,i);let t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case ga:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Bx(i.getShaderSource(t),o)}else return s}function Hx(i,t){let e=zx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vx(i,t){let e;switch(t){case Jf:e="Linear";break;case jf:e="Reinhard";break;case Qf:e="Cineon";break;case tp:e="ACESFilmic";break;case np:e="AgX";break;case ip:e="Neutral";break;case ep:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ro=new P;function Gx(){ce.getLuminanceCoefficients(Ro);let i=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function $x(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Sr(i){return i!==""}function Ou(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(qx,Zx)}var Yx=new Map;function Zx(i,t){let e=te[t];if(e===void 0){let n=Yx.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bc(e)}var Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(i){return i.replace(Kx,Jx)}function Jx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function jx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Qx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case zs:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ty(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function ey(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cd:t="ENVMAP_BLENDING_MULTIPLY";break;case Zf:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function ny(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function iy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jx(e),c=Qx(e),h=ty(e),d=ey(e),f=ny(e),u=Wx(e),p=$x(r),_=s.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sr).join(`
`),m.length>0&&(m+=`
`)):(g=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),m=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?te.tonemapping_pars_fragment:"",e.toneMapping!==$n?Vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Hx("linearToOutputTexel",e.outputColorSpace),Gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=bc(o),o=Ou(o,e),o=Bu(o,e),a=bc(a),a=Ou(a,e),a=Bu(a,e),o=zu(o),a=zu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+g+o,M=x+m+a,I=Nu(s,s.VERTEX_SHADER,b),A=Nu(s,s.FRAGMENT_SHADER,M);s.attachShader(_,I),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(S){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(I).trim(),O=s.getShaderInfoLog(A).trim(),$=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,A);else{let tt=Fu(s,I,"vertex"),G=Fu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+tt+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||O==="")&&(H=!1);H&&(S.diagnostics={runnable:$,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:O,prefix:m}})}s.deleteShader(I),s.deleteShader(A),R=new Fs(s,_),y=Xx(s,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Fx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ox++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=A,this}var sy=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ec(t),e.set(t,n)),n}},Ec=class{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}};function ry(i,t,e,n,s,r,o){let a=new qo,l=new wc,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,v,S,D,U){let O=D.fog,$=U.geometry,H=y.isMeshStandardMaterial?D.environment:null,tt=(y.isMeshStandardMaterial?e:t).get(y.envMap||H),G=tt&&tt.mapping===ma?tt.image.height:null,lt=p[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,j=mt!==void 0?mt.length:0,bt=0;$.morphAttributes.position!==void 0&&(bt=1),$.morphAttributes.normal!==void 0&&(bt=2),$.morphAttributes.color!==void 0&&(bt=3);let $t,q,rt,It;if(lt){let xe=Gn[lt];$t=xe.vertexShader,q=xe.fragmentShader}else $t=y.vertexShader,q=y.fragmentShader,l.update(y),rt=l.getVertexShaderID(y),It=l.getFragmentShaderID(y);let ct=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),Xt=U.isInstancedMesh===!0,Ht=U.isBatchedMesh===!0,le=!!y.map,J=!!y.matcap,st=!!tt,L=!!y.aoMap,Nt=!!y.lightMap,et=!!y.bumpMap,Tt=!!y.normalMap,ut=!!y.displacementMap,Bt=!!y.emissiveMap,Et=!!y.metalnessMap,C=!!y.roughnessMap,w=y.anisotropy>0,B=y.clearcoat>0,Y=y.dispersion>0,Q=y.iridescence>0,Z=y.sheen>0,Pt=y.transmission>0,yt=w&&!!y.anisotropyMap,St=B&&!!y.clearcoatMap,ee=B&&!!y.clearcoatNormalMap,nt=B&&!!y.clearcoatRoughnessMap,At=Q&&!!y.iridescenceMap,zt=Q&&!!y.iridescenceThicknessMap,Wt=Z&&!!y.sheenColorMap,Rt=Z&&!!y.sheenRoughnessMap,re=!!y.specularMap,Qt=!!y.specularColorMap,be=!!y.specularIntensityMap,N=Pt&&!!y.transmissionMap,vt=Pt&&!!y.thicknessMap,W=!!y.gradientMap,K=!!y.alphaMap,wt=y.alphaTest>0,_t=!!y.alphaHash,Kt=!!y.extensions,Ne=$n;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let tn={shaderID:lt,shaderType:y.type,shaderName:y.name,vertexShader:$t,fragmentShader:q,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:It,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Ht,batchingColor:Ht&&U._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&U.instanceColor!==null,instancingMorph:Xt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:tr,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:J,envMap:st,envMapMode:st&&tt.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:Nt,bumpMap:et,normalMap:Tt,displacementMap:f&&ut,emissiveMap:Bt,normalMapObjectSpace:Tt&&y.normalMapType===lp,normalMapTangentSpace:Tt&&y.normalMapType===sh,metalnessMap:Et,roughnessMap:C,anisotropy:w,anisotropyMap:yt,clearcoat:B,clearcoatMap:St,clearcoatNormalMap:ee,clearcoatRoughnessMap:nt,dispersion:Y,iridescence:Q,iridescenceMap:At,iridescenceThicknessMap:zt,sheen:Z,sheenColorMap:Wt,sheenRoughnessMap:Rt,specularMap:re,specularColorMap:Qt,specularIntensityMap:be,transmission:Pt,transmissionMap:N,thicknessMap:vt,gradientMap:W,opaque:y.transparent===!1&&y.blending===Us&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:wt,alphaHash:_t,combine:y.combine,mapUv:le&&_(y.map.channel),aoMapUv:L&&_(y.aoMap.channel),lightMapUv:Nt&&_(y.lightMap.channel),bumpMapUv:et&&_(y.bumpMap.channel),normalMapUv:Tt&&_(y.normalMap.channel),displacementMapUv:ut&&_(y.displacementMap.channel),emissiveMapUv:Bt&&_(y.emissiveMap.channel),metalnessMapUv:Et&&_(y.metalnessMap.channel),roughnessMapUv:C&&_(y.roughnessMap.channel),anisotropyMapUv:yt&&_(y.anisotropyMap.channel),clearcoatMapUv:St&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(y.sheenRoughnessMap.channel),specularMapUv:re&&_(y.specularMap.channel),specularColorMapUv:Qt&&_(y.specularColorMap.channel),specularIntensityMapUv:be&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:vt&&_(y.thicknessMap.channel),alphaMapUv:K&&_(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Tt||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!$.attributes.uv&&(le||K),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ot,skinning:U.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:bt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===ye,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&ce.getTransfer(y.emissiveMap.colorSpace)===ye,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===un,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Kt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&y.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn}function m(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let S in y.defines)v.push(S),v.push(y.defines[S]);return y.isRawShaderMaterial===!1&&(x(v,y),b(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function x(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let v=p[y.type],S;if(v){let D=Gn[v];S=Zp.clone(D.uniforms)}else S=y.uniforms;return S}function I(y,v){let S;for(let D=0,U=h.length;D<U;D++){let O=h[D];if(O.cacheKey===v){S=O,++S.usedTimes;break}}return S===void 0&&(S=new iy(i,v,y,r),h.push(S)),S}function A(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:I,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:R}}function oy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ay(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,u,p,_,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:u,groupOrder:p,renderOrder:d.renderOrder,z:_,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=u,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=_,m.group=g),t++,m}function a(d,f,u,p,_,g){let m=o(d,f,u,p,_,g);u.transmission>0?n.push(m):u.transparent===!0?s.push(m):e.push(m)}function l(d,f,u,p,_,g){let m=o(d,f,u,p,_,g);u.transmission>0?n.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,f){e.length>1&&e.sort(d||ay),n.length>1&&n.sort(f||Vu),s.length>1&&s.sort(f||Vu)}function h(){for(let d=t,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ly(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gu,i.set(n,[o])):s>=r.length?(o=new Gu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new xt};break;case"SpotLight":e={position:new P,direction:new P,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uy=0;function dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fy(i){let t=new cy,e=hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Zt,o=new Zt;function a(c){let h=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,p=0,_=0,g=0,m=0,x=0,b=0,M=0,I=0,A=0,E=0;c.sort(dy);for(let y=0,v=c.length;y<v;y++){let S=c[y],D=S.color,U=S.intensity,O=S.distance,$=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=D.r*U,d+=D.g*U,f+=D.b*U;else if(S.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(S.sh.coefficients[H],U);E++}else if(S.isDirectionalLight){let H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let tt=S.shadow,G=e.get(S);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.directionalShadow[u]=G,n.directionalShadowMap[u]=$,n.directionalShadowMatrix[u]=S.shadow.matrix,x++}n.directional[u]=H,u++}else if(S.isSpotLight){let H=t.get(S);H.position.setFromMatrixPosition(S.matrixWorld),H.color.copy(D).multiplyScalar(U),H.distance=O,H.coneCos=Math.cos(S.angle),H.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),H.decay=S.decay,n.spot[_]=H;let tt=S.shadow;if(S.map&&(n.spotLightMap[I]=S.map,I++,tt.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[_]=tt.matrix,S.castShadow){let G=e.get(S);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=$,M++}_++}else if(S.isRectAreaLight){let H=t.get(S);H.color.copy(D).multiplyScalar(U),H.halfWidth.set(S.width*.5,0,0),H.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=H,g++}else if(S.isPointLight){let H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),H.distance=S.distance,H.decay=S.decay,S.castShadow){let tt=S.shadow,G=e.get(S);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,G.shadowCameraNear=tt.camera.near,G.shadowCameraFar=tt.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=S.shadow.matrix,b++}n.point[p]=H,p++}else if(S.isHemisphereLight){let H=t.get(S);H.skyColor.copy(S.color).multiplyScalar(U),H.groundColor.copy(S.groundColor).multiplyScalar(U),n.hemi[m]=H,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==u||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==x||R.numPointShadows!==b||R.numSpotShadows!==M||R.numSpotMaps!==I||R.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,R.directionalLength=u,R.pointLength=p,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=x,R.numPointShadows=b,R.numSpotShadows=M,R.numSpotMaps=I,R.numLightProbes=E,n.version=uy++)}function l(c,h){let d=0,f=0,u=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let b=c[m];if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isSpotLight){let M=n.spot[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(b.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Wu(i){let t=new fy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function py(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wu(i),t.set(s,[a])):r>=o.length?(a=new Wu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sc=class extends fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tc=class extends fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},my=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xy(i,t,e){let n=new Nr,s=new at,r=new at,o=new Ae,a=new Sc({depthPacking:ap}),l=new Tc,c={},h=e.maxTextureSize,d={[Xn]:Je,[Je]:Xn,[un]:un},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:my,fragmentShader:gy}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let m=this.type;this.render=function(A,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Di),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==ai&&this.type===ai,O=m===ai&&this.type!==ai;for(let $=0,H=A.length;$<H;$++){let tt=A[$],G=tt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let lt=G.getFrameExtents();if(s.multiply(lt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,G.mapSize.y=r.y)),G.map===null||U===!0||O===!0){let j=this.type!==ai?{minFilter:qe,magFilter:qe}:{};G.map!==null&&G.map.dispose(),G.map=new di(s.x,s.y,j),G.map.texture.name=tt.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let mt=G.getViewportCount();for(let j=0;j<mt;j++){let bt=G.getViewport(j);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),D.viewport(o),G.updateMatrices(tt,j),n=G.getFrustum(),M(E,R,G.camera,tt,this.type)}G.isPointLightShadow!==!0&&this.type===ai&&x(G,R),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(y,v,S)};function x(A,E){let R=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,_,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,R,u,_,null)}function b(A,E,R,y){let v=null,S=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)v=S;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=v.uuid,U=E.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let $=O[U];$===void 0&&($=v.clone(),O[U]=$,E.addEventListener("dispose",I)),v=$}if(v.visible=E.visible,v.wireframe=E.wireframe,y===ai?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:d[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=i.properties.get(v);D.light=R}return v}function M(A,E,R,y,v){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===ai)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let U=t.update(A),O=A.material;if(Array.isArray(O)){let $=U.groups;for(let H=0,tt=$.length;H<tt;H++){let G=$[H],lt=O[G.materialIndex];if(lt&&lt.visible){let mt=b(A,lt,y,v);A.onBeforeShadow(i,A,E,R,U,mt,G),i.renderBufferDirect(R,null,U,mt,A,G),A.onAfterShadow(i,A,E,R,U,mt,G)}}}else if(O.visible){let $=b(A,O,y,v);A.onBeforeShadow(i,A,E,R,U,$,null),i.renderBufferDirect(R,null,U,$,A,null),A.onAfterShadow(i,A,E,R,U,$,null)}}let D=A.children;for(let U=0,O=D.length;U<O;U++)M(D[U],E,R,y,v)}function I(A){A.target.removeEventListener("dispose",I);for(let R in c){let y=c[R],v=A.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var yy={[Pl]:Ll,[Dl]:kl,[Ul]:Fl,[Os]:Nl,[Ll]:Pl,[kl]:Dl,[Fl]:Ul,[Nl]:Os};function vy(i,t){function e(){let N=!1,vt=new Ae,W=null,K=new Ae(0,0,0,0);return{setMask:function(wt){W!==wt&&!N&&(i.colorMask(wt,wt,wt,wt),W=wt)},setLocked:function(wt){N=wt},setClear:function(wt,_t,Kt,Ne,tn){tn===!0&&(wt*=Ne,_t*=Ne,Kt*=Ne),vt.set(wt,_t,Kt,Ne),K.equals(vt)===!1&&(i.clearColor(wt,_t,Kt,Ne),K.copy(vt))},reset:function(){N=!1,W=null,K.set(-1,0,0,0)}}}function n(){let N=!1,vt=!1,W=null,K=null,wt=null;return{setReversed:function(_t){if(vt!==_t){let Kt=t.get("EXT_clip_control");vt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let Ne=wt;wt=null,this.setClear(Ne)}vt=_t},getReversed:function(){return vt},setTest:function(_t){_t?ct(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(_t){W!==_t&&!N&&(i.depthMask(_t),W=_t)},setFunc:function(_t){if(vt&&(_t=yy[_t]),K!==_t){switch(_t){case Pl:i.depthFunc(i.NEVER);break;case Ll:i.depthFunc(i.ALWAYS);break;case Dl:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=_t}},setLocked:function(_t){N=_t},setClear:function(_t){wt!==_t&&(vt&&(_t=1-_t),i.clearDepth(_t),wt=_t)},reset:function(){N=!1,W=null,K=null,wt=null,vt=!1}}}function s(){let N=!1,vt=null,W=null,K=null,wt=null,_t=null,Kt=null,Ne=null,tn=null;return{setTest:function(xe){N||(xe?ct(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(xe){vt!==xe&&!N&&(i.stencilMask(xe),vt=xe)},setFunc:function(xe,Ln,ti){(W!==xe||K!==Ln||wt!==ti)&&(i.stencilFunc(xe,Ln,ti),W=xe,K=Ln,wt=ti)},setOp:function(xe,Ln,ti){(_t!==xe||Kt!==Ln||Ne!==ti)&&(i.stencilOp(xe,Ln,ti),_t=xe,Kt=Ln,Ne=ti)},setLocked:function(xe){N=xe},setClear:function(xe){tn!==xe&&(i.clearStencil(xe),tn=xe)},reset:function(){N=!1,vt=null,W=null,K=null,wt=null,_t=null,Kt=null,Ne=null,tn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,u=[],p=null,_=!1,g=null,m=null,x=null,b=null,M=null,I=null,A=null,E=new xt(0,0,0),R=0,y=!1,v=null,S=null,D=null,U=null,O=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=tt>=2);let lt=null,mt={},j=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),$t=new Ae().fromArray(j),q=new Ae().fromArray(bt);function rt(N,vt,W,K){let wt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(N,_t),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<W;Kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(vt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return _t}let It={};It[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Os),et(!1),Tt(Wh),ct(i.CULL_FACE),L(Di);function ct(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Xt(N,vt){return d[N]!==vt?(i.bindFramebuffer(N,vt),d[N]=vt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=vt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Ht(N,vt){let W=u,K=!1;if(N){W=f.get(vt),W===void 0&&(W=[],f.set(vt,W));let wt=N.textures;if(W.length!==wt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Kt=wt.length;_t<Kt;_t++)W[_t]=i.COLOR_ATTACHMENT0+_t;W.length=wt.length,K=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,K=!0);K&&i.drawBuffers(W)}function le(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let J={[Ki]:i.FUNC_ADD,[Lf]:i.FUNC_SUBTRACT,[Df]:i.FUNC_REVERSE_SUBTRACT};J[Uf]=i.MIN,J[Nf]=i.MAX;let st={[kf]:i.ZERO,[Ff]:i.ONE,[Of]:i.SRC_COLOR,[Cl]:i.SRC_ALPHA,[Wf]:i.SRC_ALPHA_SATURATE,[Vf]:i.DST_COLOR,[zf]:i.DST_ALPHA,[Bf]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Hf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Yf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(N,vt,W,K,wt,_t,Kt,Ne,tn,xe){if(N===Di){_===!0&&(Ot(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),N!==Pf){if(N!==g||xe!==y){if((m!==Ki||M!==Ki)&&(i.blendEquation(i.FUNC_ADD),m=Ki,M=Ki),xe)switch(N){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,b=null,I=null,A=null,E.set(0,0,0),R=0,g=N,y=xe}return}wt=wt||vt,_t=_t||W,Kt=Kt||K,(vt!==m||wt!==M)&&(i.blendEquationSeparate(J[vt],J[wt]),m=vt,M=wt),(W!==x||K!==b||_t!==I||Kt!==A)&&(i.blendFuncSeparate(st[W],st[K],st[_t],st[Kt]),x=W,b=K,I=_t,A=Kt),(Ne.equals(E)===!1||tn!==R)&&(i.blendColor(Ne.r,Ne.g,Ne.b,tn),E.copy(Ne),R=tn),g=N,y=!1}function Nt(N,vt){N.side===un?Ot(i.CULL_FACE):ct(i.CULL_FACE);let W=N.side===Je;vt&&(W=!W),et(W),N.blending===Us&&N.transparent===!1?L(Di):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let K=N.stencilWrite;a.setTest(K),K&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function Tt(N){N!==Cf?(ct(i.CULL_FACE),N!==S&&(N===Wh?i.cullFace(i.BACK):N===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),S=N}function ut(N){N!==D&&(H&&i.lineWidth(N),D=N)}function Bt(N,vt,W){N?(ct(i.POLYGON_OFFSET_FILL),(U!==vt||O!==W)&&(i.polygonOffset(vt,W),U=vt,O=W)):Ot(i.POLYGON_OFFSET_FILL)}function Et(N){N?ct(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+$-1),lt!==N&&(i.activeTexture(N),lt=N)}function w(N,vt,W){W===void 0&&(lt===null?W=i.TEXTURE0+$-1:W=lt);let K=mt[W];K===void 0&&(K={type:void 0,texture:void 0},mt[W]=K),(K.type!==N||K.texture!==vt)&&(lt!==W&&(i.activeTexture(W),lt=W),i.bindTexture(N,vt||It[N]),K.type=N,K.texture=vt)}function B(){let N=mt[lt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(N){$t.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$t.copy(N))}function Rt(N){q.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function re(N,vt){let W=c.get(vt);W===void 0&&(W=new WeakMap,c.set(vt,W));let K=W.get(N);K===void 0&&(K=i.getUniformBlockIndex(vt,N.name),W.set(N,K))}function Qt(N,vt){let K=c.get(vt).get(N);l.get(vt)!==K&&(i.uniformBlockBinding(vt,K,N.__bindingPointIndex),l.set(vt,K))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,mt={},d={},f=new WeakMap,u=[],p=null,_=!1,g=null,m=null,x=null,b=null,M=null,I=null,A=null,E=new xt(0,0,0),R=0,y=!1,v=null,S=null,D=null,U=null,O=null,$t.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Ot,bindFramebuffer:Xt,drawBuffers:Ht,useProgram:le,setBlending:L,setMaterial:Nt,setFlipSided:et,setCullFace:Tt,setLineWidth:ut,setPolygonOffset:Bt,setScissorTest:Et,activeTexture:C,bindTexture:w,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:At,texImage3D:zt,updateUBOMapping:re,uniformBlockBinding:Qt,texStorage2D:ee,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:Pt,compressedTexSubImage2D:yt,compressedTexSubImage3D:St,scissor:Wt,viewport:Rt,reset:be}}function $u(i,t,e,n){let s=_y(n);switch(e){case pd:return i*t;case gd:return i*t;case xd:return i*t*2;case qr:return i*t/s.components*s.byteLength;case eh:return i*t/s.components*s.byteLength;case yd:return i*t*2/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case md:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case ih:return i*t*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Wl:return Math.max(i,16)*Math.max(t,8)/4;case Hl:case Gl:return Math.max(i,8)*Math.max(t,8)/2;case $l:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ho:case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vd:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _y(i){switch(i){case ui:case ud:return{byteLength:1,components:1};case Lr:case dd:case Xr:return{byteLength:2,components:1};case Qc:case th:return{byteLength:2,components:4};case es:case jc:case On:return{byteLength:4,components:1};case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function My(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return u?new OffscreenCanvas(C,w):Wo("canvas")}function _(C,w,B){let Y=1,Q=Et(C);if((Q.width>B||Q.height>B)&&(Y=B/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let Z=Math.floor(Y*Q.width),Pt=Math.floor(Y*Q.height);d===void 0&&(d=p(Z,Pt));let yt=w?p(Z,Pt):d;return yt.width=Z,yt.height=Pt,yt.getContext("2d").drawImage(C,0,0,Z,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Pt+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,w,B,Y,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=w;if(w===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),w===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),w===i.RGBA){let Pt=Q?ga:ce.getTransfer(Y);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=Pt===ye?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(C,w){let B;return C?w===null||w===es||w===Hs?B=i.DEPTH24_STENCIL8:w===On?B=i.DEPTH32F_STENCIL8:w===Lr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===es||w===Hs?B=i.DEPTH_COMPONENT24:w===On?B=i.DEPTH_COMPONENT32F:w===Lr&&(B=i.DEPTH_COMPONENT16),B}function I(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==qe&&C.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){let w=C.target;w.removeEventListener("dispose",A),R(w),w.isVideoTexture&&h.delete(w)}function E(C){let w=C.target;w.removeEventListener("dispose",E),v(w)}function R(C){let w=n.get(C);if(w.__webglInit===void 0)return;let B=C.source,Y=f.get(B);if(Y){let Q=Y[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(C),Object.keys(Y).length===0&&f.delete(B)}n.remove(C)}function y(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let B=C.source,Y=f.get(B);delete Y[w.__cacheKey],o.memory.textures--}function v(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let Q=0;Q<w.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=C.textures;for(let Y=0,Q=B.length;Y<Q;Y++){let Z=n.get(B[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(C)}let S=0;function D(){S=0}function U(){let C=S;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),S+=1,C}function O(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function $(C,w){let B=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,C,w);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function H(C,w){let B=n.get(C);if(C.version>0&&B.__version!==C.version){q(B,C,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function tt(C,w){let B=n.get(C);if(C.version>0&&B.__version!==C.version){q(B,C,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function G(C,w){let B=n.get(C);if(C.version>0&&B.__version!==C.version){rt(B,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}let lt={[Ui]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},mt={[qe]:i.NEAREST,[rp]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},j={[cp]:i.NEVER,[mp]:i.ALWAYS,[hp]:i.LESS,[_d]:i.LEQUAL,[up]:i.EQUAL,[pp]:i.GEQUAL,[dp]:i.GREATER,[fp]:i.NOTEQUAL};function bt(C,w){if(w.type===On&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Wn||w.magFilter===Za||w.magFilter===ao||w.magFilter===ts||w.minFilter===Wn||w.minFilter===Za||w.minFilter===ao||w.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,mt[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,mt[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==ao&&w.minFilter!==ts||w.type===On&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $t(C,w){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",A));let Y=w.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let Z=O(w);if(Z!==C.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[Z].usedTimes++;let Pt=Q[C.__cacheKey];Pt!==void 0&&(Q[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(w)),C.__cacheKey=Z,C.__webglTexture=Q[Z].texture}return B}function q(C,w,B){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=$t(C,w),Z=w.source;e.bindTexture(Y,C.__webglTexture,i.TEXTURE0+B);let Pt=n.get(Z);if(Z.version!==Pt.__version||Q===!0){e.activeTexture(i.TEXTURE0+B);let yt=ce.getPrimaries(ce.workingColorSpace),St=w.colorSpace===Li?null:ce.getPrimaries(w.colorSpace),ee=w.colorSpace===Li||yt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let nt=_(w.image,!1,s.maxTextureSize);nt=Bt(w,nt);let At=r.convert(w.format,w.colorSpace),zt=r.convert(w.type),Wt=b(w.internalFormat,At,zt,w.colorSpace,w.isVideoTexture);bt(Y,w);let Rt,re=w.mipmaps,Qt=w.isVideoTexture!==!0,be=Pt.__version===void 0||Q===!0,N=Z.dataReady,vt=I(w,nt);if(w.isDepthTexture)Wt=M(w.format===Vs,w.type),be&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Wt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,nt.width,nt.height,0,At,zt,null));else if(w.isDataTexture)if(re.length>0){Qt&&be&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,re[0].width,re[0].height);for(let W=0,K=re.length;W<K;W++)Rt=re[W],Qt?N&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Rt.width,Rt.height,At,zt,Rt.data):e.texImage2D(i.TEXTURE_2D,W,Wt,Rt.width,Rt.height,0,At,zt,Rt.data);w.generateMipmaps=!1}else Qt?(be&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,nt.width,nt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,At,zt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,nt.width,nt.height,0,At,zt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qt&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Wt,re[0].width,re[0].height,nt.depth);for(let W=0,K=re.length;W<K;W++)if(Rt=re[W],w.format!==Sn)if(At!==null)if(Qt){if(N)if(w.layerUpdates.size>0){let wt=$u(Rt.width,Rt.height,w.format,w.type);for(let _t of w.layerUpdates){let Kt=Rt.data.subarray(_t*wt/Rt.data.BYTES_PER_ELEMENT,(_t+1)*wt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,_t,Rt.width,Rt.height,1,At,Kt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Rt.width,Rt.height,nt.depth,At,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Wt,Rt.width,Rt.height,nt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Rt.width,Rt.height,nt.depth,At,zt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Wt,Rt.width,Rt.height,nt.depth,0,At,zt,Rt.data)}else{Qt&&be&&e.texStorage2D(i.TEXTURE_2D,vt,Wt,re[0].width,re[0].height);for(let W=0,K=re.length;W<K;W++)Rt=re[W],w.format!==Sn?At!==null?Qt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Wt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?N&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Rt.width,Rt.height,At,zt,Rt.data):e.texImage2D(i.TEXTURE_2D,W,Wt,Rt.width,Rt.height,0,At,zt,Rt.data)}else if(w.isDataArrayTexture)if(Qt){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Wt,nt.width,nt.height,nt.depth),N)if(w.layerUpdates.size>0){let W=$u(nt.width,nt.height,w.format,w.type);for(let K of w.layerUpdates){let wt=nt.data.subarray(K*W/nt.data.BYTES_PER_ELEMENT,(K+1)*W/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,At,zt,wt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,At,zt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,nt.width,nt.height,nt.depth,0,At,zt,nt.data);else if(w.isData3DTexture)Qt?(be&&e.texStorage3D(i.TEXTURE_3D,vt,Wt,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,At,zt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,nt.width,nt.height,nt.depth,0,At,zt,nt.data);else if(w.isFramebufferTexture){if(be)if(Qt)e.texStorage2D(i.TEXTURE_2D,vt,Wt,nt.width,nt.height);else{let W=nt.width,K=nt.height;for(let wt=0;wt<vt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Wt,W,K,0,At,zt,null),W>>=1,K>>=1}}else if(re.length>0){if(Qt&&be){let W=Et(re[0]);e.texStorage2D(i.TEXTURE_2D,vt,Wt,W.width,W.height)}for(let W=0,K=re.length;W<K;W++)Rt=re[W],Qt?N&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,At,zt,Rt):e.texImage2D(i.TEXTURE_2D,W,Wt,At,zt,Rt);w.generateMipmaps=!1}else if(Qt){if(be){let W=Et(nt);e.texStorage2D(i.TEXTURE_2D,vt,Wt,W.width,W.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,zt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,At,zt,nt);g(w)&&m(Y),Pt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function rt(C,w,B){if(w.image.length!==6)return;let Y=$t(C,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let Z=n.get(Q);if(Q.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+B);let Pt=ce.getPrimaries(ce.workingColorSpace),yt=w.colorSpace===Li?null:ce.getPrimaries(w.colorSpace),St=w.colorSpace===Li||Pt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let ee=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,At=[];for(let K=0;K<6;K++)!ee&&!nt?At[K]=_(w.image[K],!0,s.maxCubemapSize):At[K]=nt?w.image[K].image:w.image[K],At[K]=Bt(w,At[K]);let zt=At[0],Wt=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),re=b(w.internalFormat,Wt,Rt,w.colorSpace),Qt=w.isVideoTexture!==!0,be=Z.__version===void 0||Y===!0,N=Q.dataReady,vt=I(w,zt);bt(i.TEXTURE_CUBE_MAP,w);let W;if(ee){Qt&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,re,zt.width,zt.height);for(let K=0;K<6;K++){W=At[K].mipmaps;for(let wt=0;wt<W.length;wt++){let _t=W[wt];w.format!==Sn?Wt!==null?Qt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,0,0,_t.width,_t.height,Wt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,re,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,0,0,_t.width,_t.height,Wt,Rt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,re,_t.width,_t.height,0,Wt,Rt,_t.data)}}}else{if(W=w.mipmaps,Qt&&be){W.length>0&&vt++;let K=Et(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,re,K.width,K.height)}for(let K=0;K<6;K++)if(nt){Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,At[K].width,At[K].height,Wt,Rt,At[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,re,At[K].width,At[K].height,0,Wt,Rt,At[K].data);for(let wt=0;wt<W.length;wt++){let Kt=W[wt].image[K].image;Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,0,0,Kt.width,Kt.height,Wt,Rt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,re,Kt.width,Kt.height,0,Wt,Rt,Kt.data)}}else{Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Wt,Rt,At[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,re,Wt,Rt,At[K]);for(let wt=0;wt<W.length;wt++){let _t=W[wt];Qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,0,0,Wt,Rt,_t.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,re,Wt,Rt,_t.image[K])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function It(C,w,B,Y,Q,Z){let Pt=r.convert(B.format,B.colorSpace),yt=r.convert(B.type),St=b(B.internalFormat,Pt,yt,B.colorSpace),ee=n.get(w),nt=n.get(B);if(nt.__renderTarget=w,!ee.__hasExternalTextures){let At=Math.max(1,w.width>>Z),zt=Math.max(1,w.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,St,At,zt,w.depth,0,Pt,yt,null):e.texImage2D(Q,Z,St,At,zt,0,Pt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,nt.__webglTexture,0,et(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,nt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let Y=w.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,Z=M(w.stencilBuffer,Q),Pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=et(w);Tt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Z,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,C)}else{let Y=w.textures;for(let Q=0;Q<Y.length;Q++){let Z=Y[Q],Pt=r.convert(Z.format,Z.colorSpace),yt=r.convert(Z.type),St=b(Z.internalFormat,Pt,yt,Z.colorSpace),ee=et(w);B&&Tt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,St,w.width,w.height):Tt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,St,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,St,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),$(w.depthTexture,0);let Q=Y.__webglTexture,Z=et(w);if(w.depthTexture.format===Ns)Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Vs)Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xt(C){let w=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=Y}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ot(w.__webglFramebuffer,C)}else if(B){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),ct(w.__webglDepthbuffer[Y],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ct(w.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(C,w,B){let Y=n.get(C);w!==void 0&&It(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Xt(C)}function le(C){let w=C.texture,B=n.get(C),Y=n.get(w);C.addEventListener("dispose",E);let Q=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Pt=Q.length>1;if(Pt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[yt]=[];for(let St=0;St<w.mipmaps.length;St++)B.__webglFramebuffer[yt][St]=i.createFramebuffer()}else B.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let yt=0;yt<w.mipmaps.length;yt++)B.__webglFramebuffer[yt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let yt=0,St=Q.length;yt<St;yt++){let ee=n.get(Q[yt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Tt(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let yt=0;yt<Q.length;yt++){let St=Q[yt];B.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[yt]);let ee=r.convert(St.format,St.colorSpace),nt=r.convert(St.type),At=b(St.internalFormat,ee,nt,St.colorSpace,C.isXRRenderTarget===!0),zt=et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,At,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,B.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),bt(i.TEXTURE_CUBE_MAP,w);for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)It(B.__webglFramebuffer[yt][St],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St);else It(B.__webglFramebuffer[yt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let yt=0,St=Q.length;yt<St;yt++){let ee=Q[yt],nt=n.get(ee);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),bt(i.TEXTURE_2D,ee),It(B.__webglFramebuffer,C,ee,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),g(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Y.__webglTexture),bt(yt,w),w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)It(B.__webglFramebuffer[St],C,w,i.COLOR_ATTACHMENT0,yt,St);else It(B.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,yt,0);g(w)&&m(yt),e.unbindTexture()}C.depthBuffer&&Xt(C)}function J(C){let w=C.textures;for(let B=0,Y=w.length;B<Y;B++){let Q=w[B];if(g(Q)){let Z=x(C),Pt=n.get(Q).__webglTexture;e.bindTexture(Z,Pt),m(Z),e.unbindTexture()}}}let st=[],L=[];function Nt(C){if(C.samples>0){if(Tt(C)===!1){let w=C.textures,B=C.width,Y=C.height,Q=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(C),yt=w.length>1;if(yt)for(let St=0;St<w.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let St=0;St<w.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[St]);let ee=n.get(w[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,Q,i.NEAREST),l===!0&&(st.length=0,L.length=0,st.push(i.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(st.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let St=0;St<w.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[St]);let ee=n.get(w[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function et(C){return Math.min(s.maxSamples,C.samples)}function Tt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Bt(C,w){let B=C.colorSpace,Y=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==tr&&B!==Li&&(ce.getTransfer(B)===ye?(Y!==Sn||Q!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function Et(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=tt,this.setTextureCube=G,this.rebindTextures=Ht,this.setupRenderTarget=le,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Tt}function by(i,t){function e(n,s=Li){let r,o=ce.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ud)return i.BYTE;if(n===dd)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Xr)return i.HALF_FLOAT;if(n===pd)return i.ALPHA;if(n===md)return i.RGB;if(n===Sn)return i.RGBA;if(n===gd)return i.LUMINANCE;if(n===xd)return i.LUMINANCE_ALPHA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Vs)return i.DEPTH_STENCIL;if(n===qr)return i.RED;if(n===eh)return i.RED_INTEGER;if(n===yd)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===Bo||n===zo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Vl||n===Gl||n===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Xl)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yl||n===Zl||n===Kl||n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===lc||n===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vd||n===hc||n===uc||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ac=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ge=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},wy={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:Ey,fragmentShader:Sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,_=new Rc,g=e.getContextAttributes(),m=null,x=null,b=[],M=[],I=new at,A=null,E=new Ke;E.viewport=new Ae;let R=new Ke;R.viewport=new Ae;let y=[E,R],v=new Ac,S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=b[q];return rt===void 0&&(rt=new Rr,b[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=b[q];return rt===void 0&&(rt=new Rr,b[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=b[q];return rt===void 0&&(rt=new Rr,b[q]=rt),rt.getHandSpace()};function U(q){let rt=M.indexOf(q.inputSource);if(rt===-1)return;let It=b[rt];It!==void 0&&(It.update(q.inputSource,q.frame,c||o),It.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",$);for(let q=0;q<b.length;q++){let rt=M[q];rt!==null&&(M[q]=null,b[q].disconnect(rt))}S=null,D=null,_.reset(),t.setRenderTarget(m),u=null,f=null,d=null,s=null,x=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new di(u.framebufferWidth,u.framebufferHeight,{format:Sn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,It=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Vs:Ns,It=g.stencil?Hs:es);let Ot={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new di(f.textureWidth,f.textureHeight,{format:Sn,type:ui,depthTexture:new Qo(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(q){for(let rt=0;rt<q.removed.length;rt++){let It=q.removed[rt],ct=M.indexOf(It);ct>=0&&(M[ct]=null,b[ct].disconnect(It))}for(let rt=0;rt<q.added.length;rt++){let It=q.added[rt],ct=M.indexOf(It);if(ct===-1){for(let Xt=0;Xt<b.length;Xt++)if(Xt>=M.length){M.push(It),ct=Xt;break}else if(M[Xt]===null){M[Xt]=It,ct=Xt;break}if(ct===-1)break}let Ot=b[ct];Ot&&Ot.connect(It)}}let H=new P,tt=new P;function G(q,rt,It){H.setFromMatrixPosition(rt.matrixWorld),tt.setFromMatrixPosition(It.matrixWorld);let ct=H.distanceTo(tt),Ot=rt.projectionMatrix.elements,Xt=It.projectionMatrix.elements,Ht=Ot[14]/(Ot[10]-1),le=Ot[14]/(Ot[10]+1),J=(Ot[9]+1)/Ot[5],st=(Ot[9]-1)/Ot[5],L=(Ot[8]-1)/Ot[0],Nt=(Xt[8]+1)/Xt[0],et=Ht*L,Tt=Ht*Nt,ut=ct/(-L+Nt),Bt=ut*-L;if(rt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Bt),q.translateZ(ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ot[10]===-1)q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Et=Ht+ut,C=le+ut,w=et-Bt,B=Tt+(ct-Bt),Y=J*le/C*Et,Q=st*le/C*Et;q.projectionMatrix.makePerspective(w,B,Y,Q,Et,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function lt(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let rt=q.near,It=q.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(It=_.depthFar)),v.near=R.near=E.near=rt,v.far=R.far=E.far=It,(S!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,D=v.far),E.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,v.layers.mask=E.layers.mask|R.layers.mask;let ct=q.parent,Ot=v.cameras;lt(v,ct);for(let Xt=0;Xt<Ot.length;Xt++)lt(Ot[Xt],ct);Ot.length===2?G(v,E,R):v.projectionMatrix.copy(E.projectionMatrix),mt(q,v,ct)};function mt(q,rt,It){It===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(It.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Dr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let j=null;function bt(q,rt){if(h=rt.getViewerPose(c||o),p=rt,h!==null){let It=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let ct=!1;It.length!==v.cameras.length&&(v.cameras.length=0,ct=!0);for(let Xt=0;Xt<It.length;Xt++){let Ht=It[Xt],le=null;if(u!==null)le=u.getViewport(Ht);else{let st=d.getViewSubImage(f,Ht);le=st.viewport,Xt===0&&(t.setRenderTargetTextures(x,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(x))}let J=y[Xt];J===void 0&&(J=new Ke,J.layers.enable(Xt),J.viewport=new Ae,y[Xt]=J),J.matrix.fromArray(Ht.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ht.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(le.x,le.y,le.width,le.height),Xt===0&&(v.matrix.copy(J.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ct===!0&&v.cameras.push(J)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Xt=d.getDepthInformation(It[0]);Xt&&Xt.isValid&&Xt.texture&&_.init(t,Xt,s.renderState)}}for(let It=0;It<b.length;It++){let ct=M[It],Ot=b[It];ct!==null&&Ot!==void 0&&Ot.update(ct,rt,c||o)}j&&j(q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}let $t=new Sd;$t.setAnimationLoop(bt),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}},Yi=new rn,Ty=new Zt;function Ay(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ed(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,b,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),b=x.envMap,M=x.envMapRotation;b&&(g.envMap.value=b,Yi.copy(M),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(Yi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ry(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){let M=b.program;n.uniformBlockBinding(x,M)}function c(x,b){let M=s[x.id];M===void 0&&(p(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",g));let I=b.program;n.updateUBOMapping(x,I);let A=t.render.frame;r[x.id]!==A&&(f(x),r[x.id]=A)}function h(x){let b=d();x.__bindingPointIndex=b;let M=i.createBuffer(),I=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let b=s[x.id],M=x.uniforms,I=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,E=M.length;A<E;A++){let R=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,v=R.length;y<v;y++){let S=R[y];if(u(S,A,y,I)===!0){let D=S.__offset,U=Array.isArray(S.value)?S.value:[S.value],O=0;for(let $=0;$<U.length;$++){let H=U[$],tt=_(H);typeof H=="number"||typeof H=="boolean"?(S.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+O,S.__data)):H.isMatrix3?(S.__data[0]=H.elements[0],S.__data[1]=H.elements[1],S.__data[2]=H.elements[2],S.__data[3]=0,S.__data[4]=H.elements[3],S.__data[5]=H.elements[4],S.__data[6]=H.elements[5],S.__data[7]=0,S.__data[8]=H.elements[6],S.__data[9]=H.elements[7],S.__data[10]=H.elements[8],S.__data[11]=0):(H.toArray(S.__data,O),O+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,b,M,I){let A=x.value,E=b+"_"+M;if(I[E]===void 0)return typeof A=="number"||typeof A=="boolean"?I[E]=A:I[E]=A.clone(),!0;{let R=I[E];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return I[E]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function p(x){let b=x.uniforms,M=0,I=16;for(let E=0,R=b.length;E<R;E++){let y=Array.isArray(b[E])?b[E]:[b[E]];for(let v=0,S=y.length;v<S;v++){let D=y[v],U=Array.isArray(D.value)?D.value:[D.value];for(let O=0,$=U.length;O<$;O++){let H=U[O],tt=_(H),G=M%I,lt=G%tt.boundary,mt=G+lt;M+=lt,mt!==0&&I-mt<tt.storage&&(M+=I-mt),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=tt.storage}}}let A=M%I;return A>0&&(M+=I-A),x.__size=M,x.__cache={},this}function _(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){let b=x.target;b.removeEventListener("dispose",g);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var $s=class{constructor(t={}){let{canvas:e=Lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=$n,this.toneMappingExposure=1;let M=this,I=!1,A=0,E=0,R=null,y=-1,v=null,S=new Ae,D=new Ae,U=null,O=new xt(0),$=0,H=e.width,tt=e.height,G=1,lt=null,mt=null,j=new Ae(0,0,H,tt),bt=new Ae(0,0,H,tt),$t=!1,q=new Nr,rt=!1,It=!1,ct=new Zt,Ot=new Zt,Xt=new P,Ht=new Ae,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function st(){return R===null?G:1}let L=n;function Nt(T,k){return e.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kc}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){let k="webgl2";if(L=Nt(k,T),L===null)throw Nt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let et,Tt,ut,Bt,Et,C,w,B,Y,Q,Z,Pt,yt,St,ee,nt,At,zt,Wt,Rt,re,Qt,be,N;function vt(){et=new Wg(L),et.init(),Qt=new by(L,et),Tt=new Og(L,et,t,Qt),ut=new vy(L,et),Tt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Bt=new qg(L),Et=new oy,C=new My(L,et,ut,Et,Tt,Qt,Bt),w=new zg(M),B=new Gg(M),Y=new tm(L),be=new kg(L,Y),Q=new $g(L,Y,Bt,be),Z=new Zg(L,Q,Y,Bt),Wt=new Yg(L,Tt,C),nt=new Bg(Et),Pt=new ry(M,w,B,et,Tt,be,nt),yt=new Ay(M,Et),St=new ly,ee=new py(et),zt=new Ng(M,w,B,ut,Z,u,l),At=new xy(M,Z,Tt),N=new Ry(L,Bt,Tt,ut),Rt=new Fg(L,et,Bt),re=new Xg(L,et,Bt),Bt.programs=Pt.programs,M.capabilities=Tt,M.extensions=et,M.properties=Et,M.renderLists=St,M.shadowMap=At,M.state=ut,M.info=Bt}vt();let W=new Cc(M,L);this.xr=W,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(H,tt,!1))},this.getSize=function(T){return T.set(H,tt)},this.setSize=function(T,k,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,tt=k,e.width=Math.floor(T*G),e.height=Math.floor(k*G),z===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(H*G,tt*G).floor()},this.setDrawingBufferSize=function(T,k,z){H=T,tt=k,G=z,e.width=Math.floor(T*z),e.height=Math.floor(k*z),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(j)},this.setViewport=function(T,k,z,V){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,k,z,V),ut.viewport(S.copy(j).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(bt)},this.setScissor=function(T,k,z,V){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,k,z,V),ut.scissor(D.copy(bt).multiplyScalar(G).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(T){ut.setScissorTest($t=T)},this.setOpaqueSort=function(T){lt=T},this.setTransparentSort=function(T){mt=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(T=!0,k=!0,z=!0){let V=0;if(T){let F=!1;if(R!==null){let ot=R.texture.format;F=ot===ih||ot===nh||ot===eh}if(F){let ot=R.texture.type,Mt=ot===ui||ot===es||ot===Lr||ot===Hs||ot===Qc||ot===th,Lt=zt.getClearColor(),Dt=zt.getClearAlpha(),qt=Lt.r,Jt=Lt.g,Ut=Lt.b;Mt?(p[0]=qt,p[1]=Jt,p[2]=Ut,p[3]=Dt,L.clearBufferuiv(L.COLOR,0,p)):(_[0]=qt,_[1]=Jt,_[2]=Ut,_[3]=Dt,L.clearBufferiv(L.COLOR,0,_))}else V|=L.COLOR_BUFFER_BIT}k&&(V|=L.DEPTH_BUFFER_BIT),z&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),St.dispose(),ee.dispose(),Et.dispose(),w.dispose(),B.dispose(),Z.dispose(),be.dispose(),N.dispose(),Pt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Eh),W.removeEventListener("sessionend",Sh),Hi.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=Bt.autoReset,k=At.enabled,z=At.autoUpdate,V=At.needsUpdate,F=At.type;vt(),Bt.autoReset=T,At.enabled=k,At.autoUpdate=z,At.needsUpdate=V,At.type=F}function _t(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Kt(T){let k=T.target;k.removeEventListener("dispose",Kt),Ne(k)}function Ne(T){tn(T),Et.remove(T)}function tn(T){let k=Et.get(T).programs;k!==void 0&&(k.forEach(function(z){Pt.releaseProgram(z)}),T.isShaderMaterial&&Pt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,z,V,F,ot){k===null&&(k=le);let Mt=F.isMesh&&F.matrixWorld.determinant()<0,Lt=yf(T,k,z,V,F);ut.setMaterial(V,Mt);let Dt=z.index,qt=1;if(V.wireframe===!0){if(Dt=Q.getWireframeAttribute(z),Dt===void 0)return;qt=2}let Jt=z.drawRange,Ut=z.attributes.position,ue=Jt.start*qt,we=(Jt.start+Jt.count)*qt;ot!==null&&(ue=Math.max(ue,ot.start*qt),we=Math.min(we,(ot.start+ot.count)*qt)),Dt!==null?(ue=Math.max(ue,0),we=Math.min(we,Dt.count)):Ut!=null&&(ue=Math.max(ue,0),we=Math.min(we,Ut.count));let Se=we-ue;if(Se<0||Se===1/0)return;be.setup(F,V,Lt,z,Dt);let dn,fe=Rt;if(Dt!==null&&(dn=Y.get(Dt),fe=re,fe.setIndex(dn)),F.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*st()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(F.isLine){let kt=V.linewidth;kt===void 0&&(kt=1),ut.setLineWidth(kt*st()),F.isLineSegments?fe.setMode(L.LINES):F.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else F.isPoints?fe.setMode(L.POINTS):F.isSprite&&fe.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)fe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))fe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let kt=F._multiDrawStarts,ei=F._multiDrawCounts,pe=F._multiDrawCount,Dn=Dt?Y.get(Dt).bytesPerElement:1,hs=Et.get(V).currentProgram.getUniforms();for(let xn=0;xn<pe;xn++)hs.setValue(L,"_gl_DrawID",xn),fe.render(kt[xn]/Dn,ei[xn])}else if(F.isInstancedMesh)fe.renderInstances(ue,Se,F.count);else if(z.isInstancedBufferGeometry){let kt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ei=Math.min(z.instanceCount,kt);fe.renderInstances(ue,Se,ei)}else fe.render(ue,Se)};function xe(T,k,z){T.transparent===!0&&T.side===un&&T.forceSinglePass===!1?(T.side=Je,T.needsUpdate=!0,eo(T,k,z),T.side=Xn,T.needsUpdate=!0,eo(T,k,z),T.side=un):eo(T,k,z)}this.compile=function(T,k,z=null){z===null&&(z=T),m=ee.get(z),m.init(k),b.push(m),z.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),T!==z&&T.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let V=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ot=F.material;if(ot)if(Array.isArray(ot))for(let Mt=0;Mt<ot.length;Mt++){let Lt=ot[Mt];xe(Lt,z,F),V.add(Lt)}else xe(ot,z,F),V.add(ot)}),b.pop(),m=null,V},this.compileAsync=function(T,k,z=null){let V=this.compile(T,k,z);return new Promise(F=>{function ot(){if(V.forEach(function(Mt){Et.get(Mt).currentProgram.isReady()&&V.delete(Mt)}),V.size===0){F(T);return}setTimeout(ot,10)}et.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ln=null;function ti(T){Ln&&Ln(T)}function Eh(){Hi.stop()}function Sh(){Hi.start()}let Hi=new Sd;Hi.setAnimationLoop(ti),typeof self!="undefined"&&Hi.setContext(self),this.setAnimationLoop=function(T){Ln=T,W.setAnimationLoop(T),T===null?Hi.stop():Hi.start()},W.addEventListener("sessionstart",Eh),W.addEventListener("sessionend",Sh),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(k),k=W.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,k,R),m=ee.get(T,b.length),m.init(k),b.push(m),Ot.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(Ot),It=this.localClippingEnabled,rt=nt.init(this.clippingPlanes,It),g=St.get(T,x.length),g.init(),x.push(g),W.enabled===!0&&W.isPresenting===!0){let ot=M.xr.getDepthSensingMesh();ot!==null&&Na(ot,k,-1/0,M.sortObjects)}Na(T,k,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(lt,mt),J=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,J&&zt.addToRenderList(g,T),this.info.render.frame++,rt===!0&&nt.beginShadows();let z=m.state.shadowsArray;At.render(z,T,k),rt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,F=g.transmissive;if(m.setupLights(),k.isArrayCamera){let ot=k.cameras;if(F.length>0)for(let Mt=0,Lt=ot.length;Mt<Lt;Mt++){let Dt=ot[Mt];Ah(V,F,T,Dt)}J&&zt.render(T);for(let Mt=0,Lt=ot.length;Mt<Lt;Mt++){let Dt=ot[Mt];Th(g,T,Dt,Dt.viewport)}}else F.length>0&&Ah(V,F,T,k),J&&zt.render(T),Th(g,T,k);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(M,T,k),be.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(m=b[b.length-1],rt===!0&&nt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Na(T,k,z,V){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){V&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ot);let Mt=Z.update(T),Lt=T.material;Lt.visible&&g.push(T,Mt,Lt,z,Ht.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let Mt=Z.update(T),Lt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ht.copy(Mt.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(Ot)),Array.isArray(Lt)){let Dt=Mt.groups;for(let qt=0,Jt=Dt.length;qt<Jt;qt++){let Ut=Dt[qt],ue=Lt[Ut.materialIndex];ue&&ue.visible&&g.push(T,Mt,ue,z,Ht.z,Ut)}}else Lt.visible&&g.push(T,Mt,Lt,z,Ht.z,null)}}let ot=T.children;for(let Mt=0,Lt=ot.length;Mt<Lt;Mt++)Na(ot[Mt],k,z,V)}function Th(T,k,z,V){let F=T.opaque,ot=T.transmissive,Mt=T.transparent;m.setupLightsView(z),rt===!0&&nt.setGlobalState(M.clippingPlanes,z),V&&ut.viewport(S.copy(V)),F.length>0&&to(F,k,z),ot.length>0&&to(ot,k,z),Mt.length>0&&to(Mt,k,z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ah(T,k,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new di(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Xr:ui,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ot=m.state.transmissionRenderTarget[V.id],Mt=V.viewport||S;ot.setSize(Mt.z,Mt.w);let Lt=M.getRenderTarget();M.setRenderTarget(ot),M.getClearColor(O),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),J&&zt.render(z);let Dt=M.toneMapping;M.toneMapping=$n;let qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),rt===!0&&nt.setGlobalState(M.clippingPlanes,V),to(T,z,V),C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot),et.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ut=0,ue=k.length;Ut<ue;Ut++){let we=k[Ut],Se=we.object,dn=we.geometry,fe=we.material,kt=we.group;if(fe.side===un&&Se.layers.test(V.layers)){let ei=fe.side;fe.side=Je,fe.needsUpdate=!0,Rh(Se,z,V,dn,fe,kt),fe.side=ei,fe.needsUpdate=!0,Jt=!0}}Jt===!0&&(C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot))}M.setRenderTarget(Lt),M.setClearColor(O,$),qt!==void 0&&(V.viewport=qt),M.toneMapping=Dt}function to(T,k,z){let V=k.isScene===!0?k.overrideMaterial:null;for(let F=0,ot=T.length;F<ot;F++){let Mt=T[F],Lt=Mt.object,Dt=Mt.geometry,qt=V===null?Mt.material:V,Jt=Mt.group;Lt.layers.test(z.layers)&&Rh(Lt,k,z,Dt,qt,Jt)}}function Rh(T,k,z,V,F,ot){T.onBeforeRender(M,k,z,V,F,ot),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(M,k,z,V,T,ot),F.transparent===!0&&F.side===un&&F.forceSinglePass===!1?(F.side=Je,F.needsUpdate=!0,M.renderBufferDirect(z,k,V,F,T,ot),F.side=Xn,F.needsUpdate=!0,M.renderBufferDirect(z,k,V,F,T,ot),F.side=un):M.renderBufferDirect(z,k,V,F,T,ot),T.onAfterRender(M,k,z,V,F,ot)}function eo(T,k,z){k.isScene!==!0&&(k=le);let V=Et.get(T),F=m.state.lights,ot=m.state.shadowsArray,Mt=F.state.version,Lt=Pt.getParameters(T,F.state,ot,k,z),Dt=Pt.getProgramCacheKey(Lt),qt=V.programs;V.environment=T.isMeshStandardMaterial?k.environment:null,V.fog=k.fog,V.envMap=(T.isMeshStandardMaterial?B:w).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,qt===void 0&&(T.addEventListener("dispose",Kt),qt=new Map,V.programs=qt);let Jt=qt.get(Dt);if(Jt!==void 0){if(V.currentProgram===Jt&&V.lightsStateVersion===Mt)return Ih(T,Lt),Jt}else Lt.uniforms=Pt.getUniforms(T),T.onBeforeCompile(Lt,M),Jt=Pt.acquireProgram(Lt,Dt),qt.set(Dt,Jt),V.uniforms=Lt.uniforms;let Ut=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=nt.uniform),Ih(T,Lt),V.needsLights=_f(T),V.lightsStateVersion=Mt,V.needsLights&&(Ut.ambientLightColor.value=F.state.ambient,Ut.lightProbe.value=F.state.probe,Ut.directionalLights.value=F.state.directional,Ut.directionalLightShadows.value=F.state.directionalShadow,Ut.spotLights.value=F.state.spot,Ut.spotLightShadows.value=F.state.spotShadow,Ut.rectAreaLights.value=F.state.rectArea,Ut.ltc_1.value=F.state.rectAreaLTC1,Ut.ltc_2.value=F.state.rectAreaLTC2,Ut.pointLights.value=F.state.point,Ut.pointLightShadows.value=F.state.pointShadow,Ut.hemisphereLights.value=F.state.hemi,Ut.directionalShadowMap.value=F.state.directionalShadowMap,Ut.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ut.spotShadowMap.value=F.state.spotShadowMap,Ut.spotLightMatrix.value=F.state.spotLightMatrix,Ut.spotLightMap.value=F.state.spotLightMap,Ut.pointShadowMap.value=F.state.pointShadowMap,Ut.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Jt,V.uniformsList=null,Jt}function Ch(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Fs.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ih(T,k){let z=Et.get(T);z.outputColorSpace=k.outputColorSpace,z.batching=k.batching,z.batchingColor=k.batchingColor,z.instancing=k.instancing,z.instancingColor=k.instancingColor,z.instancingMorph=k.instancingMorph,z.skinning=k.skinning,z.morphTargets=k.morphTargets,z.morphNormals=k.morphNormals,z.morphColors=k.morphColors,z.morphTargetsCount=k.morphTargetsCount,z.numClippingPlanes=k.numClippingPlanes,z.numIntersection=k.numClipIntersection,z.vertexAlphas=k.vertexAlphas,z.vertexTangents=k.vertexTangents,z.toneMapping=k.toneMapping}function yf(T,k,z,V,F){k.isScene!==!0&&(k=le),C.resetTextureUnits();let ot=k.fog,Mt=V.isMeshStandardMaterial?k.environment:null,Lt=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:tr,Dt=(V.isMeshStandardMaterial?B:w).get(V.envMap||Mt),qt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Jt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ut=!!z.morphAttributes.position,ue=!!z.morphAttributes.normal,we=!!z.morphAttributes.color,Se=$n;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Se=M.toneMapping);let dn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=dn!==void 0?dn.length:0,kt=Et.get(V),ei=m.state.lights;if(rt===!0&&(It===!0||T!==v)){let Mn=T===v&&V.id===y;nt.setState(V,T,Mn)}let pe=!1;V.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ei.state.version||kt.outputColorSpace!==Lt||F.isBatchedMesh&&kt.batching===!1||!F.isBatchedMesh&&kt.batching===!0||F.isBatchedMesh&&kt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&kt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&kt.instancing===!1||!F.isInstancedMesh&&kt.instancing===!0||F.isSkinnedMesh&&kt.skinning===!1||!F.isSkinnedMesh&&kt.skinning===!0||F.isInstancedMesh&&kt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&kt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&kt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&kt.instancingMorph===!1&&F.morphTexture!==null||kt.envMap!==Dt||V.fog===!0&&kt.fog!==ot||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==nt.numPlanes||kt.numIntersection!==nt.numIntersection)||kt.vertexAlphas!==qt||kt.vertexTangents!==Jt||kt.morphTargets!==Ut||kt.morphNormals!==ue||kt.morphColors!==we||kt.toneMapping!==Se||kt.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,kt.__version=V.version);let Dn=kt.currentProgram;pe===!0&&(Dn=eo(V,k,F));let hs=!1,xn=!1,hr=!1,Te=Dn.getUniforms(),Hn=kt.uniforms;if(ut.useProgram(Dn.program)&&(hs=!0,xn=!0,hr=!0),V.id!==y&&(y=V.id,xn=!0),hs||v!==T){ut.buffers.depth.getReversed()?(ct.copy(T.projectionMatrix),Up(ct),Np(ct),Te.setValue(L,"projectionMatrix",ct)):Te.setValue(L,"projectionMatrix",T.projectionMatrix),Te.setValue(L,"viewMatrix",T.matrixWorldInverse);let wi=Te.map.cameraPosition;wi!==void 0&&wi.setValue(L,Xt.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&Te.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Te.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,xn=!0,hr=!0)}if(F.isSkinnedMesh){Te.setOptional(L,F,"bindMatrix"),Te.setOptional(L,F,"bindMatrixInverse");let Mn=F.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Te.setValue(L,"boneTexture",Mn.boneTexture,C))}F.isBatchedMesh&&(Te.setOptional(L,F,"batchingTexture"),Te.setValue(L,"batchingTexture",F._matricesTexture,C),Te.setOptional(L,F,"batchingIdTexture"),Te.setValue(L,"batchingIdTexture",F._indirectTexture,C),Te.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Te.setValue(L,"batchingColorTexture",F._colorsTexture,C));let ur=z.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&Wt.update(F,z,Dn),(xn||kt.receiveShadow!==F.receiveShadow)&&(kt.receiveShadow=F.receiveShadow,Te.setValue(L,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Hn.envMap.value=Dt,Hn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&k.environment!==null&&(Hn.envMapIntensity.value=k.environmentIntensity),xn&&(Te.setValue(L,"toneMappingExposure",M.toneMappingExposure),kt.needsLights&&vf(Hn,hr),ot&&V.fog===!0&&yt.refreshFogUniforms(Hn,ot),yt.refreshMaterialUniforms(Hn,V,G,tt,m.state.transmissionRenderTarget[T.id]),Fs.upload(L,Ch(kt),Hn,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fs.upload(L,Ch(kt),Hn,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Te.setValue(L,"center",F.center),Te.setValue(L,"modelViewMatrix",F.modelViewMatrix),Te.setValue(L,"normalMatrix",F.normalMatrix),Te.setValue(L,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Mn=V.uniformsGroups;for(let wi=0,Ei=Mn.length;wi<Ei;wi++){let Ph=Mn[wi];N.update(Ph,Dn),N.bind(Ph,Dn)}}return Dn}function vf(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function _f(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,k,z){Et.get(T.texture).__webglTexture=k,Et.get(T.depthTexture).__webglTexture=z;let V=Et.get(T);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){let z=Et.get(T);z.__webglFramebuffer=k,z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,z=0){R=T,A=k,E=z;let V=!0,F=null,ot=!1,Mt=!1;if(T){let Dt=Et.get(T);if(Dt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(Dt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Dt.__hasExternalTextures)C.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&Et.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let qt=T.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Mt=!0);let Jt=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?F=Jt[k][z]:F=Jt[k],ot=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?F=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?F=Jt[z]:F=Jt,S.copy(T.viewport),D.copy(T.scissor),U=T.scissorTest}else S.copy(j).multiplyScalar(G).floor(),D.copy(bt).multiplyScalar(G).floor(),U=$t;if(ut.bindFramebuffer(L.FRAMEBUFFER,F)&&V&&ut.drawBuffers(T,F),ut.viewport(S),ut.scissor(D),ut.setScissorTest(U),ot){let Dt=Et.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Dt.__webglTexture,z)}else if(Mt){let Dt=Et.get(T.texture),qt=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.__webglTexture,z||0,qt)}y=-1},this.readRenderTargetPixels=function(T,k,z,V,F,ot,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Lt=Lt[Mt]),Lt){ut.bindFramebuffer(L.FRAMEBUFFER,Lt);try{let Dt=T.texture,qt=Dt.format,Jt=Dt.type;if(!Tt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-V&&z>=0&&z<=T.height-F&&L.readPixels(k,z,V,F,Qt.convert(qt),Qt.convert(Jt),ot)}finally{let Dt=R!==null?Et.get(R).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,k,z,V,F,ot,Mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Lt=Lt[Mt]),Lt){let Dt=T.texture,qt=Dt.format,Jt=Dt.type;if(!Tt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-V&&z>=0&&z<=T.height-F){ut.bindFramebuffer(L.FRAMEBUFFER,Lt);let Ut=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(k,z,V,F,Qt.convert(qt),Qt.convert(Jt),0);let ue=R!==null?Et.get(R).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,ue);let we=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Dp(L,we,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(Ut),L.deleteSync(we),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,z=0){T.isTexture!==!0&&(Er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);let V=Math.pow(2,-z),F=Math.floor(T.image.width*V),ot=Math.floor(T.image.height*V),Mt=k!==null?k.x:0,Lt=k!==null?k.y:0;C.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,Mt,Lt,F,ot),ut.unbindTexture()},this.copyTextureToTexture=function(T,k,z=null,V=null,F=0){T.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1],k=arguments[2],F=arguments[3]||0,z=null);let ot,Mt,Lt,Dt,qt,Jt,Ut,ue,we,Se=T.isCompressedTexture?T.mipmaps[F]:T.image;z!==null?(ot=z.max.x-z.min.x,Mt=z.max.y-z.min.y,Lt=z.isBox3?z.max.z-z.min.z:1,Dt=z.min.x,qt=z.min.y,Jt=z.isBox3?z.min.z:0):(ot=Se.width,Mt=Se.height,Lt=Se.depth||1,Dt=0,qt=0,Jt=0),V!==null?(Ut=V.x,ue=V.y,we=V.z):(Ut=0,ue=0,we=0);let dn=Qt.convert(k.format),fe=Qt.convert(k.type),kt;k.isData3DTexture?(C.setTexture3D(k,0),kt=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),kt=L.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let ei=L.getParameter(L.UNPACK_ROW_LENGTH),pe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Dn=L.getParameter(L.UNPACK_SKIP_PIXELS),hs=L.getParameter(L.UNPACK_SKIP_ROWS),xn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);let hr=T.isDataArrayTexture||T.isData3DTexture,Te=k.isDataArrayTexture||k.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Hn=Et.get(T),ur=Et.get(k),Mn=Et.get(Hn.__renderTarget),wi=Et.get(ur.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ei=0;Ei<Lt;Ei++)hr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,F,Jt+Ei),T.isDepthTexture?(Te&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(k).__webglTexture,F,we+Ei),L.blitFramebuffer(Dt,qt,ot,Mt,Ut,ue,ot,Mt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Te?L.copyTexSubImage3D(kt,F,Ut,ue,we+Ei,Dt,qt,ot,Mt):L.copyTexSubImage2D(kt,F,Ut,ue,we+Ei,Dt,qt,ot,Mt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Te?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(kt,F,Ut,ue,we,ot,Mt,Lt,dn,fe,Se.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,F,Ut,ue,we,ot,Mt,Lt,dn,Se.data):L.texSubImage3D(kt,F,Ut,ue,we,ot,Mt,Lt,dn,fe,Se):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,Ut,ue,ot,Mt,dn,fe,Se.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,Ut,ue,Se.width,Se.height,dn,Se.data):L.texSubImage2D(L.TEXTURE_2D,F,Ut,ue,ot,Mt,dn,fe,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,ei),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,hs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xn),F===0&&k.generateMipmaps&&L.generateMipmap(kt),ut.unbindTexture()},this.copyTextureToTexture3D=function(T,k,z=null,V=null,F=0){return T.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,T=arguments[2],k=arguments[3],F=arguments[4]||0),Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,z,V,F)},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){A=0,E=0,R=null,ut.reset(),be.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var ta=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xu=new P,qu=new Ae,Yu=new Ae,Cy=new P,Zu=new Zt,Co=new P,wl=new Yn,Ku=new Zt,El=new Ur,ea=class extends pt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(s),t.ray.intersectsSphere(wl)!==!1&&(Ku.copy(s).invert(),El.copy(t.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,El)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;qu.fromBufferAttribute(s.attributes.skinIndex,t),Yu.fromBufferAttribute(s.attributes.skinWeight,t),Xu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Yu.getComponent(r);if(o!==0){let a=qu.getComponent(r);Zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Cy.copy(Xu).applyMatrix4(Zu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},kr=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},qs=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=qe,h=qe,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ju=new Zt,Iy=new Zt,na=class i{constructor(t=[],e=[]){this.uuid=ki(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Iy;Ju.multiplyMatrices(a,e[r]),Ju.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new qs(e,t,t,Sn,On);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Fr=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new Zt,ju=new Zt,Io=[],Qu=new qn,Py=new Zt,br=new pt,wr=new Yn,_n=class extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Py)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Qu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),wr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),ju.multiplyMatrices(n,Is),br.matrixWorld=ju,br.raycast(t,Io);for(let o=0,a=Io.length;o<a;o++){let l=Io[o];l.instanceId=r,l.object=this,e.push(l)}Io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,qr,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Or=class extends fi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},td=new Zt,Ic=new Ur,Po=new Yn,Lo=new P,ia=class extends je{constructor(t=new ve,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;td.copy(s).invert(),Ic.copy(t.ray).applyMatrix4(td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=f,_=u;p<_;p++){let g=c.getX(p);Lo.fromBufferAttribute(d,g),ed(Lo,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,_=u;p<_;p++)Lo.fromBufferAttribute(d,p),ed(Lo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ed(i,t,e,n,s,r,o){let a=Ic.distanceSqToPoint(i);if(a<e){let l=new P;Ic.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pi=class extends pn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],o=[],a=new P,l=new Zt;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Xe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Xe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Br=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends Br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Do=new P,Sl=new ah,Tl=new ah,Al=new ah,zr=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Do.subVectors(s[0],s[1]).add(s[0]),c=Do);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Do.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Sl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,_,g),Tl.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,_,g),Al.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Tl.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Al.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Sl.calc(l),Tl.calc(l),Al.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ly(i,t){let e=1-i;return e*e*t}function Dy(i,t){return 2*(1-i)*i*t}function Uy(i,t){return i*i*t}function Cr(i,t,e,n){return Ly(i,t)+Dy(i,e)+Uy(i,n)}function Ny(i,t){let e=1-i;return e*e*e*t}function ky(i,t){let e=1-i;return 3*e*e*i*t}function Fy(i,t){return 3*(1-i)*i*i*t}function Oy(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return Ny(i,t)+ky(i,e)+Fy(i,n)+Oy(i,s)}var sa=class extends Tn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lc=class extends Tn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Tn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends Tn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Tn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Tn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y),Cr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(nd(a,l.x,c.x,h.x,d.x),nd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:zr,CubicBezierCurve:sa,CubicBezierCurve3:Lc,EllipseCurve:Br,LineCurve:ra,LineCurve3:Dc,QuadraticBezierCurve:oa,QuadraticBezierCurve3:aa,SplineCurve:la}),Uc=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ca[s.type]().fromJSON(s))}return this}},Hr=class extends Uc{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oa(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new sa(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new la(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Br(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nc=class i extends ve{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new P,f=new at,u=new P,p=new P,_=new P,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-g,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(p)}for(let x=0;x<=e;x++){let b=n+x*h*s,M=Math.sin(b),I=Math.cos(b);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*M,d.y=t[A].y,d.z=t[A].x*I,o.push(d.x,d.y,d.z),f.x=x/e,f.y=A/(t.length-1),a.push(f.x,f.y);let E=l[3*A+0]*M,R=l[3*A+1],y=l[3*A+0]*I;c.push(E,R,y)}}for(let x=0;x<e;x++)for(let b=0;b<t.length-1;b++){let M=b+x*t.length,I=M,A=M+t.length,E=M+t.length+1,R=M+1;r.push(I,A,R),r.push(E,R,A)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ys=class i extends Nc{constructor(t=1,e=1,n=4,s=8){let r=new Hr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Zs=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ee=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,_=[],g=n/2,m=0;x(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2));function x(){let M=new P,I=new P,A=0,E=(e-t)/n;for(let R=0;R<=r;R++){let y=[],v=R/r,S=v*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,O=U*l+a,$=Math.sin(O),H=Math.cos(O);I.x=S*$,I.y=-v*n+g,I.z=S*H,d.push(I.x,I.y,I.z),M.set($,E,H).normalize(),f.push(M.x,M.y,M.z),u.push(U,1-v),y.push(p++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let v=_[y][R],S=_[y+1][R],D=_[y+1][R+1],U=_[y][R+1];(t>0||y!==0)&&(h.push(v,S,U),A+=3),(e>0||y!==r-1)&&(h.push(S,D,U),A+=3)}c.addGroup(m,A,0),m+=A}function b(M){let I=p,A=new at,E=new P,R=0,y=M===!0?t:e,v=M===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*v,0),f.push(0,v,0),u.push(.5,.5),p++;let S=p;for(let D=0;D<=s;D++){let O=D/s*l+a,$=Math.cos(O),H=Math.sin(O);E.x=y*H,E.y=g*v,E.z=y*$,d.push(E.x,E.y,E.z),f.push(0,v,0),A.x=$*.5+.5,A.y=H*.5*v+.5,u.push(A.x,A.y),p++}for(let D=0;D<s;D++){let U=I+D,O=S+D;M===!0?h.push(O,O+1,U):h.push(O+1,O,U),R+=3}c.addGroup(m,R,M===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bn=class i extends Ee{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new P,M=new P,I=new P;for(let A=0;A<e.length;A+=3)u(e[A+0],b),u(e[A+1],M),u(e[A+2],I),l(b,M,I,x)}function l(x,b,M,I){let A=I+1,E=[];for(let R=0;R<=A;R++){E[R]=[];let y=x.clone().lerp(M,R/A),v=b.clone().lerp(M,R/A),S=A-R;for(let D=0;D<=S;D++)D===0&&R===A?E[R][D]=y:E[R][D]=y.clone().lerp(v,D/S)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){let v=Math.floor(y/2);y%2===0?(f(E[R][v+1]),f(E[R+1][v]),f(E[R][v])):(f(E[R][v+1]),f(E[R+1][v+1]),f(E[R+1][v]))}}function c(x){let b=new P;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let x=new P;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=g(x)/2/Math.PI+.5,I=m(x)/Math.PI+.5;o.push(M,1-I)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){let b=o[x+0],M=o[x+2],I=o[x+4],A=Math.max(b,M,I),E=Math.min(b,M,I);A>.9&&E<.1&&(b<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),I<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,b){let M=x*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let x=new P,b=new P,M=new P,I=new P,A=new at,E=new at,R=new at;for(let y=0,v=0;y<r.length;y+=9,v+=6){x.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),A.set(o[v+0],o[v+1]),E.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),I.copy(x).add(b).add(M).divideScalar(3);let S=g(I);_(A,v+0,x,S),_(E,v+2,b,S),_(R,v+4,M,S)}}function _(x,b,M,I){I<0&&x.x===1&&(o[b]=x.x-1),M.x===0&&M.z===0&&(o[b]=I/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Zn=class extends Hr{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hr().fromJSON(s))}return this}},By={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Id(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,f,u;if(n&&(r=Wy(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)d=i[p],f=i[p+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Vr(r,o,e,a,l,u,0),o}};function Id(i,t,e,n,s){let r,o;if(s===ev(i,t,e,n)>0)for(r=t;r<e;r+=n)o=id(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=id(r,i[r],i[r+1],o);return o&&ya(o,o.next)&&(Wr(o),o=o.next),o}function ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ya(e,e.next)||De(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zy(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Hy(i,n,s,r):zy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Wr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vy(ns(i),t,e),Vr(i,t,e,n,s,r,2)):o===2&&Gy(i,t,e,n,s,r):Vr(ns(i),t,e,n,s,r,1);break}}}function zy(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,u=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Ds(s,a,r,l,o,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=a<l?a<c?a:c:l<c?l:c,p=h<d?h<f?h:f:d<f?d:f,_=a>l?a>c?a:c:l>c?l:c,g=h>d?h>f?h:f:d>f?d:f,m=kc(u,p,t,e,n),x=kc(_,g,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=x;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Ds(a,h,l,d,c,f,b.x,b.y)&&De(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=u&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Ds(a,h,l,d,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Ds(a,h,l,d,c,f,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Ds(a,h,l,d,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ya(s,r)&&Pd(s,n,n.next,r)&&Gr(s,r)&&Gr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Wr(n),Wr(n.next),n=i=r),n=n.next}while(n!==i);return ns(n)}function Gy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jy(o,a)){let l=Ld(o,a);o=ns(o,o.next),l=ns(l,l.next),Vr(o,t,e,n,s,r,0),Vr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wy(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Id(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Jy(c));for(s.sort($y),r=0;r<s.length;r++)e=Xy(s[r],e);return e}function $y(i,t){return i.x-t.x}function Xy(i,t){let e=qy(i,t);if(!e)return t;let n=Ld(e,i);return ns(n,n.next),ns(e,e.next)}function qy(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ds(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Gr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Yy(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Yy(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Zy(i,t,e,n){let s=i;do s.z===0&&(s.z=kc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ky(s)}function Ky(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function kc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ds(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qy(i,t)&&(Gr(i,t)&&Gr(t,i)&&tv(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||ya(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ya(i,t){return i.x===t.x&&i.y===t.y}function Pd(i,t,e,n){let s=No(De(i,t,e)),r=No(De(i,t,n)),o=No(De(e,n,i)),a=No(De(e,n,t));return!!(s!==r&&o!==a||s===0&&Uo(i,e,t)||r===0&&Uo(i,n,t)||o===0&&Uo(e,i,n)||a===0&&Uo(e,t,n))}function Uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function No(i){return i>0?1:i<0?-1:0}function Qy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function tv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ld(i,t){let e=new Fc(i.i,i.x,i.y),n=new Fc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function id(i,t,e,n){let s=new Fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ev(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Pr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sd(t),rd(n,t);let o=t.length;e.forEach(sd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rd(n,e[l]);let a=By.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mi=class i extends ve{constructor(t=new Zn([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:nv,b,M=!1,I,A,E,R;m&&(b=m.getSpacedPoints(h),M=!0,f=!1,I=m.computeFrenetFrames(h,!1),A=new P,E=new P,R=new P),f||(g=0,u=0,p=0,_=0);let y=a.extractPoints(c),v=y.shape,S=y.holes;if(!Pr.isClockWise(v)){v=v.reverse();for(let J=0,st=S.length;J<st;J++){let L=S[J];Pr.isClockWise(L)&&(S[J]=L.reverse())}}let U=Pr.triangulateShape(v,S),O=v;for(let J=0,st=S.length;J<st;J++){let L=S[J];v=v.concat(L)}function $(J,st,L){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,L)}let H=v.length,tt=U.length;function G(J,st,L){let Nt,et,Tt,ut=J.x-st.x,Bt=J.y-st.y,Et=L.x-J.x,C=L.y-J.y,w=ut*ut+Bt*Bt,B=ut*C-Bt*Et;if(Math.abs(B)>Number.EPSILON){let Y=Math.sqrt(w),Q=Math.sqrt(Et*Et+C*C),Z=st.x-Bt/Y,Pt=st.y+ut/Y,yt=L.x-C/Q,St=L.y+Et/Q,ee=((yt-Z)*C-(St-Pt)*Et)/(ut*C-Bt*Et);Nt=Z+ut*ee-J.x,et=Pt+Bt*ee-J.y;let nt=Nt*Nt+et*et;if(nt<=2)return new at(Nt,et);Tt=Math.sqrt(nt/2)}else{let Y=!1;ut>Number.EPSILON?Et>Number.EPSILON&&(Y=!0):ut<-Number.EPSILON?Et<-Number.EPSILON&&(Y=!0):Math.sign(Bt)===Math.sign(C)&&(Y=!0),Y?(Nt=-Bt,et=ut,Tt=Math.sqrt(w)):(Nt=ut,et=Bt,Tt=Math.sqrt(w/2))}return new at(Nt/Tt,et/Tt)}let lt=[];for(let J=0,st=O.length,L=st-1,Nt=J+1;J<st;J++,L++,Nt++)L===st&&(L=0),Nt===st&&(Nt=0),lt[J]=G(O[J],O[L],O[Nt]);let mt=[],j,bt=lt.concat();for(let J=0,st=S.length;J<st;J++){let L=S[J];j=[];for(let Nt=0,et=L.length,Tt=et-1,ut=Nt+1;Nt<et;Nt++,Tt++,ut++)Tt===et&&(Tt=0),ut===et&&(ut=0),j[Nt]=G(L[Nt],L[Tt],L[ut]);mt.push(j),bt=bt.concat(j)}for(let J=0;J<g;J++){let st=J/g,L=u*Math.cos(st*Math.PI/2),Nt=p*Math.sin(st*Math.PI/2)+_;for(let et=0,Tt=O.length;et<Tt;et++){let ut=$(O[et],lt[et],Nt);ct(ut.x,ut.y,-L)}for(let et=0,Tt=S.length;et<Tt;et++){let ut=S[et];j=mt[et];for(let Bt=0,Et=ut.length;Bt<Et;Bt++){let C=$(ut[Bt],j[Bt],Nt);ct(C.x,C.y,-L)}}}let $t=p+_;for(let J=0;J<H;J++){let st=f?$(v[J],bt[J],$t):v[J];M?(E.copy(I.normals[0]).multiplyScalar(st.x),A.copy(I.binormals[0]).multiplyScalar(st.y),R.copy(b[0]).add(E).add(A),ct(R.x,R.y,R.z)):ct(st.x,st.y,0)}for(let J=1;J<=h;J++)for(let st=0;st<H;st++){let L=f?$(v[st],bt[st],$t):v[st];M?(E.copy(I.normals[J]).multiplyScalar(L.x),A.copy(I.binormals[J]).multiplyScalar(L.y),R.copy(b[J]).add(E).add(A),ct(R.x,R.y,R.z)):ct(L.x,L.y,d/h*J)}for(let J=g-1;J>=0;J--){let st=J/g,L=u*Math.cos(st*Math.PI/2),Nt=p*Math.sin(st*Math.PI/2)+_;for(let et=0,Tt=O.length;et<Tt;et++){let ut=$(O[et],lt[et],Nt);ct(ut.x,ut.y,d+L)}for(let et=0,Tt=S.length;et<Tt;et++){let ut=S[et];j=mt[et];for(let Bt=0,Et=ut.length;Bt<Et;Bt++){let C=$(ut[Bt],j[Bt],Nt);M?ct(C.x,C.y+b[h-1].y,b[h-1].x+L):ct(C.x,C.y,d+L)}}}q(),rt();function q(){let J=s.length/3;if(f){let st=0,L=H*st;for(let Nt=0;Nt<tt;Nt++){let et=U[Nt];Ot(et[2]+L,et[1]+L,et[0]+L)}st=h+g*2,L=H*st;for(let Nt=0;Nt<tt;Nt++){let et=U[Nt];Ot(et[0]+L,et[1]+L,et[2]+L)}}else{for(let st=0;st<tt;st++){let L=U[st];Ot(L[2],L[1],L[0])}for(let st=0;st<tt;st++){let L=U[st];Ot(L[0]+H*h,L[1]+H*h,L[2]+H*h)}}n.addGroup(J,s.length/3-J,0)}function rt(){let J=s.length/3,st=0;It(O,st),st+=O.length;for(let L=0,Nt=S.length;L<Nt;L++){let et=S[L];It(et,st),st+=et.length}n.addGroup(J,s.length/3-J,1)}function It(J,st){let L=J.length;for(;--L>=0;){let Nt=L,et=L-1;et<0&&(et=J.length-1);for(let Tt=0,ut=h+g*2;Tt<ut;Tt++){let Bt=H*Tt,Et=H*(Tt+1),C=st+Nt+Bt,w=st+et+Bt,B=st+et+Et,Y=st+Nt+Et;Xt(C,w,B,Y)}}}function ct(J,st,L){l.push(J),l.push(st),l.push(L)}function Ot(J,st,L){Ht(J),Ht(st),Ht(L);let Nt=s.length/3,et=x.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);le(et[0]),le(et[1]),le(et[2])}function Xt(J,st,L,Nt){Ht(J),Ht(st),Ht(Nt),Ht(st),Ht(L),Ht(Nt);let et=s.length/3,Tt=x.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);le(Tt[0]),le(Tt[1]),le(Tt[3]),le(Tt[1]),le(Tt[2]),le(Tt[3])}function Ht(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function le(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return iv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ca[s.type]().fromJSON(s)),new i(n,t.options)}},nv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-d),new at(f,1-p),new at(_,1-m)]:[new at(a,1-l),new at(h,1-d),new at(u,1-p),new at(g,1-m)]}};function iv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ks=class i extends ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$r=class i extends ha{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ua=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new P,p=new at;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let x=m+g,b=x,M=x+n+1,I=x+n+2,A=x+1;a.push(b,M,A),a.push(M,I,A)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ce=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new P,f=new P,u=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let x=[],b=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let A=I/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(A+M,1-b),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let b=h[m][x+1],M=h[m][x],I=h[m+1][x],A=h[m+1][x+1];(m!==0||o>0)&&u.push(b,M,A),(m!==n-1||l<Math.PI)&&u.push(M,I,A)}this.setIndex(u),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fe=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,d=new P,f=new P;for(let u=0;u<=n;u++)for(let p=0;p<=s;p++){let _=p/s*r,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=s;p++){let _=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,m=(s+1)*(u-1)+p,x=(s+1)*u+p;o.push(_,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var da=class i extends ve{constructor(t=new aa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new at,h=new P,d=[],f=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2));function _(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),x(),m()}function g(b){h=t.getPointAt(b/e,h);let M=o.normals[b],I=o.binormals[b];for(let A=0;A<=s;A++){let E=A/s*Math.PI*2,R=Math.sin(E),y=-Math.cos(E);l.x=y*M.x+R*I.x,l.y=y*M.y+R*I.y,l.z=y*M.z+R*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let I=(s+1)*(b-1)+(M-1),A=(s+1)*b+(M-1),E=(s+1)*b+M,R=(s+1)*(b-1)+M;p.push(I,A,R),p.push(A,E,R)}}function x(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var is=class extends fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gi=class extends fi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};function ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends Js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,a=2*e-n;break;case Jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:o=t,l=2*n-e;break;case Jh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-u)*g+(1.5+u)*_+.5*p,M=u*g-u*_;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+x*o[c+I]+b*o[l+I]+M*o[d+I];return r}},Bc=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},zc=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case fc:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[f+p]||_!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=fc;var ss=class extends zn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Vo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends zn{};Hc.prototype.ValueTypeName="color";var Vc=class extends zn{};Vc.prototype.ValueTypeName="number";var Gc=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ye.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends zn{InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends zn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Vo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends zn{};Wc.prototype.ValueTypeName="vector";var $c=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}},rv=new $c,Xc=class{constructor(t){this.manager=t!==void 0?t:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},js=class extends pa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rl=new Zt,od=new P,ad=new P,qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yc=class extends qc{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lh="\\[\\]\\.:\\/",ov=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",av="[^"+lh.replace("\\.","")+"]",lv=/((?:WC+[\/:])*)/.source.replace("WC",ch),cv=/(WCOD+)?/.source.replace("WCOD",av),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),dv=new RegExp("^"+lv+cv+hv+uv+"$"),fv=["material","materials","bones","map"],Zc=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(t){let e=dv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Zc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc);function va(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ve,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Dd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);let p=Dd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Dd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new _e(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);a.setComponent(f+d,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ud=new Zt,Nd=new Ye,kd=new rn,Fd=new P,Od=new P;function it(i,t,{p:e=[0,0,0],r:n=[0,0,0],s=[1,1,1]}={}){let r=i.index?i.toNonIndexed():i.clone();r.deleteAttribute("uv"),kd.set(n[0],n[1],n[2]),Nd.setFromEuler(kd),Fd.set(s[0],s[1],s[2]),Od.set(e[0],e[1],e[2]),Ud.compose(Od,Nd,Fd),r.applyMatrix4(Ud);let o=new xt(t),a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=o.r,l[c*3+1]=o.g,l[c*3+2]=o.b;return r.setAttribute("color",new _e(l,3)),r}function Ue(i){let t=va(i,!1);return t.computeBoundingSphere(),t}var hh=7,Jn=()=>(hh=hh*16807%2147483647)/2147483647,Ze=(i,t=16,e=12)=>new Ce(i,t,e),he=(i,t,e,n=20)=>new Ee(i,t,e,n),Ft={};function Bd(){hh=7;{let i=[];i.push(it(he(.42,.38,.16,24),"#e99a45",{p:[0,.08,0]})),i.push(it(he(.47,.47,.05,10),"#62cf45",{p:[0,.18,0],r:[0,.3,0]})),i.push(it(he(.45,.45,.13,24),"#6a3418",{p:[0,.26,0]})),i.push(it(new de(.72,.035,.72),"#ffcd2b",{p:[0,.34,0],r:[0,Math.PI/4,0]})),i.push(it(he(.42,.42,.05,20),"#ff4b3a",{p:[0,.38,0]}));let t=new Ce(.45,24,10,0,Math.PI*2,0,Math.PI/2);i.push(it(t,"#f3a64c",{p:[0,.4,0],s:[1,.72,1]}));for(let e=0;e<9;e++){let n=Jn()*Math.PI*2,s=.12+Jn()*.22,r=.4+Math.sqrt(Math.max(0,.45*.45-s*s))*.72;i.push(it(Ze(.028,6,4),"#fff4d8",{p:[Math.cos(n)*s,r,Math.sin(n)*s],s:[1,.6,1.6],r:[0,n,0]}))}Ft.burger=Ue(i)}{let i=[];i.push(it(new Fe(.27,.14,12,28),"#e7a65a",{})),i.push(it(new Fe(.27,.142,12,28),"#ff7ac0",{p:[0,0,.045],s:[1.02,1.02,.62]}));let t=["#ffffff","#ffe14d","#59d8ff","#7cf07c","#b07cff"];for(let e=0;e<16;e++){let n=Jn()*Math.PI*2,s=.2+Jn()*.15;i.push(it(new de(.06,.016,.016),t[e%t.length],{p:[Math.cos(n)*s,Math.sin(n)*s,.135],r:[0,0,Jn()*3]}))}Ft.donut=Ue(i)}{let i=[];i.push(it(he(.5,.5,.07,3),"#ffd257",{p:[0,0,0],s:[.62,1,1],r:[0,Math.PI/2,0]})),i.push(it(new Ys(.07,.48,4,8),"#d6863a",{p:[-.25,.02,0],r:[Math.PI/2,0,0]})),i.push(it(he(.07,.07,.02,14),"#e2343a",{p:[0,.045,.06]})),i.push(it(he(.06,.06,.02,14),"#e2343a",{p:[-.12,.045,-.12]})),i.push(it(he(.055,.055,.02,14),"#e2343a",{p:[.12,.045,-.02]})),i.push(it(he(.05,.05,.02,14),"#e2343a",{p:[-.1,.045,.16]})),i.push(it(Ze(.03,6,4),"#4fbf45",{p:[.05,.05,-.1]})),i.push(it(Ze(.03,6,4),"#4fbf45",{p:[-.05,.05,.12]})),Ft.pizza=Ue(i)}{let i=[];for(let t=0;t<9;t++){let e=(Jn()-.5)*.26,n=(Jn()-.5)*.14;i.push(it(new de(.055,.42,.055),"#ffd84a",{p:[e,.36+Jn()*.08,n],r:[(Jn()-.5)*.4,0,(Jn()-.5)*.5]}))}i.push(it(he(.24,.17,.38,4),"#ff3b48",{p:[0,.19,0],r:[0,Math.PI/4,0]})),i.push(it(new de(.16,.12,.02),"#ffd23f",{p:[0,.2,.152]})),Ft.fries=Ue(i)}{let i=[];i.push(it(he(.08,.12,.38,10),"#a6e86e",{p:[0,.19,0]})),i.push(it(he(.04,.05,.2,8),"#a6e86e",{p:[.1,.36,0],r:[0,0,-.6]})),i.push(it(he(.04,.05,.2,8),"#a6e86e",{p:[-.1,.36,0],r:[0,0,.6]})),[[0,.55,0,.22],[.17,.47,.05,.17],[-.17,.47,.05,.17],[.08,.5,-.13,.16],[-.09,.49,-.12,.16],[0,.45,.16,.15]].forEach(([e,n,s,r],o)=>i.push(it(Ze(r,12,9),o%2?"#2f9e4a":"#38b453",{p:[e,n,s]}))),Ft.broccoli=Ue(i)}{let i=[];i.push(it(Ze(.3,20,14),"#ff3d5a",{p:[0,.3,0],s:[1,.92,1]})),i.push(it(Ze(.07,8,6),"#ff9aa8",{p:[.12,.42,.2],s:[1,.6,.4]})),i.push(it(he(.02,.025,.14,6),"#6b3a1e",{p:[0,.6,0],r:[0,0,.2]})),i.push(it(Ze(.08,8,6),"#4fd05a",{p:[.08,.62,0],s:[1.3,.35,.7],r:[0,0,.4]})),Ft.apple=Ue(i)}{let i=[];i.push(it(new Bn(.13,.7,12),"#ff7a12",{p:[.05,.36,0],r:[Math.PI,0,.75]}));for(let t=0;t<3;t++)i.push(it(new Fe(.1-t*.025,.012,4,12),"#e0600a",{p:[.08-t*.12,.4+t*.12-.12,0],r:[Math.PI/2,.75,0]}));for(let t=0;t<4;t++)i.push(it(new Bn(.04,.34,6),t%2?"#3db54a":"#55d062",{p:[-.2-t*.02,.66+t%2*.03,(t-1.5)*.04],r:[(t-1.5)*.3,0,.75+(t-1.5)*.25]}));Ft.carrot=Ue(i)}{let i=[];i.push(it(new Ee(.42,.42,.12,16,1,!1,0,Math.PI),"#ff4f6a",{r:[0,Math.PI/2,Math.PI/2],p:[0,.05,0]})),i.push(it(new Ee(.47,.47,.1,16,1,!1,0,Math.PI),"#3fbf55",{r:[0,Math.PI/2,Math.PI/2],p:[0,.04,-.012]}));for(let t=0;t<5;t++){let e=.4+t*.55;i.push(it(Ze(.025,6,4),"#2a1740",{p:[Math.cos(e)*.25,.05+Math.sin(e)*.25,.065],s:[.7,1.2,.5]}))}Ft.melon=Ue(i)}{let i=[];i.push(it(he(.3,.3,.07,28),"#ffb72e",{r:[Math.PI/2,0,0]})),i.push(it(he(.23,.23,.09,28),"#ffd84f",{r:[Math.PI/2,0,0]}));let t=new Zn;for(let n=0;n<10;n++){let s=n/10*Math.PI*2+Math.PI/2,r=n%2?.06:.14;n===0?t.moveTo(Math.cos(s)*r,Math.sin(s)*r):t.lineTo(Math.cos(s)*r,Math.sin(s)*r)}let e=new mi(t,{depth:.11,bevelEnabled:!1});e.translate(0,0,-.055),i.push(it(e,"#fff3b0",{})),Ft.coin=Ue(i)}{let i=[];i.push(it(new Fe(.17,.055,10,24),"#ffc93c",{p:[0,.22,0]})),i.push(it(he(.045,.045,.5,10),"#ffc93c",{p:[0,-.15,0]})),i.push(it(new de(.14,.06,.06),"#ffb72e",{p:[.07,-.32,0]})),i.push(it(new de(.1,.06,.06),"#ffb72e",{p:[.05,-.2,0]})),i.push(it(Ze(.07,10,8),"#ff5fa2",{p:[0,.22,0],s:[1,1,.6]})),Ft.key=Ue(i)}Ft.gem=Ue([it(new $r(.28,0),"#ff5fd2",{s:[1,1.3,1]})]);{let i=new Ce(1,24,16).toNonIndexed();i.deleteAttribute("uv");let t=i.attributes.position,e=new Float32Array(t.count*3),n=new xt("#2f8cff"),s=new xt("#ffffff"),r=new xt("#ff4b6e"),o=new xt("#ffd23f");for(let a=0;a<t.count;a+=3){let l=(t.getX(a)+t.getX(a+1)+t.getX(a+2))/3,c=(t.getZ(a)+t.getZ(a+1)+t.getZ(a+2))/3,h=(t.getY(a)+t.getY(a+1)+t.getY(a+2))/3,d=Math.atan2(c,l),f=Math.floor((d+Math.PI)/(Math.PI*2)*6)%6,u=[n,s,r,s,o,s][f];Math.abs(h)>.9&&(u=s);for(let p=0;p<3;p++)u.toArray(e,(a+p)*3)}i.setAttribute("color",new _e(e,3)),Ft.ball=i}{let i=[];i.push(it(new Ys(.28,.9,6,12),"#ff5fb0",{r:[0,0,Math.PI/2],s:[.35,1,1]})),i.push(it(new Ys(.2,.7,6,12),"#ffffff",{p:[0,.07,0],r:[0,0,Math.PI/2],s:[.2,1,1]})),i.push(it(he(.16,.16,.14,14),"#2a1740",{p:[-.62,-.03,0],r:[Math.PI/2,0,0]})),i.push(it(he(.16,.16,.14,14),"#2a1740",{p:[.62,-.03,0],r:[Math.PI/2,0,0]})),i.push(it(he(.08,.08,.16,10),"#18f0ff",{p:[-.62,-.03,0],r:[Math.PI/2,0,0]})),i.push(it(he(.08,.08,.16,10),"#18f0ff",{p:[.62,-.03,0],r:[Math.PI/2,0,0]})),Ft.board=Ue(i)}{let i=[];i.push(it(new Fe(.28,.1,10,20,Math.PI),"#ff3b48",{r:[0,0,Math.PI]})),i.push(it(he(.1,.1,.16,12),"#e9eef7",{p:[-.28,.08,0]})),i.push(it(he(.1,.1,.16,12),"#e9eef7",{p:[.28,.08,0]})),Ft.magnet=Ue(i)}{let i=[],t=["#ff8fc7","#fff1e0","#8fd8ff","#fff1e0","#ffd96b"];for(let e=0;e<5;e++)i.push(it(he(.5,.5,.42,20),t[e],{p:[0,.21+e*.44,0]})),i.push(it(new Fe(.47,.05,6,20),"#ffffff",{p:[0,.43+e*.44,0],r:[Math.PI/2,0,0]}));i.push(it(Ze(.16,10,8),"#ff3b5c",{p:[0,2.35,0]})),Ft.pillar=Ue(i)}{let i=[];i.push(it(he(.55,.55,1.3,20),"#ff4b6e",{r:[0,0,Math.PI/2]})),i.push(it(he(.58,.58,.16,20),"#ffd23f",{p:[.62,0,0],r:[0,0,Math.PI/2]})),i.push(it(he(.58,.58,.16,20),"#ffd23f",{p:[-.62,0,0],r:[0,0,Math.PI/2]})),Ft.hammerHead=Ue(i)}{let i=[];i.push(it(new Ce(4,14,8,0,Math.PI*2,0,Math.PI/2),"#ffe1a1",{s:[1.3,.35,1]}));for(let t=0;t<6;t++)i.push(it(he(.22-t*.02,.26-t*.02,.9,8),t%2?"#a5683a":"#8c5530",{p:[Math.sin(t*.25)*.3,1.6+t*.85,0],r:[0,0,-t*.06]}));for(let t=0;t<7;t++){let e=t/7*Math.PI*2;i.push(it(new Bn(.5,3.2,4),t%2?"#38c15a":"#2ea84d",{p:[.8+Math.cos(e)*1.2,6.2,Math.sin(e)*1.2],r:[Math.sin(e)*1.25,0,-Math.cos(e)*1.25],s:[1,1,.25]}))}i.push(it(Ze(.35,8,6),"#6b3a1e",{p:[.9,6,.25]})),i.push(it(Ze(.35,8,6),"#6b3a1e",{p:[.6,6,-.3]})),Ft.island=Ue(i)}{let i=[];i.push(it(he(.9,1.1,1.2,14),"#ff4b6e",{p:[0,.4,0]})),i.push(it(he(.95,.95,.35,14),"#ffffff",{p:[0,.6,0]})),i.push(it(he(.12,.12,2.4,6),"#ffffff",{p:[0,2,0]})),i.push(it(Ze(.35,10,8),"#ffd23f",{p:[0,3.3,0]})),Ft.buoy=Ue(i)}Ft.iceberg=Ue([it(new Ks(3,0),"#f2fbff",{s:[1.4,1.1,1]}),it(new Ks(2,0),"#cfeeff",{p:[2.5,-.5,1],s:[1,1.3,1]}),it(new Bn(1.2,3,5),"#ffffff",{p:[-1,2.8,0]})]),Ft.neon=Ue([it(he(.5,.7,10,6),"#241a5a",{p:[0,5,0]}),it(new Fe(1.1,.12,6,20),"#ff4fd8",{p:[0,7,0],r:[Math.PI/2,0,0]}),it(new Fe(.9,.12,6,20),"#18f0ff",{p:[0,4.5,0],r:[Math.PI/2,0,0]}),it(new $r(.9,0),"#ffe14d",{p:[0,11,0]})]),Ft.planet=Ue([it(Ze(4,20,14),"#ff9fd6",{}),it(new Fe(6,.5,4,40),"#ffd36b",{r:[1.2,.3,0],s:[1,1,.2]}),it(Ze(1.2,10,8),"#ffb3e0",{p:[2,2.6,2.3]})]);{let i=[];[[0,0,0,2.2],[2.2,-.3,.3,1.7],[-2.2,-.4,.2,1.6],[1,1.1,-.2,1.5],[-1,.9,.4,1.4],[3.6,-.6,0,1],[-3.6,-.7,0,.95]].forEach(([e,n,s,r])=>i.push(it(Ze(r,12,9),"#ffffff",{p:[e,n,s],s:[1,.8,.8]}))),Ft.cloud=Ue(i)}return Ft.cube=new de(1,1,1),Ft.puff=new Ks(1,1),Ft.star=(()=>{let i=new Zn;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.45:1;t===0?i.moveTo(Math.cos(e)*n,Math.sin(e)*n):i.lineTo(Math.cos(e)*n,Math.sin(e)*n)}return new mi(i,{depth:.3,bevelEnabled:!1})})(),Ft}var Zr=["burger","donut","pizza","fries"],zd=["broccoli","apple","carrot","melon"],uh={burger:["#f3a64c","#6a3418","#62cf45","#ffcd2b"],donut:["#ff7ac0","#e7a65a","#59d8ff","#ffffff"],pizza:["#ffd257","#e2343a","#d6863a"],fries:["#ffd84a","#ff3b48"],broccoli:["#38b453","#2f9e4a","#a6e86e"],apple:["#ff3d5a","#4fd05a","#ff9aa8"],carrot:["#ff8a1f","#45c24f"],melon:["#ff4f6a","#3fbf55"]};function dh(i,t){let e=`chest_${i}${t?"_open":""}`;if(Ft[e])return Ft[e];let n={wood:["#c07a3a","#8a5128","#ffd23f"],silver:["#b9c6e0","#7f8db0","#5ac8fa"],gold:["#ffc93c","#e0a21c","#ff5fa2"],key:["#9b5cff","#6b3ccf","#ffd23f"]}[i]||["#c07a3a","#8a5128","#ffd23f"],s=[];s.push(it(new de(1.2,.62,.8),n[0],{p:[0,.31,0]}));for(let l of[-.42,.42])s.push(it(new de(.12,.64,.84),n[2],{p:[l,.31,0]}));s.push(it(new de(1.24,.08,.84),n[1],{p:[0,.62,0]}));let r=[];r.push(it(new Ee(.4,.4,1.2,20,1,!1,0,Math.PI),n[0],{r:[0,0,Math.PI/2],s:[1,1,1]}));for(let l of[-.42,.42])r.push(it(new Ee(.42,.42,.12,20,1,!1,0,Math.PI),n[2],{p:[l,0,0],r:[0,0,Math.PI/2]}));let o=Ue(r);if(t?(o.translate(0,0,.4),o.rotateX(-1.9),o.translate(0,.66,-.4)):o.translate(0,.66,0),s.push(o),s.push(it(new de(.2,.26,.08),n[2],{p:[0,t?.5:.62,.42]})),s.push(it(Ze(.05,8,6),"#2a1740",{p:[0,t?.48:.6,.47]})),t){s.push(it(Ze(.5,16,10),"#ffe680",{p:[0,.6,0],s:[1,.35,.65]}));for(let l=0;l<7;l++)s.push(it(he(.12,.12,.04,14),"#ffc93c",{p:[-.36+l*.12,.75+l%2*.05,-.05+l%3*.08],r:[Math.PI/2-.4,0,(l-3)*.2]}))}let a=Ue(s);return Ft[e]=a,a}function Hd(i){return .5*(1-Math.cos(i*Math.PI*2))}function Vd(i,t,e=140){let n=Math.ceil((i+e- -30)/.5)+2,s=new Float32Array(n),r=new Float32Array(n);for(let o=0;o<n;o++){let a=-30+o*.5;for(let l of t){if(a<=l.d||a>=l.d+l.len)continue;let c=(a-l.d)/l.len;l.kind==="hill"?r[o]+=l.amp*Hd(c):l.kind==="curve"?s[o]+=l.amp*Hd(c):l.kind==="wiggle"&&(s[o]+=l.amp*Math.sin(c*Math.PI*2)*Math.sin(c*Math.PI))}}return{xo:s,h:r,n,features:t}}var jn={x:0,y:0,dx:0,dy:0};function _a(i,t){if(!i)return jn.x=jn.y=jn.dx=jn.dy=0,jn;let e=(t- -30)/.5,n=Math.floor(e);n<0&&(n=0),n>i.n-2&&(n=i.n-2);let s=Math.max(0,Math.min(1,e-n));return jn.x=i.xo[n]+(i.xo[n+1]-i.xo[n])*s,jn.y=i.h[n]+(i.h[n+1]-i.h[n])*s,jn.dx=(i.xo[n+1]-i.xo[n])/.5,jn.dy=(i.h[n+1]-i.h[n])/.5,jn}function Ma(i,t,e,n,s){let r=_a(i,e),o=Math.sqrt(1+r.dx*r.dx);return s.x=r.x+t/o,s.y=r.y+n,s.z=-e+t*r.dx/o,s}function nr(i,t){return-Math.atan(_a(i,t).dx)}function Gd(i,t){return Math.atan(_a(i,t).dy)}function Kr(i,t){return _a(i,t).y}function Wd(i,t,e){let n=[],r=t-34;if(r<=74)return n;let o=Math.min(1,(i-1)/12),a=34+e()*15,l=e()<.5?-1:1;for(;a<r-50;){let c=55+e()*45;if(a+c>r)break;let h=e()<.35+.2*o,d=(h?2.6+e()*1.6:3.2+e()*2.6)*(.95+.35*o)*l;n.push({kind:h?"wiggle":"curve",d:a,len:c,amp:d}),l=-l,a+=c+8+e()*30}for(a=44+e()*25;a<r-40;){let c=38+e()*34;if(a+c>r)break;let d=i>=2&&e()<.33?-(.9+e()*.6):(1.8+e()*1.6)*(1+.45*o);n.push({kind:"hill",d:a,len:c,amp:d}),a+=c+6+e()*30}return n}function ba(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fh(i){if(i%5===0)return"boss";if(i===1)return"smash";if(i===2)return"squeeze";if(i===3)return"scale";let t=["smash","squeeze","smash","scale","squeeze","scale","smash","squeeze"];return t[(i*7+3)%t.length]}function ph(i){let t=Math.floor(i/5);return Math.min(260,105+t*14)}var Fi=me.TRACK_W/2;function $d(i){let t=ba(i*7919+13),e=y=>y[Math.floor(t()*y.length)],n=(y,v)=>y+t()*(v-y),s=(y,v)=>Math.floor(n(y,v+1)),r=fh(i),o=330+Math.min(260,i*9),a=12.5+Math.min(5.5,(i-1)*.14),l={level:i,length:o,speed:a,theme:fr(i),goal:{type:r,target:0},items:[],coins:[],gates:[],walls:[],balls:[],hammers:[],gaps:[],pads:[],ramps:[],powers:[],keys:[]};r==="scale"&&(l.goal.target=5*s(16,Math.min(40,20+i))),r==="boss"&&(l.goal.target=ph(i));let c=y=>i>=y,h=r==="squeeze"?-1:1,d=(y,v,S,D=0)=>l.items.push({k:y,x:v,d:S,y:D}),f=()=>e(Zr),u=()=>e(zd),p=(y,v,S=.9)=>l.coins.push({x:y,d:v,y:S}),_={line(y){let v=e([-2.6,-1.3,0,1.3,2.6]),S=t()<.5,D=s(5,8),U=S?f():u();for(let O=0;O<D;O++)d(U,v,y+O*2.3);return D*2.3+6},split(y){let v=s(5,8),S=t()<.5,D=f(),U=u();for(let O=0;O<v;O++)d(D,S?-2.2:2.2,y+O*2.3),d(U,S?2.2:-2.2,y+O*2.3);return v*2.3+6},zigzag(y){let v=s(8,12),S=t()<.5?f():u(),D=t()*6;for(let U=0;U<v;U++)d(S,Math.sin(U*.55+D)*2.8,y+U*2);return v*2+6},row(y){let v=t()<.55,S=f(),D=u(),U=s(1,3);for(let O=0;O<U;O++)for(let $=0;$<5;$++){let H=v?($+O)%2===0?S:D:O%2===0?S:D;d(H,-3.2+$*1.6,y+O*3.2)}return U*3.2+7},pyramid(y){let v=e([-2.2,0,2.2]),S=t()<.6?f():u();d(S,v-.55,y),d(S,v+.55,y),d(S,v,y,.75);let D=S==="burger"||Zr.includes(S)?u():f(),U=v===0?e([-2.6,2.6]):-v;return d(D,U-.55,y+1),d(D,U+.55,y+1),d(D,U,y+1,.75),9},coins(y){let v=e([-2.6,-1.3,0,1.3,2.6]),S=s(6,10);for(let D=0;D<S;D++)p(v,y+D*1.7);return S*1.7+4},gate(y){return l.gates.push({d:y+2,opts:g(),mystery:!1}),16},gate2(y){l.gates.push({d:y+2,opts:g(),mystery:!1}),l.gates.push({d:y+15,opts:g(),mystery:!1});for(let v=0;v<4;v++)p(e([-2.6,0,2.6]),y+6+v*1.6);return 29},gate1(y){let v=e([[{op:"+",v:10},{op:"+",v:25}],[{op:"+",v:15},{op:"x",v:2}],[{op:"x",v:2},{op:"+",v:5}],[{op:"+",v:30},{op:"+",v:10}]]).map(S=>({...S}));return l.gates.push({d:y+2,opts:v,mystery:!1}),16},wall(y){let v=t()<.5,D=Math.round(((r==="squeeze"?45:60)+Math.min(140,i*4)+s(-10,30))/5)*5;l.walls.push({d:y+3,x0:v?-Fi+2.6:-Fi,x1:v?Fi:Fi-2.6,req:D});let U=v?1.2:-1.2;for(let O=0;O<5;O++)p(U,y+6+O*1.6);return 16},balls(y){let v=i>14&&t()<.5?2:1;for(let S=0;S<v;S++)l.balls.push({d:y+4+S*9,x:0,amp:n(2.2,3),freq:n(1.1,1.8),phase:t()*6});for(let S=0;S<4;S++)p(e([-2.6,2.6]),y+2+S*3);return 10+v*9},hammer(y){l.hammers.push({d:y+4,phase:t()*6,speed:n(1.6,2.3)});for(let v=0;v<4;v++)d(t()<.5?f():u(),e([-2.8,2.8]),y+1+v*2.2);return 14},gap(y){let v=e([-1.6,0,1.6]),S=n(1.15,1.7);return l.gaps.push({d:y+4,x:v,w:S}),13},pads(y){let v=s(14,22),S=t()<.5;return l.pads.push({d:y,len:v,x0:S?-Fi:.15,x1:S?-.15:Fi,kind:"gym"}),l.pads.push({d:y,len:v,x0:S?.15:-Fi,x1:S?Fi:-.15,kind:"buffet"}),v+7},ramp(y){let v=e([-2.2,0,2.2]);l.ramps.push({d:y+2,x:v});for(let S=0;S<9;S++){let D=S/8;p(v,y+6+S*2.2,1.2+Math.sin(D*Math.PI)*4.2)}return 30},power(y){l.powers.push({d:y+2,x:e([-2.2,0,2.2]),kind:t()<.6?"board":"magnet"});for(let v=0;v<8;v++)p(e([-2.8,-1.4,0,1.4,2.8]),y+8+v*2.2);return 24}};function g(){let y=Math.min(1.8,1+i*.03),v=U=>Math.round(U*y/5)*5,S=[[{op:"+",v:v(20)},{op:"-",v:v(15)}],[{op:"+",v:v(30)},{op:"-",v:v(25)}],[{op:"x",v:2},{op:"\xF7",v:2}],[{op:"+",v:v(15)},{op:"x",v:2}],[{op:"-",v:v(15)},{op:"\xF7",v:2}],[{op:"+",v:v(40)},{op:"-",v:v(10)}],[{op:"-",v:v(35)},{op:"+",v:v(10)}]];c(9)&&i!==10&&S.push([{op:"x",v:3},{op:"-",v:v(30)}],[{op:"\xF7",v:3},{op:"+",v:v(25)}]);let D=e(S).map(U=>({...U}));return t()<.5&&D.reverse(),i>=10&&t()<.3&&D.splice(1,0,h>0?{op:"+",v:v(10)}:{op:"-",v:v(10)}),c(13)&&t()<.25&&(D[Math.floor(t()*D.length)]={op:"?",v:0}),D}let m=[],x=(y,v)=>{for(let S=0;S<v;S++)m.push(y)};r==="smash"||r==="boss"?(x("line",3),x("row",3),x("pyramid",2),x("zigzag",2),x("split",2)):r==="squeeze"?(x("line",3),x("row",3),x("pyramid",2),x("zigzag",2),x("split",3)):(x("line",2),x("row",2),x("split",4),x("zigzag",2),x("pyramid",1)),x("coins",2),c(2)&&x("gate",6),c(4)&&x("gate2",2),c(3)&&x("wall",r==="smash"||r==="boss"?3:2),c(4)&&x("balls",2),c(7)&&x("pads",2),c(8)&&x("power",1),c(9)&&x("ramp",2),c(11)&&x("hammer",2),c(12)&&x("gap",r==="squeeze"?3:1);let b=22,M="",I=0;if(i===1){let y=["row","gate1","line","coins","pyramid","gate1","zigzag","row","gate1","pyramid","coins","split","row","gate1","line","row"],v=0;for(;b<o-20;){let S=y[v++%y.length];b+=_[S](b)}}else for(;b<o-22;){let y=e(m),v=0;for(;y===M&&v++<5||(y==="gate"||y==="gate2")&&I<22&&v++<8;)y=e(m);c(2)&&I>48&&(y="gate");let S=_[y](b);y==="gate"||y==="gate2"?I=0:I+=S,M=y,b+=S}c(2)?l.gates.push({d:o-12,opts:g()}):_.gate1(o-14);let A=ba(i*31337+7);l.path=Vd(o,Wd(i,o,A));let E=i%4===2?2:1;for(let y=0;y<E;y++)for(let v=0;v<20;v++){let S=o*(.3+t()*.55),D=e([-2.4,0,2.4]);if(!(l.walls.some(O=>Math.abs(S-O.d)<3)||l.gates.some(O=>Math.abs(S-O.d)<3)||l.gaps.some(O=>Math.abs(S-O.d)<3)||l.keys.some(O=>Math.abs(S-O.d)<25))){l.keys.push({d:S,x:D});break}}let R=(y,v)=>l.walls.some(S=>Math.abs(v-S.d)<1.6&&y>S.x0-.5&&y<S.x1+.5)||l.gaps.some(S=>Math.abs(v-S.d)<1.8)||l.gates.some(S=>Math.abs(v-S.d)<1.4)||l.ramps.some(S=>v>S.d-1.5&&v<S.d+2.5&&Math.abs(y-S.x)<1.6)||l.pads.some(S=>v>S.d-1&&v<S.d+S.len+1)||l.keys.some(S=>Math.abs(v-S.d)<1.2&&Math.abs(y-S.x)<1.2);return l.items=l.items.filter(y=>y.d<o-4&&!R(y.x,y.d)),l.coins=l.coins.filter(y=>y.d<o-4&&(y.y>2||!R(y.x,y.d))),l.items.sort((y,v)=>y.d-v.d),l.coins.sort((y,v)=>y.d-v.d),l.gates.sort((y,v)=>y.d-v.d),l}function mh(i,t){switch(t.op){case"+":return i+t.v;case"-":return i-t.v;case"x":return i*t.v;case"\xF7":return i/t.v;default:return i}}function Xd(i=Math.random){let t=[{op:"+",v:40},{op:"-",v:30},{op:"x",v:2},{op:"\xF7",v:2},{op:"+",v:60},{op:"-",v:50}];return t[Math.floor(i()*t.length)]}var xi=0,os=1,ir=2,Ta=3;var ie=(i,t,e)=>i+(t-i)*e,Sa=i=>Math.max(0,Math.min(1,i)),Ie=(i,t,e)=>{let n=Sa((e-i)/(t-i));return n*n*(3-2*n)};function pv(i){let t=i==="boy",e=t?.205:.185,n={pelvis:[0,1.02,0],spine:[0,1.2,0],chest:[0,1.4,0],neck:[0,1.585,-.005],head:[0,1.68,0],headC:[0,1.785,.012]};for(let s of[1,-1]){let r=s>0?"L":"R";n["shoulder"+r]=[s*e,1.535,-.01],n["elbow"+r]=[s*(e+.185),1.315,-.02],n["wrist"+r]=[s*(e+.345),1.125,0],n["hand"+r]=[s*(e+.405),1.05,.012],n["hip"+r]=[s*(t?.09:.095),.965,0],n["knee"+r]=[s*.11,.54,.015],n["ankle"+r]=[s*.115,.095,-.02],n["toe"+r]=[s*.12,.025,.12]}return n}var Jr=["root","hips","spine","chest","neck","head","upperArmL","forearmL","handL","upperArmR","forearmR","handR","thighL","shinL","footL","thighR","shinR","footR"],mv={hips:"root",spine:"hips",chest:"spine",neck:"chest",head:"neck",upperArmL:"chest",forearmL:"upperArmL",handL:"forearmL",upperArmR:"chest",forearmR:"upperArmR",handR:"forearmR",thighL:"hips",shinL:"thighL",footL:"shinL",thighR:"hips",shinR:"thighR",footR:"shinR"},gv=Object.fromEntries(Jr.map((i,t)=>[i,t]));function xv(i){return{root:[0,0,0],hips:i.pelvis,spine:i.spine,chest:i.chest,neck:i.neck,head:i.head,upperArmL:i.shoulderL,forearmL:i.elbowL,handL:i.wristL,upperArmR:i.shoulderR,forearmR:i.elbowR,handR:i.wristR,thighL:i.hipL,shinL:i.kneeL,footL:i.ankleL,thighR:i.hipR,shinR:i.kneeR,footR:i.ankleR}}function Jd(i){let t=xv(i),e={};for(let n of Jr){let s=new kr;s.name=n,e[n]=s}for(let n of Jr){if(n==="root")continue;let s=mv[n],r=t[n],o=t[s];e[n].position.set(r[0]-o[0],r[1]-o[1],r[2]-o[2]),e[s].add(e[n])}return{bones:e,list:Jr.map(n=>e[n]),skeleton:new na(Jr.map(n=>e[n]))}}var vh=class{constructor(){this.parts=[]}add(t,e=!1){let n=t(0,0,0),s=t(1,0,0),r=t(0,1,0),o=t(0,0,1);this.parts.push({base:n,fat:s,thin:r,jig:o,cloth:e})}build(){let t=0,e=0;for(let M of this.parts)t+=M.base.pos.length/3,e+=M.base.idx.length;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t*3),l=new Float32Array(t*3),c=new Uint16Array(t*4),h=new Float32Array(t*4),d=new Uint8Array(t),f=new Float32Array(t),u=t>65535?new Uint32Array(e):new Uint16Array(e),p=0,_=0,g=-1;for(let M of this.parts){let I=M.base;M.cloth&&g<0&&(g=_);let A=I.pos.length/3;for(let E=0;E<A*3;E++)n[p*3+E]=I.pos[E],a[p*3+E]=M.fat.pos[E],l[p*3+E]=M.thin.pos[E],s[p*3+E]=M.fat.pos[E]-I.pos[E],r[p*3+E]=M.thin.pos[E]-I.pos[E],o[p*3+E]=M.jig.pos[E]-I.pos[E];for(let E=0;E<A;E++){let R=I.w[E],y=0;for(let[,v]of R)y+=v;for(let v=0;v<4;v++)v<R.length&&(c[(p+E)*4+v]=gv[R[v][0]],h[(p+E)*4+v]=R[v][1]/y);d[p+E]=typeof I.region=="function"?I.region(E):I.region,f[p+E]=I.cheek?I.cheek[E]:0}for(let E=0;E<I.idx.length;E++)u[_+E]=I.idx[E]+p;p+=A,_+=I.idx.length}let m=new ve;m.setAttribute("position",new _e(n,3)),m.setIndex(new _e(u,1)),m.computeVertexNormals();let x=m.attributes.normal.array,b=M=>{let I=new ve;I.setAttribute("position",new _e(M,3)),I.setIndex(new _e(u,1)),I.computeVertexNormals();let A=I.attributes.normal.array,E=new Float32Array(A.length);for(let R=0;R<A.length;R++)E[R]=A[R]-x[R];return E};return m.setAttribute("skinIndex",new Gs(c,4)),m.setAttribute("skinWeight",new Vt(h,4)),m.morphAttributes.position=[new Vt(s,3),new Vt(r,3),new Vt(o,3)],m.morphAttributes.normal=[new Vt(b(a),3),new Vt(b(l),3),new Vt(new Float32Array(t*3),3)],m.morphTargetsRelative=!0,g<0&&(g=e),m.addGroup(0,g,0),m.addGroup(g,e-g,1),m.computeBoundingSphere(),m.boundingSphere.radius+=1.2,{geo:m,region:d,cheek:f,n:t}}};function jd(i,t,e,n,s=0){let r=[];for(let o=0;o<i-1;o++)for(let a=0;a<t;a++){let l=s+o*t+a,c=s+o*t+(a+1)%t,h=s+(o+1)*t+a,d=s+(o+1)*t+(a+1)%t;r.push(l,h,c,c,h,d)}return r}function Qd(i,t){let e=[],n=i.length;for(let s=0;s<n-1;s++){let r=i[Math.max(0,s-1)],o=i[s],a=i[s+1],l=i[Math.min(n-1,s+2)];for(let c=0;c<t;c++){let h=c/t,d=h*h,f=d*h;e.push(o.map((u,p)=>.5*(2*o[p]+(-r[p]+a[p])*h+(2*r[p]-5*o[p]+4*a[p]-l[p])*d+(-r[p]+3*o[p]-3*a[p]+l[p])*f)))}}return e.push(i[n-1].slice()),e}var tf=[[1.625,.045,.045,.045,-.005,1.9,2,1.9],[1.595,.07,.055,.055,-.008,2.1,2.2,2],[1.565,.135,.068,.066,-.012,2.3,2.2,2.1],[1.53,.172,.08,.074,-.012,2.35,2.3,2.3],[1.47,.164,.098,.082,-.006,2.6,2.8,2.6],[1.4,.152,.104,.088,0,2.6,3,2.8],[1.33,.133,.092,.084,0,3.1,4,3.1],[1.24,.113,.08,.075,0,3.6,5.6,3.5],[1.14,.126,.083,.08,0,3.8,6.3,3.7],[1.05,.158,.088,.098,-.004,3.3,5,3.9],[.97,.158,.082,.1,-.01,3,3.6,4],[.91,.13,.07,.08,-.01,2.6,2.8,3.2],[.875,.075,.045,.05,-.01,2.2,2.2,2.4],[.858,.01,.008,.008,-.01,1,1,1]],yv=[[1.625,.055,.055,.055,-.005,1.8,1.9,1.8],[1.595,.085,.06,.06,-.008,2,2,1.9],[1.565,.16,.075,.072,-.012,2.2,2.1,2],[1.53,.196,.088,.08,-.012,2.25,2.2,2.2],[1.47,.182,.1,.088,-.006,2.1,2.5,2.3],[1.4,.168,.1,.09,0,2.4,3,2.6],[1.33,.152,.092,.086,0,2.8,4.2,3],[1.24,.135,.088,.08,0,3.2,5.6,3.3],[1.14,.135,.09,.082,0,3.4,6.2,3.4],[1.05,.145,.088,.092,-.004,3.1,4.8,3.6],[.97,.142,.08,.092,-.01,2.8,3.4,3.6],[.91,.122,.068,.076,-.01,2.5,2.7,3],[.875,.075,.045,.05,-.01,2.2,2.2,2.4],[.858,.01,.008,.008,-.01,1,1,1]],on=56;function jr(i,t,e,n,s,r,o){let[a,l,c,h,d,f,u,p]=i,_=1-.2*n*(a<1.5&&a>.9?1:.3),g=l*ie(1,f,e)*_,m=c*ie(1,u,e)*_,x=h*ie(1,p,e)*_,b=Math.sin(t),M=Math.cos(t),I=ie(x,m,Ie(-.35,.35,M)),A=g*b,E=d+I*M,R=a;if(s){let y=1+e*1.6,v=.032*(1+e*1.3);for(let S of[1,-1]){let D=Math.exp(-(((A-S*.066*y)/(.05*y))**2)-((a-1.405)/(.05+e*.03))**2)*Math.max(0,M)**1.4;E+=v*D}}if(o){let y=Math.exp(-(((a-1.15)/.13)**2))*Math.max(0,M);E+=.06*y,R-=.04*y}if(r){let y=b/Math.max(g,1e-4),v=M/Math.max(I,1e-4),S=Math.hypot(y,v)||1;A+=y/S*r,E+=v/S*r}return[A,R,E]}function _h(i){return i>1.6?[["neck",Ie(1.6,1.64,i)],["chest",1-Ie(1.6,1.64,i)]]:i>1.32?[["chest",1]]:i>1.2?[["chest",Ie(1.2,1.32,i)],["spine",1-Ie(1.2,1.32,i)]]:i>1.06?[["spine",Ie(1.06,1.2,i)],["hips",1-Ie(1.06,1.2,i)]]:[["hips",1]]}function wa(i,{yTop:t=9,yBot:e=-9,margin:n=0,region:s=xi,roll:r=!1,skirtTo:o=null,flare:a=.26}={}){let l=i!=="boy",h=Qd(l?tf:yv,5).filter(d=>d[0]<=t+1e-6&&d[0]>=e-1e-6);return(d,f,u)=>{let p=[],_=[],g=[],m=[],x=h.slice(),b=null;if(o!=null){x=h.filter(y=>y[0]>=.94);let E=x[x.length-1],R=16;for(let y=1;y<=R;y++){let v=y/R,S=ie(E[0],o,v);x.push([S,E[1],E[2],E[3],E[4],E[5],E[6],E[7],v])}b={w:0,f:0,b:0}}let M=[];if(b){for(let E of x){let R=1-.2*f,y=E[1]*ie(1,E[5],d)*R,v=E[2]*ie(1,E[6],d)*R,S=E[3]*ie(1,E[7],d)*R;E[0]<1.36&&(y=Math.max(y,b.w),v=Math.max(v,b.f),S=Math.max(S,b.b));let D=Ie(1.13,1,E[0]);y=Math.max(y,(.205+.33*d)*D),v=Math.max(v,.1*D),S=Math.max(S,.115*D),E[0]<1.36&&(b.w=y,b.f=v,b.b=S),M.push([y,v,S])}for(let E=0;E<4;E++){let R=M.map(y=>y.slice());for(let y=1;y<M.length-1;y++)if(!(x[y][0]>=1.36))for(let v=0;v<3;v++)M[y][v]=Math.max(R[y][v],.25*R[y-1][v]+.5*R[y][v]+.25*R[y+1][v])}}for(let E=0;E<x.length;E++){let R=x[E],y=R;if(b){let v=Math.pow(Sa((1.08-y[0])/(1.08-o)),1.7),S=1+v*a*1.25,[D,U,O]=M[E];y=[y[0],D*S,U*(1+v*a),O*S,y[4],1,1,1]}m.push(y[0]);for(let v=0;v<on;v++){let S=v/on*Math.PI*2,D;if(!b||R[0]>=1.36)D=jr(R,S,d,f,l,n,u);else if(D=jr(y,S,0,0,!1,n,0),R[8]===void 0){let O=jr(R,S,d,f,l,n,u),$=Math.hypot(D[0],D[2]-y[4]);Math.hypot(O[0],O[2]-y[4])>$&&(D=O)}p.push(...D);let U=_h(y[0]);if(o!=null&&y[0]<1){let O=Sa((1-y[0])/(1-o)),$=Math.max(0,Math.cos(S)),H=O*(.25+.45*$)*(.55+.45*Math.abs(Math.sin(S))),tt=Math.sin(S),G=Sa(.5+tt*1.5);U=[["hips",1-H],["thighL",H*G],["thighR",H*(1-G)]]}_.push(U),g.push(0)}}let I=x.length;if(r)for(let E of[0,I-1]){let R=x[E],y=E===0?-1:1;for(let v=0;v<on;v++){let S=v/on*Math.PI*2,D=jr(R,S,d,f,l,n-.012,u);D[1]+=y*.012,p.push(...D),_.push(_[E*on+v]),g.push(-1)}}let A=jd(I,on,!1,!1);if(r){let E=I*on,R=E+on;for(let y=0;y<on;y++){let v=(y+1)%on;A.push(E+y,y,E+v,E+v,y,v);let S=(I-1)*on;A.push(S+y,R+y,S+v,S+v,R+y,R+v)}}else if(t>=1.62){let E=p.length/3,R=x[0];p.push(0,R[0]+.005,R[4]),_.push(_h(R[0])),g.push(0);for(let y=0;y<on;y++)A.push(E,y,(y+1)%on)}if(e<=.86&&o==null){let E=p.length/3,R=x[I-1];p.push(0,R[0]-.004,R[4]),_.push([["hips",1]]),g.push(0);let y=(I-1)*on;for(let v=0;v<on;v++)A.push(y+v,E,y+(v+1)%on)}return{pos:new Float32Array(p),idx:A,w:_,region:s,cheek:Float32Array.from(g)}}}function vv(i){let t=[0,0,1];Math.abs(i[2])>.9&&(t=[1,0,0]);let e=[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],n=Math.hypot(...e);e=e.map(r=>r/n);let s=[e[1]*i[2]-e[2]*i[1],e[2]*i[0]-e[0]*i[2],e[0]*i[1]-e[1]*i[0]];return n=Math.hypot(...s),s=s.map(r=>r/n),s[2]<0&&(s=s.map(r=>-r)),e=[s[1]*i[2]-s[2]*i[1],s[2]*i[0]-s[0]*i[2],s[0]*i[1]-s[1]*i[0]],[e,s]}function Oi(i,t,e,{rings:n=34,segs:s=26,region:r=xi,margin:o=0,t0:a=0,t1:l=1,capStart:c=!1,capEnd:h=!0,startIn:d=0}={}){let f=i.map(g=>g.slice());if(d){let g=[f[0][0]-f[1][0],f[0][1]-f[1][1],f[0][2]-f[1][2]],m=Math.hypot(...g);f[0]=[f[0][0]+g[0]/m*d,f[0][1]+g[1]/m*d,f[0][2]+g[2]/m*d]}let u=[0];for(let g=1;g<f.length;g++)u.push(u[g-1]+Math.hypot(f[g][0]-f[g-1][0],f[g][1]-f[g-1][1],f[g][2]-f[g-1][2]));let p=u[u.length-1],_=g=>{let m=g*p,x=1;for(;x<u.length-1&&u[x]<m;)x++;let b=(m-u[x-1])/Math.max(1e-6,u[x]-u[x-1]),M=f[x-1],I=f[x],A=[I[0]-M[0],I[1]-M[1],I[2]-M[2]],E=Math.hypot(...A);return[[M[0]+(I[0]-M[0])*b,M[1]+(I[1]-M[1])*b,M[2]+(I[2]-M[2])*b],A.map(R=>R/E)]};return(g,m)=>{let x=[],b=[],M=[];for(let R=0;R<n;R++)M.push(ie(a,l,R/(n-1)));let I=0,A=(R,y=1,v=0)=>{let[S,D]=_(R),[U,O]=vv(D),[$,H,tt=0]=t(R,g,m);for(let G=0;G<s;G++){let lt=G/s*Math.PI*2,mt=Math.cos(lt),j=Math.sin(lt),bt=mt<0?-mt*tt:0,$t=($+o)*y,q=(H+o+bt)*y;x.push(S[0]+U[0]*j*$t+O[0]*mt*q+D[0]*v,S[1]+U[1]*j*$t+O[1]*mt*q+D[1]*v,S[2]+U[2]*j*$t+O[2]*mt*q+D[2]*v),b.push(e(R))}I++};for(let R of M)A(R);if(h){let[R]=t(l,g,m);for(let y of[.92,.72,.4])A(l,y,Math.sqrt(1-y*y)*(R+o))}let E=jd(I,s,!1,!1);if(h){let[R,y]=_(l),[v]=t(l,g,m),S=x.length/3;x.push(R[0]+y[0]*(v+o),R[1]+y[1]*(v+o),R[2]+y[2]*(v+o)),b.push(e(l));let D=(I-1)*s;for(let U=0;U<s;U++)E.push(D+U,S,D+(U+1)%s)}if(c){let[R]=_(a),y=x.length/3;x.push(R[0],R[1],R[2]),b.push(e(a));for(let v=0;v<s;v++)E.push(y,v,(v+1)%s)}return{pos:new Float32Array(x),idx:E,w:b,region:r}}}function _v(i){let t=i==="boy",e=new Ce(1,48,34),n=e.attributes.position.array.slice(),s=Array.from(e.index.array);e.dispose();let r=[.102,.128,.118],o=[0,1.785,.012];return a=>{let l=new Float32Array(n.length),c=new Float32Array(n.length/3);for(let d=0;d<n.length;d+=3){let f=n[d],u=n[d+1],p=n[d+2],_=Ie(.05,-.95,u);if(f*=1-(t?.16:.24)*_+a*.45*_,p*=1-.06*_+a*.3*_,p>0&&(p+=.08*Math.exp(-((f/.35)**2)-((u+.72)/.25)**2)),p>0&&(p+=.15*Math.exp(-((f/.11)**2)-((u+.05)/.2)**2)*p),u<-.55){let g=Ie(-.55,-.95,u);u-=a*.25*g,p+=a*.2*g*Math.max(0,p+.3)}l[d]=o[0]+f*r[0],l[d+1]=o[1]+u*r[1],l[d+2]=o[2]+p*r[2];for(let g of[1,-1]){let m=(n[d]-g*.56)/.26,x=(n[d+1]+.3)/.2;n[d+2]>.3&&(c[d/3]=Math.max(c[d/3],Math.exp(-(m*m+x*x))))}}let h=Array.from({length:n.length/3},(d,f)=>l[f*3+1]<1.7?[["neck",.5],["head",.5]]:[["head",1]]);return{pos:l,idx:s,w:h,region:xi,cheek:c}}}function gh(i,t,e,n,{seg:s=20,fatScale:r=1.25,rot:o=null}={}){let a=new Ce(1,s,Math.max(8,Math.round(s*.7)));o&&a.rotateX(o[0]).rotateY(o[1]).rotateZ(o[2]);let l=a.attributes.position.array.slice(),c=Array.from(a.index.array);return a.dispose(),h=>{let d=ie(1,r,h),f=new Float32Array(l.length);for(let u=0;u<l.length;u+=3)f[u]=i[0]+l[u]*t[0]*d,f[u+1]=i[1]+l[u+1]*t[1]*(.5+.5*d),f[u+2]=i[2]+l[u+2]*t[2]*d;return{pos:f,idx:c,w:Array.from({length:l.length/3},()=>[[e,1]]),region:n}}}function qd(i){return(t,e,n)=>{let s=ie(i?.092:.09,i?.06:.056,Ie(0,.46,t)),r=.016*Math.exp(-(((t-.66)/.1)**2)),o=ie(.052,.031,Ie(.52,1,t))+r*.6,a=t<.5?s:ie(s,o,Ie(.44,.56,t)),l=t<.5?ie(3,2.2,t/.5):ie(2.2,1.5,(t-.5)/.5);return a*=ie(1,l,e)*(1-.18*n),[a,a*.97,r*ie(1,2,e)]}}function Yd(i){return i<.08?[["hips",1-Ie(0,.08,i)],["thigh",Ie(0,.08,i)]]:i<.45?[["thigh",1]]:i<.56?[["thigh",1-Ie(.45,.56,i)],["shin",Ie(.45,.56,i)]]:i<.96?[["shin",1]]:[["shin",.6],["foot",.4]]}function Zd(i){let t=i?1.12:1;return(e,n,s)=>{let r=ie(.05,.036,Ie(.05,.5,e))*t,o=(ie(.036,.024,Ie(.55,1,e))+.006*Math.exp(-(((e-.66)/.1)**2)))*t,a=e<.53?r:ie(r,o,Ie(.48,.58,e)),l=e<.53?ie(2.7,2.2,e/.53):ie(2.1,1.45,(e-.53)/.47);return a*=ie(1,l,n)*(1-.15*s),[a,a*.95,0]}}function Kd(i){return i<.1?[["chest",1-Ie(-.05,.1,i)],["upperArm",Ie(-.05,.1,i)]]:i<.47?[["upperArm",1]]:i<.58?[["upperArm",1-Ie(.47,.58,i)],["forearm",Ie(.47,.58,i)]]:i<.95?[["forearm",1]]:[["forearm",.5],["hand",.5]]}var Ea=(i,t)=>e=>i(e).map(([n,s])=>[n==="thigh"||n==="shin"||n==="foot"||n==="upperArm"||n==="forearm"||n==="hand"?n+t:n,s]),xh=new Map;function ef(i){if(xh.has(i))return xh.get(i);let t=i==="boy",e=pv(i),n=new vh;n.add(wa(i,{region:xi})),n.add(Oi([e.neck,[0,1.73,.005]],(o,a,l)=>[ie(t?.055:.046,t?.05:.042,o)*ie(1,2.4-o*.6,a)*(1-.1*l),ie(t?.055:.046,t?.05:.042,o)*ie(1,2.4-o*.6,a),0],o=>[["neck",1-o*.5],["head",o*.5]],{rings:10,segs:28,capEnd:!1})),n.add(_v(i));for(let o of[1,-1]){let a=o>0?"L":"R";n.add(gh([o*.1,1.777,0],[.015,.03,.022],"head",xi,{seg:14,fatScale:1.2})),n.add(Oi([e["hip"+a].map((f,u)=>u===1?f+.03:f),e["knee"+a],e["ankle"+a]],qd(t),Ea(Yd,a),{rings:42,segs:28,capEnd:!0})),n.add(Oi([e["shoulder"+a],e["elbow"+a],e["wrist"+a]],Zd(t),Ea(Kd,a),{rings:34,segs:24,capEnd:!1,startIn:.05}));{let f=e["shoulder"+a];n.add(gh([f[0]-o*.01,f[1]-.005,f[2]],[.056,.05,.052].map(u=>u*(t?1.12:1)),"upperArm"+a,xi,{seg:24,fatScale:2.5}))}let l=e["wrist"+a],c=e["hand"+a];n.add(Oi([l,c],(f,u)=>[ie(.028,.03,Math.sin(f*Math.PI))*(t?1.12:1)*ie(1,1.4,u),.016*(t?1.12:1)*ie(1,1.4,u),0],()=>[["hand"+a,1]],{rings:10,segs:16,capEnd:!0,startIn:.015})),n.add(gh([l[0]+o*.014,1.1,.03],[.011,.022,.011],"hand"+a,xi,{seg:10,fatScale:1.4,rot:[.3,0,o*.5]}));let h=e["ankle"+a],d=e["toe"+a];n.add(Oi([[h[0],.075,-.045],[d[0],.03,d[2]]],(f,u)=>[ie(t?.045:.034,t?.04:.026,f)*ie(1,1.35,u),ie(t?.04:.03,.02,f)*ie(1,1.2,u),0],()=>[["foot"+a,1]],{rings:12,segs:18,region:Ta,capEnd:!0,capStart:!0})),t||n.add(Oi([[o*.115,.07,-.05],[o*.115,0,-.06]],()=>[.011,.011,0],()=>[["foot"+a,1]],{rings:4,segs:10,region:Ta,capEnd:!0}))}if(i==="dress"){n.add(wa(i,{yTop:1.47,margin:.007,region:os,skirtTo:.62,flare:.3}),!0);for(let o of[1,-1])n.add((a,l,c)=>{let d=Qd(tf,5),f=x=>d.reduce((b,M)=>Math.abs(M[0]-x)<Math.abs(b[0]-x)?M:b),u=[],p=[],_=16,g=.012;for(let x=0;x<=_;x++){let b=x/_,M=1.465+Math.sin(b*Math.PI)*.1,I=ie(.45,Math.PI-.5,b)*(o>0?1:-1),A=f(M).slice();for(let E of[-1,1]){let R=I+E*g/Math.max(.05,A[1]*ie(1,A[5],a)),y=jr(A,R,a,l,!0,.008,c);u.push(...y),p.push(_h(M))}}let m=[];for(let x=0;x<_;x++){let b=x*2;m.push(b,b+2,b+1,b+1,b+2,b+3),m.push(b,b+1,b+2,b+1,b+3,b+2)}return{pos:new Float32Array(u),idx:m,w:p,region:os}},!0)}else{n.add(wa(i,{yTop:t?1.585:1.56,yBot:1.05,margin:.013,region:os}),!0),n.add(wa(i,{yTop:1.14,margin:.008,region:ir,yBot:.858}),!0);for(let o of[1,-1]){let a=o>0?"L":"R";n.add(Oi([e["shoulder"+a],e["elbow"+a],e["wrist"+a]],Zd(t),Ea(Kd,a),{rings:10,segs:24,region:os,margin:.009,t0:0,t1:t?.33:.26,capEnd:!1,startIn:.06}),!0),n.add(Oi([e["hip"+a].map((l,c)=>c===1?l+.03:l),e["knee"+a],e["ankle"+a]],qd(t),Ea(Yd,a),{rings:12,segs:28,region:ir,margin:.01,t0:0,t1:t?.34:.24,capEnd:!1}),!0)}}let r={...n.build(),J:e};return xh.set(i,r),r}var yh=new Map;function nf(i){if(yh.has(i))return yh.get(i);let t=[0,1.785,.012],e=[],n=c=>{c.deleteAttribute("uv"),e.push((c.index,c))},s=(c=.5,h=-.55,d=.013,f=.008)=>{let u=new Ce(1,48,24,0,Math.PI*2,0,Math.PI*c);u.scale(.102+d,.128+d,.118+d),u.rotateX(h),u.translate(t[0],t[1]+f,t[2]-.01),n(u);let p=new Ce(1,32,20);p.scale(.104,.112,.1),p.translate(0,1.772,-.04),n(p)},r=(c,h,d=[0,0,0],f=28)=>{let u=new Ce(1,f,Math.round(f*.7));u.scale(h[0],h[1],h[2]),u.rotateX(d[0]).rotateY(d[1]).rotateZ(d[2]),u.translate(c[0],c[1],c[2]),n(u)},o=(c,h,d,f,u=18)=>{let p=new P(h[0]-c[0],h[1]-c[1],h[2]-c[2]),_=new Ee(f,d,p.length(),u,1,!1);_.translate(0,p.length()/2,0);let g=new Ye().setFromUnitVectors(new P(0,1,0),p.clone().normalize());_.applyQuaternion(g),_.translate(c[0],c[1],c[2]),n(_),r(h,[f,f,f],[0,0,0],14)},a=(c=1)=>r([.025*c,1.872,.09],[.085,.024,.034],[.2,0,-.22*c]);if(i==="afro")r([0,1.85,-.02],[.17,.16,.16],[0,0,0],40);else if(i==="short"||i==="spiky"||i==="topknot")s(.47,-.6,.01,.01),r([.02,1.875,.085],[.075,.022,.03],[.15,0,-.15]);else if(i==="bob"){s(.5,-.5,.014,.008);let c=new Ce(1,40,24,Math.PI*.58,Math.PI*1.84,Math.PI*.3,Math.PI*.42);c.scale(.132,.12,.128),c.translate(0,1.79,-.008),n(c),a(1)}else s(.5,-.55,.013,.008),a(i==="ponytail"?-1:1);if(i==="bun"){r([0,1.93,-.05],[.068,.064,.068],[0,0,0],32);let c=new Fe(.05,.012,10,28);c.rotateX(Math.PI/2-.5),c.translate(0,1.895,-.035),n(c)}if(i==="ponytail"&&(r([0,1.85,-.118],[.032,.032,.032]),o([0,1.85,-.13],[0,1.62,-.17],.045,.02)),i==="long"){r([0,1.66,-.08],[.12,.2,.06],[.08,0,0],36);for(let c of[1,-1])o([c*.095,1.8,.02],[c*.11,1.57,0],.03,.022)}if(i==="braids")for(let c of[1,-1])for(let h=0;h<6;h++)r([c*(.08+h*.005),1.74-h*.05,-.085+h*.006],[.028-h*.002,.03-h*.002,.028-h*.002],[0,0,0],16);if(i==="spiky")for(let c=0;c<9;c++){let h=c/9*Math.PI*2,d=[Math.cos(h)*.05,1.895,-.012+Math.sin(h)*.05],f=new Bn(.03,.08,10);f.translate(0,.04,0),f.rotateX(-.35+Math.sin(h)*.5),f.rotateZ(-Math.cos(h)*.6),f.translate(d[0],d[1],d[2]),n(f)}i==="topknot"&&r([0,1.94,-.02],[.04,.045,.04]);let l=va(e,!1);return e.forEach(c=>c.dispose()),yh.set(i,l),l}var Bi=null;function sf(){if(Bi)return Bi;let i=new Uint8Array([110,170,225,255]);return Bi=new qs(i,4,1,qr),Bi.minFilter=qe,Bi.magFilter=qe,Bi.generateMipmaps=!1,Bi.needsUpdate=!0,Bi}function sr(i,t=.32,e="#ffffff"){return i.userData.rim={value:new xt(e).multiplyScalar(t)},i.onBeforeCompile=n=>{n.uniforms.uRim=i.userData.rim,n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform vec3 uRim;
void main() {`).replace("#include <opaque_fragment>",`{
          float rimF = 1.0 - max(dot(normalize(vViewPosition), normal), 0.0);
          outgoingLight += uRim * smoothstep(0.62, 0.9, rimF);
        }
        #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"rim"+t.toFixed(2),i}var Mh=new Map;function Yt(i,{rim:t=.28,emissive:e=null,vertexColors:n=!1,transparent:s=!1,opacity:r=1,side:o=Xn}={}){let a=`${i}|${t}|${e}|${n}|${s}|${r}|${o}`;if(Mh.has(a))return Mh.get(a);let l=new gi({color:i,gradientMap:sf(),vertexColors:n,transparent:s,opacity:r,side:o});return e&&(l.emissive=new xt(e),l.emissiveIntensity=1),t>0&&sr(l,t),Mh.set(a,l),l}function rr(i,t={}){let{rimStrength:e=.28,...n}=t,s=new gi({color:i,gradientMap:sf(),...n});return e>0&&sr(s,e),s}function as(i,{w:t=512,h:e=256,bg:n=null,fg:s="#ffffff",stroke:r="#2a1740",strokeW:o=14,font:a="Lilita One",size:l=150,radius:c=40,border:h=null,sub:d=null,subSize:f=60}={}){let u=document.createElement("canvas");u.width=t,u.height=e;let p=u.getContext("2d");n&&(p.fillStyle=n,Mv(p,6,6,t-12,e-12,c),p.fill(),h&&(p.lineWidth=12,p.strokeStyle=h,p.stroke())),p.textAlign="center",p.textBaseline="middle",p.lineJoin="round";let _=Array.isArray(i)?i:[i],g=d?e*.42:e*.53;_.forEach((x,b)=>{p.font=`${l}px "${a}", sans-serif`;let M=g+(b-(_.length-1)/2)*l*.95;r&&(p.lineWidth=o,p.strokeStyle=r,p.strokeText(x,t/2,M)),p.fillStyle=s,p.fillText(x,t/2,M)}),d&&(p.font=`${f}px "${a}", sans-serif`,p.lineWidth=o*.6,p.strokeStyle=r,p.strokeText(d,t/2,e*.8),p.fillStyle=s,p.fillText(d,t/2,e*.8));let m=new pi(u);return m.colorSpace=Le,m.anisotropy=4,m}function Mv(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function bh(i,t,e=2,n=64){let s=document.createElement("canvas");s.width=8,s.height=n*e;let r=s.getContext("2d");for(let a=0;a<e;a++)r.fillStyle=a%2===0?i:t,r.fillRect(0,a*n,8,n);let o=new pi(s);return o.colorSpace=Le,o.wrapS=o.wrapT=Ui,o.magFilter=qe,o}function wh(i="#ffffff",t="#2a1740",e=8){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=128/e;for(let a=0;a<e;a++)for(let l=0;l<e;l++)s.fillStyle=(l+a)%2?i:t,s.fillRect(l*r,a*r,r,r);let o=new pi(n);return o.colorSpace=Le,o.wrapS=o.wrapT=Ui,o.magFilter=qe,o}var bv=.7,Aa=null;function rf(){return Aa||(Aa={sphere:new Ce(1,20,14),sphereLo:new Ce(1,10,8),box:new de(1,1,1),cyl:new Ee(1,1,1,18),cone:new Bn(1,1,12),torus:new Fe(1,.12,8,28),ring:new Fe(1,.22,10,32),star:(()=>{let i=new Zn;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.45:1;t===0?i.moveTo(Math.cos(e)*n,Math.sin(e)*n):i.lineTo(Math.cos(e)*n,Math.sin(e)*n)}return new mi(i,{depth:.3,bevelEnabled:!1})})(),hairCap:new Ce(1,24,12,0,Math.PI*2,0,Math.PI*.42)},Aa)}function wv(i){return i.gender==="boy"?"boy":i.dress?"dress":"girl"}var yi=class{constructor(t,{shadows:e=!0}={}){this.shadows=e,this.root=new ge,this.weight=50,this.f=bn(50),this.fv=0,this.t=dr(50),this.phase=0,this.time=Math.random()*10,this.mode="idle",this.modeTime=0,this.gulp=0,this.mouthOpen=0,this.blink=0,this.nextBlink=2,this.jig={x:0,v:0},this.jig2={x:0,v:0},this.steer=0,this.speed01=1,this.push=0,this.build(t)}stdMat(t,e={}){let n=new is({color:t,roughness:.62,metalness:0,...e});return sr(n,.16),this.mats.push(n),n}part(t,e,n,{p:s=[0,0,0],s:r=[1,1,1],r:o=[0,0,0],shadow:a=!1}={}){let l=new pt(t,e);return l.position.set(s[0],s[1],s[2]),l.scale.set(r[0],r[1],r[2]),l.rotation.set(o[0],o[1],o[2]),l.castShadow=a&&this.shadows,n.add(l),l}dispose(){this.mats.forEach(t=>t.dispose()),this.geo&&this.geo.dispose(),this.root.clear()}build(t){this.halo=null,this.body&&(this.root.remove(this.body),this.mats.forEach(j=>j.dispose()),this.geo&&this.geo.dispose()),this.skin=t,this.mats=[];let e=wv(t),n=ef(e),s=rf(),r=new ve,o=n.geo;for(let j of["position","normal","skinIndex","skinWeight"])r.setAttribute(j,o.attributes[j]);r.setIndex(o.index),r.morphAttributes=o.morphAttributes,r.morphTargetsRelative=!0,r.boundingSphere=o.boundingSphere;let a=new Float32Array(n.n*3),l=new xt(t.skin),c=new xt(t.acc.includes("mawashi")?t.skin:t.top),h=new xt(t.acc.includes("mawashi")?t.accColor||"#5b3ccf":t.bottom),d=new xt(t.shoes),f=new xt("#ff7f8e"),u=new xt("#2a1f2a"),p=t.acc.includes("stripes"),_=o.attributes.position.array,g=new xt;for(let j=0;j<n.n;j++){let bt=n.region[j],$t=bt===os?c:bt===ir?h:bt===Ta?d:l;p&&(bt===os||bt===ir)&&Math.floor(_[j*3+1]/.085)%2===0&&($t=u),g.copy($t),bt===xi&&n.cheek[j]>.01&&g.lerp(f,n.cheek[j]*.45),n.cheek[j]<0&&g.multiplyScalar(.62),bt===ir&&g.multiplyScalar(.92+.08*Math.min(1,(_[j*3+1]-.6)/.5)),g.toArray(a,j*3)}r.setAttribute("color",new _e(a,3)),this.geo=r;let m=t.shiny,x=new is({vertexColors:!0,roughness:m?.3:.58,metalness:m?.25:0});sr(x,m?.45:.2),this.mats.push(x);let{bones:b,list:M,skeleton:I}=Jd(n.J);this.bones=b;let A=new is({vertexColors:!0,roughness:m?.3:.5,metalness:m?.25:0,side:un});sr(A,m?.45:.18),this.mats.push(A);for(let j of o.groups)r.addGroup(j.start,j.count,j.materialIndex);let E=new ea(r,[x,A]);E.castShadow=this.shadows,E.frustumCulled=!1,E.add(b.root),E.bind(I),E.morphTargetInfluences=[0,0,0],this.mesh=E;let R=this.body=new ge;R.add(E),this.root.add(R),this.J=n.J,this.rest={};for(let j of Object.keys(b))this.rest[j]=b[j].position.clone();let y=b.head,v=n.J.head,S=(j,bt,$t)=>[j-v[0],bt-v[1],$t-v[2]],D=this.stdMat("#ffffff",{roughness:.3}),U=this.stdMat(t.eyes||"#4a2c1a",{roughness:.25}),O=this.stdMat("#120a10",{roughness:.2}),$=this.stdMat("#1c1216",{roughness:.6}),H=this.stdMat(t.hair==="#ffef9a"||t.hair==="#f5d36b"||t.hair==="#ffd34d"?"#b7853a":"#2b1a14",{roughness:.8}),tt=this.stdMat(t.gender==="boy"?"#c47a72":"#e0566b",{roughness:.4}),G=this.stdMat("#6b1f2e",{roughness:.6});this.eyes=[];for(let j of[1,-1]){let bt=new ge;bt.position.set(...S(j*.04,1.788,.105)),bt.rotation.set(0,j*.28,0),y.add(bt),this.part(s.sphere,D,bt,{s:[.025,.02,.013]}),this.part(s.sphere,U,bt,{p:[0,-.001,.0085],s:[.0128,.014,.0065]}),this.part(s.sphereLo,O,bt,{p:[0,-.001,.0138],s:[.0065,.0072,.003]});let $t=new pt(s.sphereLo,new Me({color:"#ffffff"}));this.mats.push($t.material),$t.position.set(.0045,.0045,.0155),$t.scale.setScalar(.0034),bt.add($t),this.part(s.sphere,$,bt,{p:[0,.0135,.004],s:[.0265,.0042,.011],r:[.25,0,0]}),t.gender!=="boy"&&this.part(s.box,$,bt,{p:[j*.025,.0125,.006],s:[.009,.0028,.004],r:[0,0,j*.55]}),this.eyes.push(bt),this.part(s.sphere,H,y,{p:S(j*.042,1.832,.108),s:[.025,.0045,.006],r:[.1,j*.25,j*-.1]})}this.lips=this.part(s.sphere,tt,y,{p:S(0,1.733,.114),s:[.023,.0085,.01]}),this.mouth=this.part(s.sphere,G,y,{p:S(0,1.732,.113),s:[.016,.014,.008]}),this.mouth.visible=!1;let lt=this.stdMat(t.hair,{roughness:.42});this.hair=new pt(nf(t.hairStyle),lt),this.hair.position.set(-v[0],-v[1],-v[2]),this.hair.castShadow=this.shadows,y.add(this.hair),this.anchor=new ge,this.anchor.position.set(...S(0,1.785,.012)),this.anchor.scale.set(.41,.45,.41),y.add(this.anchor),this.buildAcc(t),this.stars=new ge,this.stars.position.set(0,.32,0),y.add(this.stars);let mt=this.stdMat("#ffc93c",{emissive:new xt("#5a3a00"),roughness:.3});for(let j=0;j<4;j++){let bt=new pt(s.star,mt);bt.scale.setScalar(.045),bt.userData.a=j/4*Math.PI*2,this.stars.add(bt)}this.stars.visible=!1,E.scale.setScalar(1.06),this.applyShape()}buildAcc(t){let e=rf(),n=t.acc,s=this.anchor,r=this.stdMat(t.accColor||"#ffd23f"),o=t.hatColor?this.stdMat(t.hatColor):r,a=this.stdMat("#ffc93c",{metalness:.4,roughness:.3});if(n.includes("headband")&&this.part(e.torus,o,s,{p:[0,.14,-.02],r:[Math.PI/2-.25,0,0],s:[.33,.33,.55]}),n.includes("chefhat")){let h=this.stdMat("#ffffff");this.part(e.cyl,h,s,{p:[0,.36,-.02],s:[.22,.2,.22]}),this.part(e.sphere,h,s,{p:[0,.56,-.02],s:[.3,.2,.3]})}if(n.includes("crown")){let h=new ge;h.position.set(0,.36,-.02),h.rotation.x=-.15,s.add(h),this.part(e.cyl,a,h,{s:[.17,.08,.17]});for(let d=0;d<5;d++){let f=d/5*Math.PI*2;this.part(e.cone,a,h,{p:[Math.sin(f)*.15,.1,Math.cos(f)*.15],s:[.045,.13,.045]}),this.part(e.sphereLo,this.stdMat(d%2?"#ff3366":"#4fd0ff",{roughness:.2}),h,{p:[Math.sin(f)*.172,0,Math.cos(f)*.172],s:[.026,.026,.026]})}}if(n.includes("shades")){let h=this.stdMat("#141018",{roughness:.15,metalness:.3});for(let d of[1,-1])this.part(e.sphere,h,s,{p:[d*.095,.01,.27],s:[.075,.05,.025]});this.part(e.box,h,s,{p:[0,.025,.285],s:[.07,.014,.014]}),this.eyes.forEach(d=>d.visible=!1)}if(n.includes("mask")&&this.part(e.sphere,r,s,{p:[0,.03,.01],s:[.3,.065,.3]}),n.includes("vikinghelm")){let h=this.stdMat("#c9d3e8",{metalness:.5,roughness:.35});this.part(e.hairCap,h,s,{p:[0,.07,-.02],s:[.34,.32,.34],r:[-.15,0,0]});for(let d of[1,-1])this.part(e.cone,this.stdMat("#fff4dc"),s,{p:[.3*d,.26,-.02],s:[.06,.24,.06],r:[0,0,-.8*d]})}if(n.includes("astrohelm")){let h=new is({color:"#bfe9ff",transparent:!0,opacity:.28,roughness:.05,depthWrite:!1});this.mats.push(h);let d=new pt(e.sphere,h);d.scale.setScalar(.5),d.position.y=.04,d.renderOrder=2,s.add(d),this.part(e.ring,this.stdMat("#9aa6c8",{metalness:.4}),s,{p:[0,-.36,0],r:[Math.PI/2,0,0],s:[.32,.32,.5]})}if(n.includes("antennae")){let h=this.stdMat("#1c1216");for(let d of[1,-1])this.part(e.cyl,h,s,{p:[.1*d,.42,0],s:[.012,.22,.012],r:[0,0,-.3*d]}),this.part(e.sphere,h,s,{p:[.14*d,.53,0],s:[.045,.045,.045]})}if(n.includes("cap")&&(this.part(e.hairCap,o,s,{p:[0,.1,-.01],s:[.33,.32,.34],r:[-.12,0,0]}),this.part(e.cyl,o,s,{p:[0,.16,.3],s:[.2,.02,.16],r:[.18,0,0]}),this.part(e.sphereLo,this.stdMat("#ffffff"),s,{p:[0,.43,-.04],s:[.04,.03,.04]})),n.includes("partyhat")){this.part(e.cone,o,s,{p:[.06,.55,-.02],s:[.16,.42,.16],r:[0,0,-.25]}),this.part(e.sphere,this.stdMat("#ffd23f"),s,{p:[.13,.76,-.02],s:[.06,.06,.06]});for(let h=0;h<3;h++)this.part(e.torus,this.stdMat(["#ff5fa2","#3ddc97","#ffffff"][h]),s,{p:[.02+h*.03,.4+h*.12,-.02],s:[.13-h*.035,.13-h*.035,.4],r:[Math.PI/2,.25,0]})}if(n.includes("bunny")){for(let h of[1,-1])this.part(e.sphere,o,s,{p:[h*.12,.6,-.04],s:[.065,.24,.04],r:[0,0,-h*.2]}),this.part(e.sphere,this.stdMat("#ffb3c8"),s,{p:[h*.12,.6,-.015],s:[.035,.18,.02],r:[0,0,-h*.2]});this.part(e.torus,o,s,{p:[0,.2,-.02],r:[Math.PI/2-.3,0,0],s:[.33,.33,.4]})}if(n.includes("flower")){let h=new ge;h.position.set(.25,.18,.12),h.rotation.set(.2,.9,.2),s.add(h);for(let d=0;d<5;d++){let f=d/5*Math.PI*2;this.part(e.sphere,o,h,{p:[Math.cos(f)*.07,Math.sin(f)*.07,0],s:[.065,.045,.02],r:[0,0,f]})}this.part(e.sphere,this.stdMat("#ffd23f"),h,{p:[0,0,.015],s:[.035,.035,.025]})}if(n.includes("halo")){let h=this.stdMat("#ffe680",{emissive:new xt("#ffcf3a"),emissiveIntensity:.9,roughness:.3});this.halo=this.part(e.torus,h,s,{p:[0,.62,-.02],r:[Math.PI/2,0,0],s:[.22,.22,.5]})}let l=this.bones.chest,c=this.J.chest;if(n.includes("bowtie"))for(let h of[1,-1])this.part(e.cone,r,l,{p:[h*.03,1.555-c[1],.07],s:[.025,.04,.02],r:[0,0,Math.PI/2*h]});this.cape=null,n.includes("cape")&&(this.cape=new ge,this.cape.position.set(0,1.53-c[1],-.1),l.add(this.cape),this.capeMesh=this.part(e.box,r,this.cape,{p:[0,-.4,0],s:[.42,.8,.02],shadow:!0}))}setSkin(t){this.build(t)}setWeight(t,e=!1){this.weight=t,e&&(this.f=bn(t),this.t=dr(t),this.fv=0,this.applyShape())}setMode(t){this.mode!==t&&(this.mode=t,this.modeTime=0)}eat(){this.gulp=1,this.mouthOpen=.22}applyShape(){let t=Math.max(0,Math.min(1.4,this.f)),e=this.t,n=this.mesh.morphTargetInfluences;n[0]=t,n[1]=e;let s=this.rest,r=this.bones;r.upperArmL.position.x=s.upperArmL.x+.2*t,r.upperArmR.position.x=s.upperArmR.x-.2*t,r.upperArmL.position.z=r.upperArmR.position.z=s.upperArmL.z-.03*t,r.upperArmL.position.y=r.upperArmR.position.y=s.upperArmL.y-.02*t,r.thighL.position.x=s.thighL.x+.13*t,r.thighR.position.x=s.thighR.x-.13*t,r.neck.position.y=s.neck.y-.015*t,this.cape&&(this.cape.position.z=-.1-.2*t)}arm(t,e,n,s,r=0){let o=t==="L"?1:-1;this.bones["upperArm"+t].rotation.set(e,r*o,o*(n-bv)),this.bones["forearm"+t].rotation.set(s,0,0)}leg(t,e,n,s=0,r=0){let o=t==="L"?1:-1;this.bones["thigh"+t].rotation.set(e,0,o*s),this.bones["shin"+t].rotation.set(n,0,0),this.bones["foot"+t].rotation.set(r,0,0)}update(t){this.time+=t,this.modeTime+=t;let e=bn(this.weight);this.fv+=((e-this.f)*110-this.fv*11)*t,this.f+=this.fv*t,this.t+=(dr(this.weight)-this.t)*Math.min(1,t*8),this.applyShape();let n=Math.max(0,this.f),s=this.bones,r=this.body;r.position.set(0,0,0),r.rotation.set(0,0,0);let o=1,a=1;s.head.rotation.set(0,0,0),s.neck.rotation.set(0,0,0),s.spine.rotation.set(0,0,0),s.chest.rotation.set(0,0,0),s.hips.rotation.set(0,0,0),s.handL.rotation.set(0,0,0),s.handR.rotation.set(0,0,0),this.stars.visible=!1;let l=1,c=this.mouthOpen>0,h=this.mode;if(h==="run"||h==="smash"||h==="hover"||h==="stuck"){let u=h==="stuck"?22:(9.8-3.4*n)*(.6+.5*this.speed01)*(h==="smash"?1.25:1),p=this.phase;this.phase+=t*u,Math.floor(p/Math.PI)!==Math.floor(this.phase/Math.PI)&&(this.jig.v-=2.4*(.2+n),this.jig2.v-=1.8*(.2+n));let _=Math.sin(this.phase),g=Math.cos(this.phase),m=h==="hover"?0:.95-.38*n,x=1.35*(1-.3*n);h==="hover"?(this.leg("L",-.22,.42,.08+.05*n),this.leg("R",-.22,.42,.08+.05*n)):(this.leg("L",-_*m,.2+Math.max(0,g)*x,.02+.05*n,Math.max(0,-_)*.35),this.leg("R",_*m,.2+Math.max(0,-g)*x,.02+.05*n,Math.max(0,_)*.35));let b=.1+.68*n;if(h==="smash")this.arm("L",.55,b+.3,-.7),this.arm("R",.55,b+.3,-.7);else if(h==="hover")this.arm("L",0,1.15+Math.sin(this.time*3)*.15,-.25),this.arm("R",0,1.15+Math.sin(this.time*3+1)*.15,-.25);else if(h==="stuck")this.arm("L",-1.35+_*.2,.6,-.35),this.arm("R",-1.35-_*.2,.6,-.35),o=.88+Math.sin(this.time*30)*.03,s.head.rotation.z=Math.sin(this.time*20)*.12,l=.25,c=!0;else{let I=.85-.35*n;this.arm("L",_*I,b,-1+.4*n),this.arm("R",-_*I,b,-1+.4*n)}let M=Math.abs(g)*(.05+.04*n);r.position.y=h==="hover"?.38+Math.sin(this.time*4)*.04:M,r.rotation.z=(h==="hover"?0:_*(.02+.12*n))-this.steer*.12,r.rotation.x=h==="smash"?.34:.06+.06*this.speed01,h!=="hover"&&(s.hips.rotation.y=-_*.12,s.chest.rotation.y=_*.16,s.spine.rotation.x=.05),this.cape&&(this.cape.rotation.x=-.5-Math.sin(this.time*14)*.12)}else if(h==="idle"||h==="wave"){let u=Math.sin(this.time*2.2);this.leg("L",0,.03,.03+.06*n),this.leg("R",0,.03,.03+.06*n);let p=.1+.62*n;this.arm("L",.05,p+u*.03,-.2);let _=this.time%6/6;if(h==="wave"||_<.28){let g=h==="wave"?1:Math.sin(_/.28*Math.PI);this.arm("R",-.15*g,p+2.4*g,-.2-.5*g),s.forearmR.rotation.z=Math.sin(this.time*12)*.45*g,s.handR.rotation.z=-.3*g}else this.arm("R",.05,p+u*.03,-.2);a=1+u*.01,s.head.rotation.y=Math.sin(this.time*.7)*.25,s.head.rotation.z=Math.sin(this.time*1.1)*.05,s.hips.rotation.z=Math.sin(this.time*.9)*.03,s.chest.rotation.z=-Math.sin(this.time*.9)*.03,this.cape&&(this.cape.rotation.x=-.1+u*.03)}else if(h==="dance"){let u=this.modeTime,p=Math.abs(Math.sin(u*7));r.position.y=p*.3,a=1+(p-.5)*.08,this.leg("L",-.35*p,.7*p,.12),this.leg("R",-.35*p,.7*p,.12),this.arm("L",0,2.5+Math.sin(u*14)*.3,-.3),this.arm("R",0,2.5+Math.sin(u*14+1)*.3,-.3),r.rotation.z=Math.sin(u*7)*.12,s.hips.rotation.y=Math.sin(u*7)*.25,c=!0,l=.4,this.cape&&(this.cape.rotation.x=-.4)}else if(h==="air")this.leg("L",-.75,1.3,.12),this.leg("R",-.5,1,.12),this.arm("L",-.3,2.3+Math.sin(this.time*18)*.3,-.4),this.arm("R",-.3,2.3+Math.sin(this.time*18)*.3,-.4),c=!0,this.cape&&(this.cape.rotation.x=-1.1);else if(h==="stumble"||h==="fall"){let u=this.modeTime;r.rotation.x=h==="fall"?u*6:-.32+Math.sin(u*10)*.08,h==="fall"&&(r.rotation.z=u*3),this.leg("L",-.5+Math.sin(u*18)*.5,.6,.2),this.leg("R",-.5-Math.sin(u*18)*.5,.6,.2),this.arm("L",-.5,2+Math.sin(u*22)*.6,-.4),this.arm("R",-.5,2+Math.sin(u*22)*.6,-.4),this.stars.visible=h==="stumble",this.stars.rotation.y=u*6,this.stars.children.forEach(p=>{let _=p.userData.a;p.position.set(Math.cos(_)*.15,Math.sin(u*8+_)*.02,Math.sin(_)*.15),p.rotation.y=u*4}),l=.15,c=!0}else if(h==="sumo"){let u=this.push;this.leg("L",-.55,1.05,.5),this.leg("R",-.55,1.05,.5),r.position.y=-.17,r.rotation.x=.35+u*.15;let p=Math.sin(this.time*30)*.08*u;this.arm("L",-1.45-u*.25+p,.4,-.2+u*.2),this.arm("R",-1.45-u*.25-p,.4,-.2+u*.2),l=.35,c=u>.3,s.head.rotation.x=-.3}let d=(u,p,_)=>{u.v+=(-p*u.x-_*u.v)*t,u.x+=u.v*t};d(this.jig,240,8),d(this.jig2,190,7);let f=Math.max(-.4,Math.min(.4,this.jig.x));if(this.mesh.morphTargetInfluences[2]=f*(.35+n)*2.2,this.gulp>0){this.gulp=Math.max(0,this.gulp-t*5);let u=Math.sin(this.gulp*Math.PI);o*=1+u*.07,a*=1-u*.05,s.head.scale.setScalar(1+u*.08)}else s.head.scale.setScalar(1);r.scale.set(o,a,o),this.mouthOpen=Math.max(0,this.mouthOpen-t),this.mouth.visible=c,this.lips.visible=!c,this.nextBlink-=t,this.nextBlink<0&&(this.blink=.12,this.nextBlink=2+Math.random()*3),this.blink>0&&(this.blink-=t,l=Math.min(l,.08));for(let u of this.eyes)u.scale.y=Math.max(.08,l);this.halo&&(this.halo.position.y=.62+Math.sin(this.time*3)*.03)}get width(){return .72+2.1*Math.max(0,this.f)-.2*this.t}};var of=`
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
  }`,Ra=class{constructor(t,e){this.scene=t,this.quality=e,this.time=0,this.group=new ge,t.add(this.group),this.hemi=new js("#ffffff","#b9a6ff",1.55),t.add(this.hemi),this.sun=new Qs("#fff6e6",2.1),this.sun.position.set(-6,14,-8),this.sun.castShadow=e.shadows,this.sun.shadow.mapSize.set(e.shadowSize,e.shadowSize);let n=this.sun.shadow.camera;n.left=-12,n.right=12,n.top=14,n.bottom=-14,n.near=1,n.far=45,this.sun.shadow.bias=-.0015,this.sun.shadow.normalBias=.02,t.add(this.sun),t.add(this.sun.target),this.skyU={uTop:{value:new xt},uHorizon:{value:new xt},uSun:{value:new xt},uSunDir:{value:new P(.3,.35,-1).normalize()},uNight:{value:0},uTime:{value:0}},this.sky=new pt(new Ce(420,32,16),new mn({uniforms:this.skyU,side:Je,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`
          uniform vec3 uTop, uHorizon, uSun, uSunDir; uniform float uNight, uTime; varying vec3 vDir;
          ${of}
          void main(){
            float y = vDir.y;
            vec3 col = mix(uHorizon, uTop, pow(clamp(y,0.0,1.0), 0.55));
            if (y < 0.0) col = uHorizon;
            float sd = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
            col += uSun * (smoothstep(0.9975, 0.999, sd) * 1.2 + pow(sd, 18.0) * 0.35 + pow(sd, 3.0) * 0.08);
            if (uNight > 0.5) {
              vec2 g = vec2(atan(vDir.z, vDir.x) * 60.0, y * 90.0);
              float h = hash(floor(g));
              float star = step(0.985, h) * smoothstep(0.0, 0.25, y) * (0.6 + 0.4 * sin(uTime * 2.0 + h * 40.0));
              vec2 f = fract(g) - 0.5;
              col += vec3(star) * smoothstep(0.35, 0.0, length(f));
            }
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.waterU={uTime:{value:0},uColor:{value:new xt},uDeep:{value:new xt},uFoam:{value:new xt},uFog:{value:new xt},uFogNear:{value:70},uFogFar:{value:260}};let s=new Qe(900,900,1,1);s.rotateX(-Math.PI/2),this.water=new pt(s,new mn({uniforms:this.waterU,vertexShader:`varying vec3 vW; varying float vFog;
          void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vFog = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
          uniform float uTime, uFogNear, uFogFar; uniform vec3 uColor, uDeep, uFoam, uFog; varying vec3 vW; varying float vFog;
          ${of}
          void main(){
            vec2 p = vW.xz * 0.06;
            float n = noise(p + vec2(uTime*0.04, uTime*0.07)) * 0.65 + noise(p*2.7 - vec2(uTime*0.09, 0.0)) * 0.35;
            vec3 col = mix(uDeep, uColor, smoothstep(0.15, 0.85, n));
            // stylised wave crests
            float w = sin(vW.x * 0.35 + n * 6.0 + uTime * 1.2) * sin(vW.z * 0.3 + n * 5.0 - uTime * 0.9);
            float crest = smoothstep(0.86, 0.9, w);
            // caustic shimmer
            float c = noise(vW.xz * 0.35 + uTime * 0.6) * noise(vW.xz * 0.27 - uTime * 0.45);
            col = mix(col, uFoam, crest * 0.85 + smoothstep(0.38, 0.5, c) * 0.25);
            // foam hugging the pier
            float ex = abs(abs(vW.x) - 4.7);
            float edge = (1.0 - smoothstep(0.0, 1.6, ex)) * step(0.45, noise(vec2(vW.z * 0.8 + uTime * 2.0, vW.x)));
            col = mix(col, uFoam, edge * 0.8);
            float fog = smoothstep(uFogNear, uFogFar, vFog);
            gl_FragColor = vec4(mix(col, uFog, fog), 1.0);
            #include <colorspace_fragment>
          }`})),this.water.position.y=-2.4,this.water.receiveShadow=!1,t.add(this.water);let r=Yt("#ffffff",{vertexColors:!0,rim:.2});this.clouds=new _n(Ft.cloud,r,14),this.clouds.frustumCulled=!1,this.cloudData=[];for(let o=0;o<14;o++)this.cloudData.push({x:(Math.random()<.5?-1:1)*(40+Math.random()*110),y:18+Math.random()*40,z:-Math.random()*400,s:2+Math.random()*3.5,v:.5+Math.random()});t.add(this.clouds),this.decoMesh=null,this.decoData=[],this.snow=null,this._m=new Zt,this._q=new Ye,this._v=new P,this._s=new P}setTheme(t){this.theme=t;let e=o=>new xt(o);this.skyU.uTop.value.set(t.skyTop),this.skyU.uHorizon.value.set(t.skyHorizon),this.skyU.uSun.value.set(t.sun),this.skyU.uNight.value=t.night?1:0,this.waterU.uColor.value.set(t.water),this.waterU.uDeep.value.set(t.waterDeep),this.waterU.uFoam.value.set(t.foam),this.waterU.uFog.value.set(t.fog),this.scene.fog=new ta(t.fog,70,250),this.hemi.color=e(t.night?"#b9a8ff":"#ffffff"),this.hemi.groundColor=e(t.night?"#3a2a7a":t.pier),this.hemi.intensity=t.night?1.25:1.55,this.sun.color=e(t.night?"#ffd0f8":"#fff6e6"),this.sun.intensity=t.night?1.4:2.1,this.clouds.visible=!t.night,this.decoMesh&&(this.scene.remove(this.decoMesh),this.decoMesh.dispose());let n={islands:"island",buoys:"buoy",icebergs:"iceberg",neon:"neon",planets:"planet"}[t.deco]||"island",s=t.night?new Me({vertexColors:!0,fog:!0}):Yt("#ffffff",{vertexColors:!0,rim:.25}),r=18;this.decoMesh=new _n(Ft[n],s,r),this.decoMesh.frustumCulled=!1,this.decoData=[];for(let o=0;o<r;o++){let a=o%2?1:-1,l=n==="planet"?70+Math.random()*60:22+Math.random()*45;this.decoData.push({x:a*l,z:-o*24-Math.random()*10,y:n==="planet"?10+Math.random()*30:n==="buoy"?-2.6:n==="neon"?-3:-2.6,s:n==="planet"?1+Math.random()*1.5:n==="buoy"?.9+Math.random()*.5:.8+Math.random()*.9,r:Math.random()*Math.PI*2,bob:Math.random()*6})}if(this.scene.add(this.decoMesh),this.snow&&(this.scene.remove(this.snow),this.snow.geometry.dispose(),this.snow=null),t.snow||t.night){let a=new ve,l=new Float32Array(500*3);for(let c=0;c<500;c++)l[c*3]=(Math.random()-.5)*80,l[c*3+1]=Math.random()*30,l[c*3+2]=-Math.random()*120;a.setAttribute("position",new _e(l,3)),this.snow=new ia(a,new Or({color:t.snow?"#ffffff":t.foam,size:t.snow?.35:.22,transparent:!0,opacity:.9,depthWrite:!1})),this.snow.userData.night=!t.snow,this.snow.frustumCulled=!1,this.scene.add(this.snow)}}update(t,e,n,s=0){this.time+=t,this.skyU.uTime.value=this.time,this.waterU.uTime.value=this.time,this.sky.position.copy(e.position),this.water.position.x=e.position.x,this.water.position.z=e.position.z-200,this.sun.target.position.set(s*.5,0,n-4),this.sun.position.set(s*.5-6,16,n-12);let r=this._m,o=this._q,a=this._v,l=this._s;this.cloudData.forEach((h,d)=>{h.x+=h.v*t*.6,h.z>e.position.z+40&&(h.z-=420),h.z<e.position.z-420&&(h.z+=420),a.set(h.x,h.y,h.z),o.identity(),l.set(h.s,h.s*.8,h.s),r.compose(a,o,l),this.clouds.setMatrixAt(d,r)}),this.clouds.instanceMatrix.needsUpdate=!0;let c=this.decoData.length*24;if(this.decoData.forEach((h,d)=>{h.z>e.position.z+30&&(h.z-=c),h.z<e.position.z-c&&(h.z+=c),h.r+=t*(this.theme.deco==="planets"?.1:this.theme.deco==="neon"?.4:0),a.set(h.x,h.y+Math.sin(this.time*.8+h.bob)*(this.theme.deco==="buoys"?.35:.08),h.z),o.setFromAxisAngle(this._yAxis||(this._yAxis=new P(0,1,0)),h.r),l.setScalar(h.s),r.compose(a,o,l),this.decoMesh.setMatrixAt(d,r)}),this.decoMesh.instanceMatrix.needsUpdate=!0,this.snow){let h=this.snow.geometry.attributes.position,d=this.snow.userData.night;for(let f=0;f<h.count;f++){let u=h.getY(f)-t*(d?.4:3.5),p=h.getZ(f);u<-2&&(u+=30),p>e.position.z+5&&(p-=120),p<e.position.z-120&&(p+=120),h.setY(f,u),h.setZ(f,p),h.setX(f,h.getX(f)+Math.sin(this.time+f)*t*.5)}h.needsUpdate=!0,this.snow.position.x=e.position.x}}};var Ge=me.TRACK_W/2,ar=9,Ev=i=>14+i*3.2,Sv=[125,100,80,64,52,42,33,25,16];function Tv(i){return{smash:10+ar*6+18,squeeze:10+ar*5+18,scale:34,boss:34}[i]}var An=new Zt,vi=new Ye,or=new rn,We=new P,zi=new P;function af(i,t){let e=new xt;return e.setHSL(i/t*.85,.85,.66),e}var Ca=class{constructor(t,e,n){this.scene=t,this.spec=e,this.quality=n,this.root=new ge,t.add(this.root),this.disposables=[],this.time=0;let s=e.theme;this.total=e.length+Tv(e.goal.type),this.buildTrack(s),this.buildFood(),this.buildGates(),this.buildWalls(),this.buildObstacles(s),this.buildKeys(),this.buildFinish(s)}own(t){return this.disposables.push(t),t}W(t,e,n=0,s=new P){return Ma(this.spec.path,t,e,n,s)}place(t,e,n,s=0,r=!1){return this.W(e,n,s,t.position),t.rotation.order="YXZ",t.rotation.y=nr(this.spec.path,n),r&&(t.rotation.x=Gd(this.spec.path,n)),t}ribbon(t,e,n,s,r,o,{step:a=1,vScale:l=5,sides:c=!0}={}){let h=[],d=[],f=[],u=Math.max(2,Math.ceil((s-n)/a)+1),p=new P,_=(m,x,b,M,I,A)=>{let E=h.length/3;for(let R=0;R<u;R++){let y=n+(s-n)*R/(u-1);this.W(m,y,x,p),h.push(p.x,p.y,p.z),d.push(I,y/l),this.W(b,y,M,p),h.push(p.x,p.y,p.z),d.push(A,y/l)}for(let R=0;R<u-1;R++){let y=E+R*2;f.push(y,y+1,y+2,y+1,y+3,y+2)}};_(t,r,e,r,0,1),c&&o!=null&&(_(t,o,t,r,0,.05),_(e,r,e,o,0,.05));let g=new ve;return g.setAttribute("position",new Vt(h,3)),g.setAttribute("uv",new Vt(d,2)),g.setIndex(f),g.computeVertexNormals(),this.own(g)}dispose(){this.scene.remove(this.root),this.root.traverse(t=>{t.isInstancedMesh&&t.dispose()}),this.disposables.forEach(t=>t.dispose&&t.dispose())}buildTrack(t){let e=this.total+30,n=-18,s=this.own(bh(t.stripeA,t.stripeB,2,64)),r=this.own(rr("#ffffff",{map:s,rimStrength:0})),o=new pt(this.ribbon(-Ge-.4,Ge+.4,n,n+e,0,-.7),r);o.receiveShadow=this.quality.shadows,this.root.add(o);let a=new pt(this.ribbon(-Ge+.2,Ge-.2,n,n+e,-.69,-1.6,{step:2}),Yt(t.pier,{rim:0}));this.root.add(a);let l=t.night?new Me({color:t.rail}):Yt(t.rail,{rim:.35});t.night&&this.own(l),[-1,1].forEach(M=>{let I=[];for(let R=n;R<=n+e;R+=2)I.push(this.W(M*(Ge+.35),R,.18));let A=new zr(I),E=new pt(this.own(new da(A,Math.ceil(e/1.5),.2,10,!1)),l);E.castShadow=!1,this.root.add(E)});let c=Math.ceil(e/14)*2,h=new _n(this.own(new Ee(.45,.55,1,10)),Yt(t.pier,{rim:.2}),c);for(let M=0;M<c;M++){let I=M%2?1:-1,A=n+Math.floor(M/2)*14,E=Kr(this.spec.path,A)-1.5,R=-6,y=Math.max(.5,E-R);this.W(I*(Ge-.6),A,0,We),We.y=R+y/2,An.compose(We,vi.identity(),zi.set(1,y,1)),h.setMatrixAt(M,An)}this.root.add(h);let d=new pt(this.own(new Ee(2.2,2.2,.08,40)),Yt(t.rail,{rim:0}));d.position.set(0,.04,0),d.receiveShadow=this.quality.shadows,this.root.add(d);let f=new pt(this.own(new Ee(1.8,1.8,.1,40)),Yt("#ffffff",{rim:0}));f.position.set(0,.05,0),f.receiveShadow=this.quality.shadows,this.root.add(f);let u=this.spec.length,p=this.own(new Ee(.28,.28,5,14)),_=Yt("#ffffff",{rim:.3});[-1,1].forEach(M=>{let I=new pt(p,_);I.position.set(M*(Ge+.3),2.5,-u),I.castShadow=this.quality.shadows,this.root.add(I);let A=new pt(this.own(new Ce(.45,16,12)),Yt(t.rail,{rim:.4}));A.position.set(M*(Ge+.3),5.2,-u),this.root.add(A)});let g=this.own(wh("#ffffff","#2a1740",8));g.repeat.set(6,1);let m=new pt(this.own(new de(me.TRACK_W+.6,1.1,.25)),this.own(rr("#ffffff",{map:g,rimStrength:0})));m.position.set(0,4.5,-u),this.root.add(m);let x=this.own(wh("#ffffff","#2a1740",8));x.repeat.set(8,1);let b=new pt(this.own(new Qe(me.TRACK_W+.6,1.2)),this.own(new gi({map:x})));b.rotation.x=-Math.PI/2,b.position.set(0,.012,-u),this.root.add(b)}buildFood(){let t=this.spec;this.foodMeshes={};let e=Yt("#ffffff",{vertexColors:!0,rim:.3}),n={};t.items.forEach((r,o)=>{(n[r.k]=n[r.k]||[]).push(o)}),Object.keys(n).forEach(r=>{let o=n[r],a=new _n(Ft[r],e,o.length);a.castShadow=this.quality.shadows,a.frustumCulled=!1,o.forEach((l,c)=>{let h=t.items[l];h.mesh=a,h.slot=c,h.alive=!0,h.junk=Zr.includes(h.k),h.anim=0,h.phase=Math.random()*6}),this.foodMeshes[r]=a,this.root.add(a)});let s=Yt("#ffffff",{vertexColors:!0,rim:.5});this.coinMesh=new _n(Ft.coin,s,Math.max(1,t.coins.length)),this.coinMesh.frustumCulled=!1,this.coinMesh.castShadow=this.quality.shadows,t.coins.forEach((r,o)=>{r.slot=o,r.alive=!0,r.anim=0}),t.coins.length||(this.coinMesh.count=0),this.root.add(this.coinMesh)}buildGates(){let t=this.own(new Ee(.13,.13,2.9,10)),e=this.own(new Ce(.22,12,10)),n=Yt("#ffffff",{rim:.3});this.spec.gates.forEach(s=>{let r=new ge;this.place(r,0,s.d);let o=s.opts.length,a=me.TRACK_W/o;s.panels=[];for(let l=0;l<=o;l++){let c=new pt(t,n);c.position.set(-Ge+l*a,1.45,0),c.castShadow=this.quality.shadows,r.add(c);let h=new pt(e,Yt("#ffd23f",{rim:.4}));h.position.set(-Ge+l*a,2.95,0),r.add(h)}s.opts.forEach((l,c)=>{let h=-Ge+a*(c+.5),d=this.own(new Me({color:"#3ddc97",transparent:!0,opacity:.42,depthWrite:!1,side:un})),f=new pt(this.own(new Qe(a-.26,2.7)),d);f.position.set(h,1.4,0),r.add(f);let u=this.own(rr("#3ddc97",{rimStrength:.3})),p=new pt(this.own(new de(a-.26,.22,.22)),u);p.position.set(h,2.75,0),r.add(p);let _=l.op==="?"?"?":`${l.op}${l.v}`,g=this.own(as(_,{w:512,h:256,size:170,strokeW:22})),m=new pt(this.own(new Qe(Math.min(a-.4,3.2),Math.min(a-.4,3.2)/2)),this.own(new Me({map:g,transparent:!0,depthWrite:!1})));m.position.set(h,1.65,.05),m.renderOrder=3,r.add(m),s.panels.push({x0:-Ge+a*c,x1:-Ge+a*(c+1),cx:h,mat:d,frameMat:u,panel:f,lab:m,opt:l})}),s.group=r,s.used=!1,this.root.add(r)})}setGateColors(t,e){t.panels.forEach((n,s)=>{n.mat.color.set(e[s]),n.frameMat.color.set(e[s])})}makeBlockWall(t,e,n,s,r,o,a=.9){let l=new ge;this.place(l,0,n),this.root.add(l);let c=0,h=e-t,d=Math.max(1,Math.round(h/.95)),f=h/d,u=.62,p=d*s,_=this.own(new de(f*.96,u*.94,a)),g=new _n(_,Yt("#ffffff",{rim:.2}),p);g.castShadow=this.quality.shadows,g.frustumCulled=!1;let m=[],x=new xt(r),b=new xt(o),M=0;for(let A=0;A<s;A++)for(let E=0;E<d;E++){let R=A%2?f*.25:-f*.25,v={x:t+f*(E+.5)+(E===0||E===d-1?0:R*0),y:u*(A+.5),z:c,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,wx:0,wy:0,wz:0,live:!0,s:1};m.push(v),g.setColorAt(M,(A+E)%2?x:b),M++}let I={im:g,blocks:m,broken:!1,x0:t,x1:e,z:c,rows:s,holder:l};return this.updateWall(I,0),l.add(g),I}updateWall(t,e){let n=!1;return t.blocks.forEach((s,r)=>{t.broken&&s.live&&(s.vy-=22*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.rx+=s.wx*e,s.ry+=s.wy*e,s.rz+=s.wz*e,s.y<-6&&(s.live=!1,s.s=0),n=!0),or.set(s.rx,s.ry,s.rz),vi.setFromEuler(or),We.set(s.x,s.y,s.z),zi.setScalar(s.s),An.compose(We,vi,zi),t.im.setMatrixAt(r,An)}),t.im.instanceMatrix.needsUpdate=!0,n}breakWall(t,e,n=1){t.broken=!0,t.blocks.forEach(s=>{let r=s.x-e;s.vx=r*(1.5+Math.random()*2)*n+(Math.random()-.5)*3,s.vy=(4+Math.random()*7)*n,s.vz=-(6+Math.random()*10)*n,s.wx=(Math.random()-.5)*14,s.wy=(Math.random()-.5)*14,s.wz=(Math.random()-.5)*14})}buildWalls(){this.spec.walls.forEach((t,e)=>{let n=this.makeBlockWall(t.x0,t.x1,t.d,4,"#ffb3d1","#ff8fc0");t.view=n;let s=this.own(as(`${t.req}`,{w:384,h:192,bg:"#2a1740",fg:"#ffd23f",size:120,strokeW:0,stroke:null,radius:60,sub:null})),r=new pt(this.own(new Qe(1.8,.9)),this.own(new Me({map:s,transparent:!0})));this.place(r,(t.x0+t.x1)/2,t.d-.46,3.05),this.root.add(r),t.sign=r,t.hit=!1})}buildObstacles(t){let e=this.spec,n=Yt("#ffffff",{vertexColors:!0,rim:.35});e.balls.forEach(u=>{let p=new pt(Ft.ball,n);p.castShadow=this.quality.shadows,p.scale.setScalar(1),this.root.add(p),u.mesh=p,u.pos=new P,u.hit=!1});let s=Yt("#ffffff",{rim:.3}),r=this.own(new Ee(.12,.12,4.4,10));r.translate(0,-2.2,0);let o=Yt("#ffffff",{vertexColors:!0,rim:.3});e.hammers.forEach(u=>{let p=new ge;this.place(p,0,u.d),[-1,1].forEach(b=>{let M=new pt(this.own(new Ee(.22,.22,6.3,10)),s);M.position.set(b*(Ge+.5),3.15,0),M.castShadow=this.quality.shadows,p.add(M)});let _=new pt(this.own(new de(me.TRACK_W+1.4,.4,.4)),Yt(t.rail,{rim:.3}));_.position.y=6.3,p.add(_);let g=new ge;g.position.y=6.1,p.add(g);let m=new pt(r,s);g.add(m);let x=new pt(Ft.hammerHead,o);x.position.y=-4.6,x.rotation.y=Math.PI/2,x.castShadow=this.quality.shadows,g.add(x),u.group=p,u.pivot=g,u.headPos=new P,u.hit=!1,this.root.add(p)});let a=Yt("#ffffff",{vertexColors:!0,rim:.25});e.gaps.forEach(u=>{let p=[];for(let x=u.x-u.w/2-.5;x>-Ge-.2;x-=1)p.push(x);for(let x=u.x+u.w/2+.5;x<Ge+.2;x+=1)p.push(x);let _=new _n(Ft.pillar,a,p.length);_.castShadow=this.quality.shadows,_.frustumCulled=!1,p.forEach((x,b)=>{this.W(x,u.d,0,We),vi.setFromAxisAngle(new P(0,1,0),nr(this.spec.path,u.d)),An.compose(We,vi,zi.set(1,1,1)),_.setMatrixAt(b,An)}),this.root.add(_),u.im=_,u.done=!1;let g=this.own(as("\u25C0 \u25B6",{w:256,h:128,size:90,fg:"#ffffff",strokeW:14})),m=new pt(this.own(new Qe(u.w,u.w/2)),this.own(new Me({map:g,transparent:!0,depthWrite:!1})));this.place(m,u.x,u.d,2.9),this.root.add(m)}),e.pads.forEach(u=>{let p=this.own(this.padTexture(u.kind));p.repeat.set(1,u.len/4);let _=this.own(new Me({map:p,transparent:!0,opacity:.95}));p.repeat.set(1,1);let g=new pt(this.ribbon(u.x0,u.x1,u.d,u.d+u.len,.02,null,{step:.5,vScale:4,sides:!1}),_);this.root.add(g),u.tex=p;let m=this.own(as(u.kind==="gym"?"GYM":"BUFFET",{w:512,h:160,bg:u.kind==="gym"?"#2f8cff":"#ff8c42",size:110,radius:50,border:"#2a1740"})),x=new pt(this.own(new Qe(2.2,.69)),this.own(new Me({map:m,transparent:!0})));this.place(x,(u.x0+u.x1)/2,u.d,2.7),this.root.add(x)});let l=new Zn;l.moveTo(0,0),l.lineTo(4.2,0),l.lineTo(4.2,1.35),l.lineTo(0,0);let c=this.own(new mi(l,{depth:2.6,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2}));c.translate(0,0,-1.3),c.rotateY(Math.PI/2),this.own(bh("#ff5fa2","#ffd23f",2,32)).repeat.set(1,3),e.ramps.forEach(u=>{let p=new pt(c,Yt("#ff7ab8",{rim:.3}));this.place(p,u.x,u.d,0,!0),p.castShadow=this.quality.shadows,p.receiveShadow=this.quality.shadows,this.root.add(p),u.used=!1});let d=this.own(new Me({color:"#ffffff",transparent:!0,opacity:.25,depthWrite:!1})),f=Yt("#ffffff",{vertexColors:!0,rim:.5});e.powers.forEach(u=>{let p=new ge;this.place(p,u.x,u.d,1.2),u.baseY=p.position.y-1.2;let _=new pt(u.kind==="board"?Ft.board:Ft.magnet,f);u.kind==="board"&&_.scale.setScalar(.8),p.add(_);let g=new pt(this.own(new Ce(.95,20,14)),d);p.add(g),this.root.add(p),u.group=p,u.model=_,u.taken=!1})}buildKeys(){let t=Yt("#ffffff",{vertexColors:!0,rim:.6}),e=this.own(new Me({color:"#fff3b0",transparent:!0,opacity:.45,depthWrite:!1,side:un})),n=this.own(new ua(.55,.75,32));this.spec.keys.forEach(s=>{let r=new ge;this.place(r,s.x,s.d,1.3),s.baseY=r.position.y-1.3;let o=new pt(Ft.key,t);o.scale.setScalar(1.6),o.castShadow=this.quality.shadows,r.add(o);let a=new pt(n,e);r.add(a),this.root.add(r),s.group=r,s.model=o,s.ring=a,s.taken=!1})}padTexture(t){let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle=t==="gym"?"#2f8cff":"#ff8c42",n.fillRect(0,0,128,128),n.strokeStyle=t==="gym"?"#9fd0ff":"#ffd23f",n.lineWidth=14,n.lineCap="round",n.lineJoin="round";for(let r=0;r<2;r++){let o=40+r*64;n.beginPath(),t==="gym"?(n.moveTo(24,o),n.lineTo(64,o-28),n.lineTo(104,o)):(n.moveTo(24,o-28),n.lineTo(64,o),n.lineTo(104,o-28)),n.stroke()}let s=new pi(e);return s.colorSpace=Le,s.wrapS=s.wrapT=Ui,s}buildFinish(t){let e=this.spec.length,n=this.spec.goal.type;if(this.finish={type:n},n==="smash"){this.finish.walls=[];for(let s=0;s<ar;s++){let r=e+10+s*6,o=af(s,ar),a=o.clone().offsetHSL(0,0,-.08),l=4+Math.floor(s/3),c=this.makeBlockWall(-Ge,Ge,r,l,"#"+o.getHexString(),"#"+a.getHexString(),1),h=this.own(as(`x${s+2}`,{w:256,h:128,size:110,fg:"#ffffff",strokeW:18})),d=new pt(this.own(new Qe(2,1)),this.own(new Me({map:h,transparent:!0,depthWrite:!1})));d.position.set(0,l*.62+.75,-r+.52),d.renderOrder=3,this.root.add(d);let f=new pt(this.own(new Qe(me.TRACK_W,6)),Yt("#"+o.getHexString(),{rim:0}));f.rotation.x=-Math.PI/2,f.position.set(0,.01,-(r+3)),f.receiveShadow=this.quality.shadows,this.root.add(f),this.finish.walls.push({d:r,view:c,sign:d,mult:s+2,cost:Ev(s)})}}else if(n==="squeeze"){this.finish.doors=[];for(let s=0;s<ar;s++){let r=e+10+s*5,o=wn(Sv[s])+.03,a="#"+af(s,ar).getHexString(),l=new ge;l.position.z=-r;let c=Ge+.4-o/2,h=this.own(rr(a,{rimStrength:.45,transparent:!0,opacity:.62,depthWrite:!1}));[-1,1].forEach(p=>{let _=new pt(this.own(new de(c,2.5,.6)),h);_.position.set(p*(o/2+c/2),1.25,0),_.renderOrder=2,l.add(_);let g=new pt(this.own(new Ee(.13,.13,2.7,10)),Yt("#ffffff",{rim:.3}));g.position.set(p*(o/2+.05),1.35,.32),g.castShadow=this.quality.shadows,l.add(g)});let d=new pt(this.own(new de(o+.5,.22,.22)),Yt("#ffffff",{rim:.3}));d.position.set(0,2.62,.32),l.add(d);let f=this.own(as(`x${s+2}`,{w:256,h:128,size:110,fg:"#ffffff",strokeW:18})),u=new pt(this.own(new Qe(1.3,.65)),this.own(new Me({map:f,transparent:!0,depthWrite:!1})));u.position.set(0,3.15,.36),u.renderOrder=3,l.add(u),this.root.add(l),this.finish.doors.push({d:r,w:o,group:l,mult:s+2,wob:0})}}else if(n==="scale"){let s=e+16;this.finish.d=s;let r=new ge;r.position.z=-s;let o=new pt(this.own(new de(4.2,.5,4.2)),Yt("#ffffff",{rim:.3}));o.position.y=.25,o.castShadow=o.receiveShadow=this.quality.shadows,r.add(o);let a=new pt(this.own(new de(3.6,.16,3.6)),Yt(t.rail,{rim:.2}));a.position.y=.55,a.receiveShadow=this.quality.shadows,r.add(a),this.finish.plate=a;let l=this.own(this.dialTexture(this.spec.goal.target)),c=new pt(this.own(new Ee(2.6,2.6,.4,48)),Yt("#ffffff",{rim:.2}));c.rotation.x=Math.PI/2,c.position.set(0,5.2,-3.2),r.add(c);let h=new pt(this.own(new Zs(2.55,48)),this.own(new Me({map:l})));h.position.set(0,5.2,-2.99),r.add(h);let d=new pt(this.own(new Fe(2.62,.22,10,48)),Yt(t.rail,{rim:.4}));d.position.copy(c.position),r.add(d);let f=new pt(this.own(new de(.5,3.2,.5)),Yt("#ffffff",{rim:.2}));f.position.set(0,1.9,-3.2),r.add(f);let u=new ge;u.position.set(0,5.2,-2.95);let p=new pt(this.own(new de(.14,2.1,.08)),Yt("#ff3355",{rim:0}));p.position.y=.9,u.add(p);let _=new pt(this.own(new Ee(.25,.25,.2,20)),Yt("#2a1740",{rim:0}));_.rotation.x=Math.PI/2,u.add(_),r.add(u),this.finish.needle=u,this.finish.needleAngle=this.weightToAngle(0),u.rotation.z=this.finish.needleAngle,this.root.add(r)}else if(n==="boss"){let s=e+16;this.finish.d=s;let r=new pt(this.own(new Ee(7,7.4,.8,48)),Yt("#f1d7a6",{rim:.15}));r.position.set(0,-.38,-s),r.receiveShadow=this.quality.shadows,this.root.add(r);let o=new pt(this.own(new Fe(5.6,.16,8,64)),Yt("#ffffff",{rim:0}));o.rotation.x=Math.PI/2,o.position.set(0,.05,-s),this.root.add(o);let a=new pt(this.own(new Fe(1,.07,6,32)),Yt("#ff4d6d",{rim:0}));a.rotation.x=Math.PI/2,a.position.set(0,.03,-s),this.root.add(a);for(let l=0;l<4;l++){let c=[200,245,295,340][l]*(Math.PI/180),h=new pt(this.own(new Ee(.14,.14,5,8)),Yt("#2a1740",{rim:0}));h.position.set(Math.cos(c)*6.6,2.5,-s+Math.sin(c)*6.6),this.root.add(h);let d=new pt(this.own(new Qe(1.2,2.4)),this.own(rr(l%2?"#ff4d6d":"#ffd23f",{side:un,rimStrength:0})));d.position.set(Math.cos(c)*6.6+.65,3.6,-s+Math.sin(c)*6.6),this.root.add(d)}}}weightToAngle(t){return(.75-Math.max(0,Math.min(1,t/300))*1.5)*Math.PI}dialTexture(t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.fillStyle="#fffaf0",n.beginPath(),n.arc(256,256,256,0,Math.PI*2),n.fill();let s=a=>-Math.PI/2-(.75-Math.max(0,Math.min(300,a))/300*1.5)*Math.PI,r=(a,l,c,h=150,d=235)=>{n.beginPath(),n.arc(256,256,d,s(a),s(l)),n.arc(256,256,h,s(l),s(a),!0),n.closePath(),n.fillStyle=c,n.fill()};r(0,300,"#e9e3ff"),r(t-30,t+30,"#ffd23f"),r(t-15,t+15,"#7cf0a8"),r(t-5,t+5,"#ff5fa2"),n.strokeStyle="#2a1740",n.fillStyle="#2a1740",n.textAlign="center",n.textBaseline="middle";for(let a=0;a<=300;a+=10){let l=s(a),c=a%50===0;n.lineWidth=c?8:4,n.beginPath(),n.moveTo(256+Math.cos(l)*(c?190:210),256+Math.sin(l)*(c?190:210)),n.lineTo(256+Math.cos(l)*238,256+Math.sin(l)*238),n.stroke(),c&&(n.font='44px "Lilita One", sans-serif',n.fillText(String(a),256+Math.cos(l)*140,256+Math.sin(l)*140))}n.font='64px "Lilita One", sans-serif',n.fillStyle="#ff3355",n.fillText(`${t}`,256,360),n.font='30px "Lilita One", sans-serif',n.fillStyle="#2a1740",n.fillText("TARGET",256,410);let o=new pi(e);return o.colorSpace=Le,o}update(t,e){this.time+=t;let n=this.time,s=this.spec,r=o=>o>e-12&&o<e+140;for(let o=0;o<s.items.length;o++){let a=s.items[o];if(!a.alive&&a.anim<=0)continue;if(!r(a.d)&&a.alive){a.parked||(An.makeScale(0,0,0),a.mesh.setMatrixAt(a.slot,An),a.parked=!0);continue}a.parked=!1,this.W(a.x,a.d,.3+a.y*1.3+Math.sin(n*3+a.phase)*.12,We);let l=We.x,c=We.y,h=We.z,d=1.45;if(!a.alive){a.anim-=t;let f=1-Math.max(0,a.anim)/.18;l+=(a.tx-l)*f,c+=(a.ty-c)*f,h+=(a.tz-h)*f,d*=1-f*.9,a.anim<=0&&(d=0)}or.set(a.k==="donut"||a.k==="melon"?0:.25,n*1.6+a.phase,0),vi.setFromEuler(or),We.set(l,c,h),zi.setScalar(d),An.compose(We,vi,zi),a.mesh.setMatrixAt(a.slot,An)}Object.values(this.foodMeshes).forEach(o=>o.instanceMatrix.needsUpdate=!0);for(let o=0;o<s.coins.length;o++){let a=s.coins[o];if(!a.alive&&a.anim<=0)continue;let l=1.25;this.W(a.x,a.d,a.y+Math.sin(n*4+o)*.08,We);let c=We.x,h=We.y,d=We.z;if(!a.alive){a.anim-=t;let f=1-Math.max(0,a.anim)/.2;c+=(a.tx-c)*f,h+=(a.ty+1.5-h)*f,d+=(a.tz-d)*f,l=1-f,a.anim<=0&&(l=0)}!r(a.d)&&a.alive&&(l=0),or.set(0,n*4+o*.3,0),vi.setFromEuler(or),We.set(c,h,d),zi.setScalar(l),An.compose(We,vi,zi),this.coinMesh.setMatrixAt(a.slot,An)}this.coinMesh.instanceMatrix.needsUpdate=!0,s.walls.forEach(o=>{o.view.broken&&this.updateWall(o.view,t)}),this.finish.walls&&this.finish.walls.forEach(o=>o.view.broken&&this.updateWall(o.view,t)),s.balls.forEach(o=>{let a=Math.sin(n*o.freq+o.phase)*o.amp,l=1+Math.abs(Math.sin(n*3.2+o.phase))*1.3;o.pos.set(a,l,-o.d),this.W(a,o.d,l,o.mesh.position),o.mesh.rotation.z=-a*1.2,o.mesh.rotation.x=n*2}),s.hammers.forEach(o=>{let a=Math.sin(n*o.speed+o.phase)*1.05;o.pivot.rotation.z=a,o.headPos.set(Math.sin(a)*4.6,6.1-Math.cos(a)*4.6,-o.d)}),s.pads.forEach(o=>{o.tex.offset.y+=t*(o.kind==="gym"?1.2:-1.2)}),s.keys.forEach(o=>{o.taken||(o.group.position.y=o.baseY+1.35+Math.sin(n*2.6)*.18,o.model.rotation.y=n*2.2,o.ring.rotation.z=n,o.ring.scale.setScalar(1+Math.sin(n*5)*.08))}),s.powers.forEach(o=>{o.taken||(o.group.position.y=o.baseY+1.2+Math.sin(n*3)*.2,o.model.rotation.y=n*2)}),this.finish.doors&&this.finish.doors.forEach(o=>{o.wob>0&&(o.wob=Math.max(0,o.wob-t*2),o.group.scale.x=1+Math.sin(o.wob*30)*.06*o.wob,o.group.rotation.z=Math.sin(o.wob*25)*.02*o.wob)})}};var Ia=new Zt,lf=new Ye,cf=new rn,hf=new P,uf=new P,df=new xt,lr=class{constructor(t,e,n,s){this.max=n,this.im=new _n(e,s,n),this.im.frustumCulled=!1,this.im.instanceMatrix.setUsage(Md),this.p=[];for(let r=0;r<n;r++)this.p.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,s:1,rx:0,ry:0,rz:0,wx:0,wy:0,wz:0,drag:0,grow:0,flat:1}),this.im.setColorAt(r,df.set("#ffffff")),Ia.makeScale(0,0,0),this.im.setMatrixAt(r,Ia);this.next=0,t.add(this.im)}spawn(t){var s,r,o,a;let e=this.next;this.next=(this.next+1)%this.max;let n=this.p[e];Object.assign(n,{life:t.life||1,max:t.life||1,x:t.x,y:t.y,z:t.z,vx:t.vx||0,vy:t.vy||0,vz:t.vz||0,g:(s=t.g)!=null?s:18,s:t.s||.1,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,wx:(Math.random()-.5)*((r=t.spin)!=null?r:12),wy:(Math.random()-.5)*((o=t.spin)!=null?o:12),wz:(Math.random()-.5)*((a=t.spin)!=null?a:12),drag:t.drag||0,grow:t.grow||0,flat:t.flat||1}),this.im.setColorAt(e,df.set(t.color||"#ffffff")),this.im.instanceColor.needsUpdate=!0}update(t){let e=!1;for(let n=0;n<this.max;n++){let s=this.p[n];if(s.life<=0)continue;e=!0,s.life-=t,s.vy-=s.g*t;let r=Math.max(0,1-s.drag*t);s.vx*=r,s.vy*=r,s.vz*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.03&&s.g>0&&(s.y=.03,s.vy*=-.3,s.vx*=.7,s.vz*=.7),s.rx+=s.wx*t,s.ry+=s.wy*t,s.rz+=s.wz*t;let o=Math.max(0,s.life/s.max),a=s.life<=0?0:s.s*(s.grow?1+(1-o)*s.grow:Math.min(1,o*3));cf.set(s.rx,s.ry,s.rz),lf.setFromEuler(cf),hf.set(s.x,s.y,s.z),uf.set(a,a*s.flat,a),Ia.compose(hf,lf,uf),this.im.setMatrixAt(n,Ia)}e&&(this.im.instanceMatrix.needsUpdate=!0)}},Pa=class{constructor(t){this.scene=t,this.cubes=new lr(t,Ft.cube,420,new Me({color:"#ffffff"})),this.puffs=new lr(t,Ft.puff,160,new gi({color:"#ffffff"})),this.stars=new lr(t,Ft.star,120,new Me({color:"#ffffff"})),this.lines=new lr(t,new de(.04,.04,3.5),40,new Me({color:"#ffffff",transparent:!0,opacity:.55}))}crumbs(t,e,n=10,s=1){for(let r=0;r<n;r++){let o=Math.random()*Math.PI*2,a=(2+Math.random()*4)*s;this.cubes.spawn({x:t.x,y:t.y,z:t.z,vx:Math.cos(o)*a,vy:3+Math.random()*5*s,vz:Math.sin(o)*a,s:.07+Math.random()*.09,color:e[r%e.length],life:.6+Math.random()*.4})}}confetti(t,e=60,n=6,s=12){let r=["#ff5fa2","#ffd23f","#3ddc97","#5ac8fa","#b69cff","#ff8c42","#ffffff"];for(let o=0;o<e;o++)this.cubes.spawn({x:t.x+(Math.random()-.5)*n,y:t.y,z:t.z+(Math.random()-.5)*n*.5,vx:(Math.random()-.5)*8,vy:s*(.5+Math.random()*.7),vz:(Math.random()-.5)*8,s:.16+Math.random()*.1,flat:.15,color:r[o%r.length],life:1.8+Math.random()*1.2,g:9,drag:1.6,spin:16})}puff(t,e=6,n="#ffffff",s=.35,r=1.5){for(let o=0;o<e;o++){let a=Math.random()*Math.PI*2;this.puffs.spawn({x:t.x+Math.cos(a)*.3,y:t.y+.1,z:t.z+Math.sin(a)*.3,vx:Math.cos(a)*2.2,vy:r*Math.random(),vz:Math.sin(a)*2.2,g:0,drag:3,s:s*(.6+Math.random()*.6),grow:1.2,color:n,life:.45+Math.random()*.3,spin:2})}}sparkle(t,e=6,n="#ffd23f",s=.16){for(let r=0;r<e;r++){let o=Math.random()*Math.PI*2;this.stars.spawn({x:t.x,y:t.y,z:t.z,vx:Math.cos(o)*3,vy:2+Math.random()*4,vz:Math.sin(o)*3,s:s*(.6+Math.random()*.8),color:n,life:.6+Math.random()*.4,g:6,drag:2,spin:8})}}splash(t,e=40){for(let n=0;n<e;n++){let s=Math.random()*Math.PI*2,r=2+Math.random()*5;this.puffs.spawn({x:t.x,y:t.y,z:t.z,vx:Math.cos(s)*r,vy:6+Math.random()*9,vz:Math.sin(s)*r,s:.2+Math.random()*.3,color:"#e8fbff",life:1+Math.random()*.5,g:20,drag:.5,spin:2})}}sweat(t,e="#9fdcff"){this.puffs.spawn({x:t.x+(Math.random()-.5)*.6,y:t.y,z:t.z,vx:(Math.random()-.5)*3,vy:3+Math.random()*2,vz:(Math.random()-.5)*1,s:.08,color:e,life:.5,g:14,spin:1})}speedLine(t){let e=Math.random()*Math.PI*2,n=3+Math.random()*3;this.lines.spawn({x:t.position.x+Math.cos(e)*n,y:t.position.y+Math.sin(e)*n*.6,z:t.position.z-8-Math.random()*10,vz:60,g:0,s:1,life:.35,spin:0})}update(t){this.cubes.update(t),this.puffs.update(t),this.stars.update(t),this.lines.p.forEach(e=>{e.rx=e.ry=e.rz=0}),this.lines.update(t)}};var Rn=me.TRACK_W/2,Qn=(i,t,e)=>Math.max(t,Math.min(e,i)),ls=(i,t,e)=>i+(t-i)*e,Av={id:"boss",name:"Big Bruno",gender:"boy",skin:"#e9b48f",hair:"#141018",hairStyle:"topknot",top:"#e9b48f",bottom:"#2a1740",dress:!1,shoes:"#e9b48f",acc:["mawashi","headband"],accColor:"#ff3355"},La=class{constructor(t,e){this.canvas=t,this.ui=e,this.state="boot",this.paused=!1,this.timeScale=1,this.slowmo=0,this.shake=0,this.fpsSamples=[],this.keys={},this.drag=null,this.level=1}init(){let t=ft.data.settings.quality;this.quality=this.qualityFor(t),this.renderer=new $s({canvas:this.canvas,antialias:this.quality.aa,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=Le,this.renderer.toneMapping=$n,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Jc,this.renderer.setPixelRatio(this.quality.dpr),this.scene=new Xs,this.camera=new Ke(58,16/9,.1,700),this.camera.position.set(0,3,7),this.camLook=new P(0,1.2,0),this.camPos=new P(0,3,7),Bd(),this.world=new Ra(this.scene,this.quality),this.fx=new Pa(this.scene),this.player=new yi(this.skinDef(ft.data.skin),{shadows:this.quality.shadows}),this.scene.add(this.player.root),this.boardMesh=new pt(Ft.board,Yt("#ffffff",{vertexColors:!0,rim:.4})),this.boardMesh.visible=!1,this.boardMesh.scale.setScalar(1.1),this.boardMesh.position.y=.2,this.player.root.add(this.boardMesh),this.blob=new pt(new Zs(.6,24),new Me({color:"#2a1740",transparent:!0,opacity:.22,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.02,this.scene.add(this.blob),this.resize(),window.addEventListener("resize",()=>this.resize()),this.bindInput(),this.last=performance.now();let e=n=>{requestAnimationFrame(e),this.frame(n)};requestAnimationFrame(e)}qualityFor(t){let e=window.devicePixelRatio||1;return t==="low"?{name:"low",dpr:1,aa:!1,shadows:!1,shadowSize:512}:t==="high"?{name:"high",dpr:Math.min(e,2),aa:!0,shadows:!0,shadowSize:2048}:{name:"auto",dpr:Math.min(e,1.5),aa:!0,shadows:!0,shadowSize:1024}}setQuality(t){ft.data.settings.quality=t,ft.save(),this.quality=this.qualityFor(t),this.renderer.setPixelRatio(this.quality.dpr),this.applyShadows(this.quality.shadows),this.resize()}applyShadows(t){this.quality.shadows=t,this.world.sun.castShadow=t,this.renderer.shadowMap.enabled=t,this.scene.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})}skinDef(t){return Un(t,ft.data.hat,ft.data.dye)}setSkin(t,e=ft.data.hat,n=ft.data.dye){let s=this.player.weight;this.player.setSkin(Un(t,e,n)),this.player.setWeight(s,!0),this.player.root.add(this.boardMesh),this.player.setMode("wave"),this.waveT=1.2}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e;let n=58;if(this.camera.aspect<1.2){let s=2*Math.atan(Math.tan(Yr.degToRad(n)/2)*1.2);this.camera.fov=Qn(Yr.radToDeg(2*Math.atan(Math.tan(s/2)/this.camera.aspect)),n,78)}else this.camera.fov=n;this.baseFov=this.camera.fov,this.camera.updateProjectionMatrix()}bindInput(){this.canvas.addEventListener("pointerdown",n=>{if(X.unlock(),!this.paused){if(this.state==="home"){this.ui.requestStart(),this.drag={x:n.clientX,tx:0,id:n.pointerId};return}this.state==="run"&&(this.drag={x:n.clientX,tx:this.P.tx,id:n.pointerId}),this.state==="finish"&&this.fin&&this.fin.type==="boss"&&this.bossTap()}}),window.addEventListener("pointermove",n=>{if(!this.drag||this.state!=="run"||this.paused)return;let s=me.TRACK_W/(Math.min(window.innerWidth,1100)*.5);this.P.tx=Qn(this.drag.tx+(n.clientX-this.drag.x)*s,-Rn,Rn)});let e=()=>this.drag=null;window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),window.addEventListener("keydown",n=>{if((["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," ","Space"].includes(n.key)||n.code==="Space")&&n.preventDefault(),X.unlock(),this.keys[n.code]=!0,n.repeat)return;if(n.code==="KeyP"){(this.state==="run"||this.state==="finish")&&this.ui.togglePause();return}if(this.ui.modalOpen()||this.paused)return;let s=n.code==="Space"||n.code==="Enter"||n.code==="ArrowUp"||n.code==="KeyW",r=["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(n.code);this.state==="home"&&(s||r)?this.ui.requestStart():this.state==="finish"&&this.fin&&this.fin.type==="boss"&&(s||r)&&this.bossTap()}),window.addEventListener("keyup",n=>this.keys[n.code]=!1),window.addEventListener("blur",()=>this.keys={})}loadLevel(t){this.level=t,this.view&&this.view.dispose(),this.boss&&(this.scene.remove(this.boss.root),this.boss.dispose(),this.boss=null),this.spec=$d(t),this.world.setTheme(this.spec.theme),this.view=new Ca(this.scene,this.spec,this.quality);let e=ft.data.upgrades;this.P={d:0,x:0,tx:0,w:me.W_START,y:0,vy:0,air:!1,stun:0,inv:0,board:0,magnet:0,fever:0,combo:0,comboT:0,coins:0,junk:0,veg:0,walls:0,gates:0,gateIdx:0,itemIdx:0,coinIdx:0,speedMul:1,snackK:1+e.snack*.08,vegK:1+e.veggie*.08,padTick:0,ramp:null,keys:0},this.player.setWeight(this.P.w,!0),this.player.root.position.set(0,0,0),this.player.root.rotation.set(0,0,0),this.player.root.scale.setScalar(1),this.player.setMode("idle"),this.boardMesh.visible=!1,this.fin=null,this.state="home",this.timeScale=1,this.slowmo=0,this.homeT=0,this.snapCam=!0,this.spec.goal.type==="boss"&&this.spawnBoss(),X.music("menu"),X.setFever(!1),this.ui.onLevelLoaded(this.spec),this.emitHud(!0)}spawnBoss(){let t=new yi(Av,{shadows:this.quality.shadows});t.setWeight(Math.min(300,this.spec.goal.target+70),!0),t.root.scale.setScalar(1.3);let e=this.spec.length+16;t.root.position.set(0,0,-e-1.8),t.setMode("idle"),this.scene.add(t.root),this.boss=t}startRun(){this.state==="home"&&(this.state="run",this.player.setMode("run"),this.turnT=0,X.music("run"),X.play("whoosh"),ne.gameplayStart(),ne.setContext({level:this.level,goal:this.spec.goal.type,skin:ft.data.skin}),this.runStart=performance.now(),this.fpsSamples=[])}pause(t=!1){this.paused||(this.paused=!0,this.drag=null,this.keys={},!t&&(this.state==="run"||this.state==="finish")&&ne.gameplayStop())}resume(){this.paused&&(this.paused=!1,this.last=performance.now(),(this.state==="run"||this.state==="finish")&&ne.gameplayStart())}helps(t,e){let n=this.spec.goal;if(n.type==="squeeze")return e<t-.01?1:e>t+.01?-1:0;if(n.type==="scale"){let s=Math.abs(t-n.target),r=Math.abs(e-n.target);return r<s-.01?1:r>s+.01?-1:0}return e>t+.01?1:e<t-.01?-1:0}tw(t,e,n=0,s=new P){return Ma(this.spec&&this.spec.path,t,e,n,s)}sw(t){return this.tw(t.x,-t.z,t.y)}headPos(t=new P){let e=this.player.root.position;return t.set(e.x,e.y+2.3+bn(this.P.w)*.2,e.z)}setWeight(t,{text:e=!0,cls:n=null,big:s=!1}={}){let r=this.P,o=r.w;t=Qn(t,me.W_MIN,me.W_MAX),r.w=t,this.player.setWeight(t);let a=Math.round(t-o);if(e&&a!==0){let l=this.helps(o,t);this.ui.float(`${a>0?"+":""}${a}`,this.headPos(),n||(l>0?"good":l<0?"bad":"neutral"),s)}return t-o}addCombo(){let t=this.P;t.combo=t.comboT>0?t.combo+1:1,t.comboT=1.6,t.combo%10===0&&(this.ui.banner(`COMBO x${t.combo}!`,"combo"),X.play("power")),t.combo===20&&this.level>=6&&t.fever<=0&&this.startFever()}startFever(){this.P.fever=6,X.play("fever"),X.setFever(!0),this.ui.setFever(!0),this.ui.banner("SNACK FEVER!","fever"),this.shake=.3}hitObstacle(t){let e=this.P;if(e.inv>0||e.board>0||e.fever>0)return!1;e.stun=.75,e.inv=1.4,e.combo=0,e.comboT=0,this.player.setMode("stumble"),X.play("bonk"),X.vibrate(80),this.shake=.5;let n=Math.min(e.coins,5);if(e.coins-=n,n>0){this.ui.float(`-${n}`,this.headPos(),"coinloss");for(let s=0;s<n*2;s++)this.fx.cubes.spawn({x:this.player.root.position.x,y:this.player.root.position.y+1.4,z:this.player.root.position.z,vx:(Math.random()-.5)*8,vy:6+Math.random()*4,vz:(Math.random()-.2)*6,s:.22,flat:.25,color:"#ffc93c",life:1.2})}return this.fx.sparkle(t?this.sw(t):this.headPos(),6,"#ffffff"),!0}frame(t){if(this.manual)return;let e=(t-this.last)/1e3;if(this.last=t,(!isFinite(e)||e<0)&&(e=0),e=Math.min(e,1/20),this.coverMode){this.coverMode.update(e),this.renderer.render(this.scene,this.camera);return}if(this.state==="run"&&!this.paused&&this.quality.name==="auto"&&this.autoQuality(e),!this.paused&&this.state!=="boot"){this.slowmo>0?(this.slowmo-=e,this.timeScale=.22):this.timeScale=ls(this.timeScale,1,Math.min(1,e*8));let n=e*this.timeScale,s=Math.max(1,Math.ceil(n/(1/120))),r=n/s;for(let o=0;o<s;o++)this.update(r);this.updateVisual(n,e)}this.renderer.render(this.scene,this.camera)}autoQuality(t){if(!this.qualityLocked&&(this.fpsSamples.push(t),this.fpsSamples.length>=150)){let e=this.fpsSamples.reduce((s,r)=>s+r,0)/this.fpsSamples.length;this.fpsSamples=[];let n=1/e;n<42&&this.quality.dpr>1?(this.quality.dpr=1,this.renderer.setPixelRatio(1),this.resize()):n<38&&this.quality.shadows?(this.applyShadows(!1),this.qualityLocked=!0):n>=42&&(this.qualityLocked=!0)}}update(t){this.P&&(this.state==="run"?this.updateRun(t):this.state==="finish"&&this.updateFinish(t))}updateRun(t){let e=this.P,n=this.spec;e.stun=Math.max(0,e.stun-t),e.inv=Math.max(0,e.inv-t),e.comboT=Math.max(0,e.comboT-t),e.board>0&&(e.board-=t,e.board<=0&&(this.boardMesh.visible=!1,X.play("land"),this.fx.puff(this.player.root.position,8))),e.magnet=Math.max(0,e.magnet-t),e.fever>0&&(e.fever-=t,e.fever<=0&&(X.setFever(!1),this.ui.setFever(!1)));let s=(this.keys.ArrowRight||this.keys.KeyD?1:0)-(this.keys.ArrowLeft||this.keys.KeyA?1:0);s&&(e.tx=Qn(e.tx+s*10*t,-Rn,Rn));let r=wn(e.w)/2,o=Math.max(0,Rn-r*.85);e.tx=Qn(e.tx,-Rn,Rn);let a=Qn(e.tx,-o,o),l=e.x;e.x+=(a-e.x)*Math.min(1,t*13),this.steerVel=(e.x-l)/Math.max(t,1e-4);let c=n.speed*(e.stun>0?.35:1)*(e.board>0?1.35:1)*(e.fever>0?1.2:1)*(1-bn(e.w)*.12);e.speedMul=ls(e.speedMul,c/n.speed,Math.min(1,t*4));let h=e.d;if(e.d+=n.speed*e.speedMul*t,e.air)e.vy-=26*t,e.y+=e.vy*t,e.y<=0&&(e.y=0,e.air=!1,e.vy=0,X.play("land"),this.fx.puff(this.player.root.position,10),this.player.jig.v-=4,this.shake=Math.max(this.shake,.15+bn(e.w)*.3),this.player.setMode(e.board>0?"hover":"run"));else{e.y=0;for(let x of n.ramps)x.used||e.d>=x.d&&e.d<=x.d+4.2&&Math.abs(e.x-x.x)<1.4&&(e.y=(e.d-x.d)/4.2*1.35,e.onRamp=x);if(e.onRamp&&(e.d>e.onRamp.d+4.2||Math.abs(e.x-e.onRamp.x)>=1.4)){let x=e.onRamp;e.onRamp=null,e.d>x.d+4.2&&(x.used=!0,e.air=!0,e.vy=13.5*(1.25-.55*bn(e.w)),this.player.setMode("air"),X.play("jump"),this.ui.float("WHEEE!",this.headPos(),"neutral"))}}let d=n.items;for(;e.itemIdx<d.length&&d[e.itemIdx].d<e.d-3;)e.itemIdx++;let f=r+.45,u=e.fever>0;for(let x=e.itemIdx;x<d.length;x++){let b=d[x];if(b.d>e.d+(u?6:1.2))break;if(!b.alive)continue;let M=Math.abs(b.d-e.d),I=Math.abs(b.x-e.x),A=Math.abs(b.y+.4-(e.y+.9));(M<.9&&I<f&&A<1.6||u&&M<6&&I<4&&b.junk===(this.spec.goal.type!=="squeeze"))&&this.eat(b)}let p=n.coins;for(;e.coinIdx<p.length&&p[e.coinIdx].d<e.d-3;)e.coinIdx++;let _=e.magnet>0||e.board>0||e.fever>0;for(let x=e.coinIdx;x<p.length;x++){let b=p[x];if(b.d>e.d+(_?9:1.2))break;if(!b.alive)continue;let M=Math.abs(b.d-e.d),I=Math.abs(b.x-e.x),A=Math.abs(b.y-(e.y+1));(M<.9&&I<f+.1&&A<1.5||_&&M<9&&I<5&&b.y<3.5+e.y)&&this.grabCoin(b)}for(;e.gateIdx<n.gates.length&&n.gates[e.gateIdx].d<h-1;)e.gateIdx++;let g=n.gates[e.gateIdx];g&&!g.used&&h<g.d&&e.d>=g.d&&this.passGate(g);for(let x of n.walls)x.hit||e.d<x.d-.7||e.d>x.d+.6||!(e.x+r*.7>x.x0&&e.x-r*.7<x.x1)||(x.hit=!0,e.w>=x.req||e.board>0||e.fever>0?(this.view.breakWall(x.view,e.x,1),x.sign.visible=!1,e.walls++,X.play("smash"),X.vibrate(40),this.shake=.55,this.slowmo=.07,this.fx.crumbs(this.tw(e.x,x.d,1.2),["#ffb3d1","#ff8fc0","#ffffff"],18,1.4),this.fx.puff(this.tw(e.x,x.d,.5),8),this.ui.banner("SMASH!","smash"),e.coins+=3,this.ui.float("+3",this.headPos(),"coin"),this.player.setMode("smash"),this.smashPose=.35):(this.hitObstacle(new P(e.x,1.5,-x.d)),e.d=x.d-1.6,e.tx=x.x0>-Rn+.1?-Rn+1.2:Rn-1.2,this.ui.float(`NEED ${x.req}!`,this.headPos(),"bad",!0),x.hit=!1,x.cool=1));for(let x of n.balls){if(Math.abs(x.d-e.d)>1.6){x.hit=!1;continue}if(x.hit)continue;let b=x.pos.x-e.x,M=x.pos.y-(e.y+1);Math.sqrt(b*b+M*M)<1+r*.75&&(x.hit=!0,this.hitObstacle(x.pos)||(this.fx.sparkle(this.sw(x.pos),8,"#ffffff"),X.play("pop")))}for(let x of n.hammers){if(Math.abs(x.d-e.d)>1.3){x.hit=!1;continue}if(x.hit)continue;let b=x.headPos.x-e.x,M=x.headPos.y-(e.y+1.1);Math.abs(b)<.75+r*.7&&Math.abs(M)<1.3&&(x.hit=!0,this.hitObstacle(x.headPos)&&(e.tx=Qn(e.x+Math.sign(b||1)*-2.5,-Rn,Rn)))}for(let x of n.gaps){if(x.done||e.d<x.d-.5)continue;if(x.done=!0,Math.abs(e.x-x.x)>x.w/2+.9&&this.hitObstacle(new P(e.x,1.2,-x.d)),e.x=x.x,e.tx=x.x,wn(e.w)>x.w){let M=me.W_MIN,I=e.w;for(let A=0;A<20;A++){let E=(M+I)/2;wn(E)<=x.w-.04?M=E:I=E}this.setWeight(M,{big:!0}),this.ui.banner("SQUEEZE!","squeeze"),X.play("squeeze");for(let A=0;A<10;A++)this.fx.sweat(this.headPos());this.player.gulp=1}else this.ui.float("PERFECT FIT",this.headPos(),"good"),X.play("whoosh")}let m=null;for(let x of n.pads)e.d>=x.d&&e.d<=x.d+x.len&&e.x>=x.x0-.2&&e.x<=x.x1+.2&&!e.air&&(m=x);if(m){let x=m.kind==="gym"?-26*e.vegK:26*e.snackK;if(this.setWeight(e.w+x*t,{text:!1}),e.padTick+=t,e.padTick>.22){e.padTick=0;let b=this.headPos();m.kind==="gym"?(this.fx.sweat(b),X.play("sweat")):(this.fx.crumbs(b,uh.burger,2,.4),X.play("eatJunk",Math.random()*3)),this.ui.float(m.kind==="gym"?"-"+Math.round(26*.22*e.vegK):"+"+Math.round(26*.22*e.snackK),b,this.helps(0,x)>0?"good":"bad")}}for(let x of n.keys)x.taken||Math.abs(x.d-e.d)>1.1||Math.abs(x.x-e.x)>r+1||(x.taken=!0,x.group.visible=!1,e.keys++,X.play("power"),X.vibrate(30),this.fx.sparkle(this.tw(x.x,x.d,1.3),18,"#ffd23f",.22),this.ui.keyPickup(Math.min(3,ft.data.keys+e.keys)));for(let x of n.powers)x.taken||Math.abs(x.d-e.d)>1||Math.abs(x.x-e.x)>r+.9||(x.taken=!0,x.group.visible=!1,X.play("power"),this.fx.sparkle(this.tw(x.x,x.d,1.2),14,"#ffffff",.2),x.kind==="board"?(e.board=6,this.boardMesh.visible=!0,this.player.setMode("hover"),this.ui.banner("HOVERBOARD!","power")):(e.magnet=8,this.ui.banner("COIN MAGNET!","power")));if(this.player.mode==="stumble"&&e.stun<=0&&this.player.setMode(e.board>0?"hover":"run"),this.player.mode==="smash"&&(this.smashPose-=t,this.smashPose<=0&&this.player.setMode("run")),e.board>0&&!e.air&&this.player.mode==="run"&&this.player.setMode("hover"),e.board<=0&&this.player.mode==="hover"&&this.player.setMode("run"),!e.coached&&e.d>13&&this.level<=3){e.coached=!0;let x={smash:"EAT JUNK FOOD TO GROW!",squeeze:"EAT VEGGIES TO SLIM DOWN!",scale:`GREEN GATES HELP - HIT ${n.goal.target}!`}[n.goal.type];x&&this.ui.banner(x,"goal")}e.d>=n.length&&this.enterFinish()}eat(t){let e=this.P;t.alive=!1,t.anim=.18;let n=this.headPos();t.tx=n.x,t.ty=n.y-.6,t.tz=n.z;let s=t.junk?4*e.snackK:-4*e.vegK,r=e.w;this.setWeight(e.w+s,{text:!1});let o=this.helps(r,e.w);this.ui.float(`${s>0?"+":""}${Math.round(s)}`,n,o>0?"good":o<0?"bad":"neutral"),t.junk?e.junk++:e.veg++,this.player.eat(),this.addCombo(),X.play(t.junk?"eatJunk":"eatVeg",Math.min(e.combo,12)*.5),this.fx.crumbs(this.tw(t.x,t.d,1.2+t.y),uh[t.k],6,.8),e.combo>0&&e.combo%25===0&&t.junk&&X.play("burp",0,.25)}grabCoin(t){let e=this.P;t.alive=!1,t.anim=.2;let n=this.headPos();t.tx=n.x,t.ty=n.y-1,t.tz=n.z;let s=e.fever>0?2:1;e.coins+=s,this.addCombo(),X.play("coin",Math.min(e.combo,14)),this.fx.sparkle(this.tw(t.x,t.d,t.y),2,"#ffd23f",.12),this.ui.hudCoins(e.coins)}passGate(t){let e=this.P;t.used=!0,e.gates++;let n=t.panels.findIndex(c=>e.x>=c.x0&&e.x<c.x1);n<0&&(n=e.x<0?0:t.panels.length-1);let s=t.panels[n],r=s.opt;r.op==="?"&&(r=Xd(),X.play("gateMystery"),this.ui.banner(`? = ${r.op}${r.v}`,"mystery"));let o=e.w,a=mh(e.w,r);this.setWeight(a,{big:!0});let l=this.helps(o,e.w);X.play(l>=0?"gateGood":"gateBad"),l>0&&X.vibrate(25),s.panel.visible=!1,s.lab.visible=!1,this.fx.confetti(this.tw(s.cx,t.d,1.4),26,3,7),this.fx.puff(this.tw(s.cx,t.d,.4),6,"#ffffff"),this.shake=Math.max(this.shake,.18),this.player.gulp=1,t.panels.forEach((c,h)=>{h!==n&&(c.mat.opacity=.15)})}enterFinish(){let t=this.P;this.state="finish";let e=this.spec.goal.type;this.fin={type:e,t:0,phase:"go",mult:1,idx:0,done:!1},t.fever=0,t.board=0,t.magnet=0,this.boardMesh.visible=!1,X.setFever(!1),this.ui.setFever(!1),this.fx.confetti(new P(0,4.5,-this.spec.length),70,8,6),X.play("gateGood"),this.ui.enterFinish(e),e==="boss"&&(X.music("boss"),this.fin.p=0,this.fin.phase="walk"),this.player.mode!=="run"&&this.player.setMode("run")}updateFinish(t){let e=this.P,n=this.fin,s=this.spec;if(n.t+=t,e.inv=0,n.type==="smash"){let r=this.view.finish.walls;if(n.phase==="go"){e.x+=(0-e.x)*Math.min(1,t*6),e.d+=12*t,this.player.speed01=1.2;let o=r[n.idx];o&&e.d>=o.d-.9?e.w-o.cost>=me.W_MIN?(this.view.breakWall(o.view,0,1.2),o.sign.visible=!1,this.setWeight(e.w-o.cost,{cls:"neutral"}),n.mult=o.mult,n.idx++,X.play("smash"),X.play("multi",n.idx*1.5),X.vibrate(50),this.shake=.7,this.slowmo=.12,this.ui.multStamp(`x${o.mult}`),this.fx.crumbs(new P(0,1.5,-o.d),["#ffffff","#ffd23f","#ff8fc7"],14,1.6),this.player.setMode("smash"),n.idx>=r.length&&(n.phase="end",n.t=0,n.win=!0,this.player.setMode("dance"))):(n.phase="end",n.t=0,e.d=o.d-1.9,this.player.setMode("stumble"),X.play("bonk"),this.shake=.5,n.need=Math.ceil(o.cost+me.W_MIN-e.w),n.nextMult=o.mult):this.player.mode==="smash"&&n.t>.2&&this.player.setMode("run")}else n.phase==="end"&&(n.t>.9&&this.player.mode!=="dance"&&this.player.setMode("dance"),n.t>1.6&&this.finishResult())}else if(n.type==="squeeze"){let r=this.view.finish.doors;if(n.phase==="go"){e.x+=(0-e.x)*Math.min(1,t*6),e.d+=10*t;let o=r[n.idx];if(o&&e.d>=o.d-.35)if(wn(e.w)<=o.w)o.wob=1,n.mult=o.mult,n.idx++,X.play("squeeze"),X.play("multi",n.idx*1.5),this.ui.multStamp(`x${o.mult}`),this.fx.sparkle(new P(0,2,-o.d),8,"#ffffff"),this.player.gulp=1,n.idx>=r.length&&(n.phase="end",n.t=0,n.win=!0,this.player.setMode("dance"));else{n.phase="stuck",n.t=0,e.d=o.d-.35-wn(e.w)*.05,this.player.setMode("stuck"),X.play("squeeze"),o.wob=1,n.door=o,n.nextMult=o.mult;let a=me.W_MIN,l=e.w;for(let c=0;c<20;c++){let h=(a+l)/2;wn(h)<=o.w?a=h:l=h}n.need=Math.max(1,Math.ceil(e.w-a))}}else n.phase==="stuck"?(n.door&&(n.door.wob=Math.max(n.door.wob,.6)),n.t%.3<t&&X.play("squeeze"),n.t>1.7&&(n.phase="end",n.t=0,this.player.setMode("idle"))):n.phase==="end"&&(n.t>.2&&this.player.mode!=="dance"&&this.player.setMode("dance"),n.t>1.4&&this.finishResult())}else if(n.type==="scale"){let r=this.view.finish.d;if(n.phase==="go")e.x+=(0-e.x)*Math.min(1,t*6),e.d+=9*t,e.d>=r-3.2&&(n.phase="jump",n.t=0,n.d0=e.d,this.player.setMode("air"),X.play("jump"));else if(n.phase==="jump"){let o=Math.min(1,n.t/.6);e.d=ls(n.d0,r,o),e.y=.62+Math.sin(o*Math.PI)*2.2-(1-o)*.62*(1-o),o>=1&&(e.y=.62,n.phase="weigh",n.t=0,n.ang=this.view.finish.needleAngle,n.av=0,X.play("land"),this.shake=.3+bn(e.w)*.4,this.fx.puff(new P(0,.7,-r),12),this.player.setMode("idle"),this.player.root.rotation.y=0)}else if(n.phase==="weigh"){let o=this.view.weightToAngle(e.w);if(n.av+=((o-n.ang)*60-n.av*4.5)*t,n.ang+=n.av*t,this.view.finish.needle.rotation.z=n.ang,n.t%.08<t&&X.play("tick",n.t*4),this.ui.scaleReadout(Math.round(ls(0,e.w,Math.min(1,n.t/1.4)))),n.t>2){let a=Math.abs(e.w-s.goal.target);n.mult=a<=5?5:a<=15?3:a<=30?2:1,n.rating=a<=5?"PERFECT!":a<=15?"GREAT!":a<=30?"GOOD":"MISSED",n.diff=Math.round(e.w-s.goal.target),n.win=n.mult>1,n.phase="end",n.t=0,this.ui.multStamp(n.mult>1?`${n.rating} x${n.mult}`:"MISSED!"),X.play(n.mult>1?"stamp":"lose"),this.player.setMode(n.mult>1?"dance":"idle"),n.mult>=5&&this.fx.confetti(new P(0,4,-r),90,6,12)}}else n.phase==="end"&&n.t>1.6&&this.finishResult()}else n.type==="boss"&&this.updateBoss(t)}updateBoss(t){let e=this.P,n=this.fin,s=this.view.finish.d,r=this.boss;if(n.phase==="walk")e.x+=(0-e.x)*Math.min(1,t*6),e.d+=9*t,e.d>=s-1.2&&(e.d=s-1.2,n.phase="ready",n.t=0,this.player.setMode("sumo"),r.setMode("sumo"),this.ui.bossStart(e.w,this.spec.goal.target),X.play("stamp"));else if(n.phase==="ready")n.t>1.6&&(n.phase="fight",n.t=0);else if(n.phase==="fight"){let o=Math.floor(this.level/5);n.p-=t*(.19+o*.006),this.player.push=Math.max(0,this.player.push-t*3),r.push=.6+Math.sin(n.t*9)*.2,n.p>=1?(n.phase="win",n.t=0,n.win=!0,n.mult=5,n.bv=new P(0,11,-15),r.setMode("fall"),X.play("smash"),X.play("win",0,.2),this.shake=.8,this.slowmo=.25,this.ui.bossEnd(!0)):n.p<=-1&&(n.phase="lose",n.t=0,n.win=!1,n.mult=1,n.pv=new P(9,11,3),this.player.setMode("fall"),r.setMode("dance"),X.play("bonk"),this.shake=.6,this.ui.bossEnd(!1)),this.ui.bossMeter(n.p)}else if(n.phase==="win"){let o=r.root.position;n.bv.y-=22*t,o.addScaledVector(n.bv,t),o.y<-2.4&&!n.splashed&&(n.splashed=!0,this.fx.splash(o.clone().setY(-2.2),50),X.play("splash")),n.t>.5&&this.player.mode!=="dance"&&(this.player.setMode("dance"),this.fx.confetti(new P(0,4,-s),100,8,12)),n.t>2.4&&this.finishResult()}else n.phase==="lose"&&(n.pv.y-=22*t,e.x+=n.pv.x*t,e.y+=n.pv.y*t,e.d-=n.pv.z*t,e.y<-2.4&&!n.splashed&&(n.splashed=!0,this.fx.splash(new P(e.x,-2.2,-e.d),50),X.play("splash")),n.t>2.2&&this.finishResult());if(n.phase==="ready"||n.phase==="fight"){let o=s-n.p*4.2,a=.45+wn(e.w)*.22,l=.5+wn(Math.min(300,this.spec.goal.target+70))*.33;e.d=o-a,r.root.position.set(0,0,-(o+l)),r.root.rotation.y=0}}bossTap(){let t=this.fin;if(!t||t.phase!=="fight")return;let e=Qn(this.P.w/this.spec.goal.target,.35,2.6);t.p+=.05*Math.pow(e,.85),this.player.push=1,this.player.jig.v-=1.5,this.shake=Math.max(this.shake,.12),X.play("tap",Math.random()*4),this.ui.bossTapFx(),this.fx.puff(new P((Math.random()-.5)*1.5,.3,-this.P.d-.5),2,"#ffffff",.25)}finishResult(){if(this.state!=="finish")return;let t=this.P,e=this.fin;this.state="result",ne.gameplayStop(),ne.clearContext();let n=t.coins+25+this.level*4,s=1+ft.data.upgrades.coin*.1,r=e.type,o=1;r==="smash"||r==="squeeze"?o=e.mult>=8?3:e.mult>=5?2:1:r==="scale"?o=e.mult>=5?3:e.mult>=3?2:1:o=e.win?3:0;let a=r==="boss"&&!e.win,l=Math.round(a?t.coins*s:n*e.mult*s),c={level:this.level,type:r,win:!a,mult:e.mult,base:n,coins:t.coins,total:l,stars:o,weight:Math.round(t.w),need:e.need,nextMult:e.nextMult,rating:e.rating,diff:e.diff,stats:{junk:t.junk,veg:t.veg,coins:t.coins,walls:t.walls,gates:t.gates},keys:t.keys};this.lastResult=c,a?X.play("lose"):(this.player.setMode("dance"),X.play("win"),this.fx.confetti(new P(this.player.root.position.x,3,this.player.root.position.z-1),80,6,10)),X.music("menu"),setTimeout(()=>this.ui.showResult(c),a?300:700)}updateVisual(t,e){let n=this.P;if(!n)return;let s=this.player,r=s.root,o=this.spec;if(this.state==="home")this.homeT+=e,r.position.set(0,0,0),r.rotation.y=ls(r.rotation.y,0,Math.min(1,t*6)),this.waveT>0&&(this.waveT-=e,this.waveT<=0&&s.setMode("idle"));else{let l=this.fin,h=(this.state==="result"||l&&(l.phase==="weigh"||(l.phase==="end"||l.phase==="win")&&s.mode==="dance")?0:Math.PI)+nr(o.path,n.d);r.rotation.y=ls(r.rotation.y,h,Math.min(1,t*7)),this.tw(n.x,n.d,n.y,r.position),s.steer=Qn((this.steerVel||0)/12,-1,1)*(this.state==="run"?1:0),s.speed01=n.speedMul||1}s.update(t),this.boss&&this.boss.update(t),this.tw(n.x,n.d,.02,this.blob.position),this.blob.rotation.z=nr(o.path,n.d);let a=wn(n.w)*.7*(1/(1+Math.max(0,n.y)*.25));if(this.blob.scale.setScalar(a),this.blob.visible=r.position.y>-.5,this.view.update(t,n.d),this.fx.update(t),o.gates)for(let l=n.gateIdx;l<o.gates.length;l++){let c=o.gates[l];if(c.d>n.d+90)break;if(c.used)continue;let h=c.panels.map(d=>{if(d.opt.op==="?")return"#b14dff";let f=this.helps(n.w,mh(n.w,d.opt));return f>0?"#2fd67a":f<0?"#ff4d6d":"#ffd23f"});this.view.setGateColors(c,h)}if(n.fever>0&&Math.random()<.6){let l=new xt().setHSL(performance.now()/600%1,.9,.65);this.fx.stars.spawn({x:r.position.x+(Math.random()-.5),y:r.position.y+.5+Math.random()*1.5,z:r.position.z+.6,vx:0,vy:1,vz:4,s:.14,color:"#"+l.getHexString(),life:.6,g:0,spin:6})}(n.board>0||n.fever>0)&&this.state==="run"&&Math.random()<.5&&this.fx.speedLine(this.camera),this.updateCamera(t,e),this.world.update(t,this.camera,-r.position.z,r.position.x),this.emitHud()}updateCamera(t,e){let n=this.P,s=this.player.root,r=bn(n.w),o=this.camera,a=new P,l=new P,c=o.aspect<1.2,h=4;if(this.state==="home"){let u=this.homeT;c?(a.set(Math.sin(u*.25)*.4,1.7+r*.7,4.9+r*1.6),l.set(0,1+r*.25,0)):(a.set(Math.sin(u*.25)*.5,1.55+r*.6,5.7+r*1.8),l.set(0,.42+r*.2,0)),h=3}else if(this.state==="run"||this.state==="finish"&&this.fin.type!=="boss"&&this.fin.phase==="go"){let u=this.spec.path,p=6.3+r*2.6-(c?1.2:0);this.tw(n.x*(c?.22:.55),n.d-p,0,a),a.y=Math.max(a.y,Kr(u,n.d))+n.y*.6+3.9+r*1.9+(c?.5:0),this.tw(n.x*.4,n.d+6,0,l),l.y=Math.max(l.y,Kr(u,n.d)-.6)+1.2+n.y*.5,h=6,this.state==="finish"&&(this.fin.type==="squeeze"?(a.set(1,5.6+r*1.5,s.position.z+7+r*2),l.set(0,1,s.position.z-3)):(a.set(4.2+r*2,3.8+r,s.position.z+6.8+r*2),l.set(0,1.4,s.position.z-2.5)),h=3)}else if(this.fin&&this.fin.type==="scale"){let u=this.view.finish.d;a.set(5.5,4.4,-u+9.5+(c?4:0)),l.set(0,2.8,-u-1),h=2.5}else if(this.fin&&this.fin.type==="boss"){let u=this.view.finish.d;a.set(9.5+(c?3:0),5.2,-u+5),l.set(0,1.4,-u),h=2.5}else{let u=this.fin&&(this.fin.phase==="stuck"||this.fin.type==="squeeze"&&!this.fin.win);a.set(s.position.x+(u?1.2:2.6),(u?3.6:2.5)+r*1.2,s.position.z+5.4+r*1.8+(c?2.5:0)),l.set(s.position.x,1.3+r*.3,s.position.z-(u?1.5:0)),h=2.6}let d=1-Math.exp(-h*e);if(this.snapCam&&(d=1,this.snapCam=!1),this.camPos.lerp(a,d),this.camLook.lerp(l,d),o.position.copy(this.camPos),this.shake>0){this.shake=Math.max(0,this.shake-e*2.2);let u=this.shake*this.shake*.6;o.position.x+=(Math.random()-.5)*u,o.position.y+=(Math.random()-.5)*u}o.lookAt(this.camLook);let f=this.baseFov+(n.board>0||n.fever>0?8:0)+(this.state==="run"?(n.speedMul-1)*6:0);Math.abs(o.fov-f)>.05&&(o.fov=ls(o.fov,f,Math.min(1,e*3)),o.updateProjectionMatrix())}emitHud(t){let e=this.P;if(!e)return;let n=this.player.root,s=this.headPos(this._hp||(this._hp=new P));s.y+=.35;let r=s.clone().project(this.camera),o=Qn(e.d/this.spec.length,0,1);this.ui.hud({w:e.w,progress:o,coins:e.coins,combo:e.comboT>0?e.combo:0,sx:(r.x*.5+.5)*window.innerWidth,sy:(-r.y*.5+.5)*window.innerHeight,visible:r.z<1&&n.position.y>-1.5,helps:this.helpsLabel(),state:this.state,force:t})}helpsLabel(){let t=this.spec.goal,e=this.P.w;if(t.type==="scale"){let n=Math.abs(e-t.target);return n<=5?"good":n<=30?"ok":"bad"}return t.type==="boss"?e>=t.target?"good":e>=t.target*.75?"ok":"bad":"neutral"}fastForward(t,e=1/60){let n=Math.round(t/e);for(let s=0;s<n;s++)this.slowmo>0&&(this.slowmo-=e),this.update(e),this.updateVisual(e,e)}project(t){let e=t.clone().project(this.camera);return{x:(e.x*.5+.5)*window.innerWidth,y:(-e.y*.5+.5)*window.innerHeight,ok:e.z<1}}};var oe=(i,t="0 0 48 48")=>`<svg viewBox="${t}" aria-hidden="true" class="ico">${i}</svg>`,dt="#2a1740",ae={pause:oe(`<rect x="11" y="9" width="9" height="30" rx="3" fill="#fff" stroke="${dt}" stroke-width="3.5"/><rect x="28" y="9" width="9" height="30" rx="3" fill="#fff" stroke="${dt}" stroke-width="3.5"/>`),play:oe(`<path d="M15 9 L38 24 L15 39 Z" fill="#fff" stroke="${dt}" stroke-width="3.5" stroke-linejoin="round"/>`),gear:oe(`<path d="M24 6l4 1 1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2 1-5z" fill="#fff" stroke="${dt}" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="24" r="6" fill="#b69cff" stroke="${dt}" stroke-width="3"/>`),shirt:oe(`<path d="M17 7 L24 11 L31 7 L42 13 L38 22 L34 20 L34 41 L14 41 L14 20 L10 22 L6 13 Z" fill="#ff5fa2" stroke="${dt}" stroke-width="3.2" stroke-linejoin="round"/><path d="M19 8 Q24 15 29 8" fill="none" stroke="${dt}" stroke-width="3"/><circle cx="24" cy="28" r="4" fill="#ffd23f" stroke="${dt}" stroke-width="2.5"/>`),gift:oe(`<rect x="7" y="19" width="34" height="22" rx="3" fill="#ff5fa2" stroke="${dt}" stroke-width="3.2"/><rect x="5" y="13" width="38" height="9" rx="3" fill="#ff8fc7" stroke="${dt}" stroke-width="3.2"/><rect x="20" y="13" width="8" height="28" fill="#ffd23f" stroke="${dt}" stroke-width="3"/><path d="M24 13 C16 2 8 8 14 13 M24 13 C32 2 40 8 34 13" fill="#ffd23f" stroke="${dt}" stroke-width="3" stroke-linejoin="round"/>`),calendar:oe(`<rect x="6" y="10" width="36" height="32" rx="5" fill="#fff" stroke="${dt}" stroke-width="3.2"/><path d="M6 15a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v5H6z" fill="#ff4d6d" stroke="${dt}" stroke-width="3.2"/><rect x="13" y="5" width="5" height="10" rx="2" fill="#fff" stroke="${dt}" stroke-width="2.6"/><rect x="30" y="5" width="5" height="10" rx="2" fill="#fff" stroke="${dt}" stroke-width="2.6"/><path d="M18 31 l4 4 l8-9" fill="none" stroke="#3ddc97" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),wheel:oe(`<circle cx="24" cy="24" r="18" fill="#ffd23f" stroke="${dt}" stroke-width="3.2"/><path d="M24 24 L24 6 A18 18 0 0 1 39.6 15 Z" fill="#ff5fa2" stroke="${dt}" stroke-width="2"/><path d="M24 24 L39.6 33 A18 18 0 0 1 24 42 Z" fill="#5ac8fa" stroke="${dt}" stroke-width="2"/><path d="M24 24 L8.4 33 A18 18 0 0 1 8.4 15 Z" fill="#3ddc97" stroke="${dt}" stroke-width="2"/><circle cx="24" cy="24" r="4.5" fill="#fff" stroke="${dt}" stroke-width="3"/><path d="M24 1 l4 6 h-8z" fill="#ff4d6d" stroke="${dt}" stroke-width="2"/>`),target:oe(`<circle cx="24" cy="24" r="18" fill="#fff" stroke="${dt}" stroke-width="3.2"/><circle cx="24" cy="24" r="12" fill="#ff4d6d" stroke="${dt}" stroke-width="3"/><circle cx="24" cy="24" r="5" fill="#fff" stroke="${dt}" stroke-width="3"/><path d="M24 24 L40 8 M34 8 h6 v6" fill="none" stroke="${dt}" stroke-width="3.5" stroke-linecap="round"/>`),up:oe(`<path d="M24 6 L41 25 H31 V42 H17 V25 H7 Z" fill="#3ddc97" stroke="${dt}" stroke-width="3.2" stroke-linejoin="round"/>`),sound:oe(`<path d="M8 18 H16 L27 9 V39 L16 30 H8 Z" fill="#fff" stroke="${dt}" stroke-width="3.2" stroke-linejoin="round"/><path d="M32 17 Q37 24 32 31 M36 12 Q45 24 36 36" fill="none" stroke="${dt}" stroke-width="3.2" stroke-linecap="round"/>`),music:oe(`<path d="M18 34 V10 L38 6 V30" fill="none" stroke="${dt}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="13" cy="35" r="6" fill="#fff" stroke="${dt}" stroke-width="3.2"/><circle cx="33" cy="31" r="6" fill="#fff" stroke="${dt}" stroke-width="3.2"/>`),vibe:oe(`<rect x="15" y="7" width="18" height="34" rx="4" fill="#fff" stroke="${dt}" stroke-width="3.2"/><path d="M8 16 l-3 4 l3 4 l-3 4 M40 16 l3 4 l-3 4 l3 4" fill="none" stroke="${dt}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),star:oe(`<path d="M24 4 L30 17 L44 18 L33 28 L37 42 L24 34 L11 42 L15 28 L4 18 L18 17 Z" fill="#ffd23f" stroke="${dt}" stroke-width="3.2" stroke-linejoin="round"/>`),starEmpty:oe(`<path d="M24 4 L30 17 L44 18 L33 28 L37 42 L24 34 L11 42 L15 28 L4 18 L18 17 Z" fill="#e6dcf5" stroke="${dt}" stroke-width="3.2" stroke-linejoin="round"/>`),lock:oe(`<rect x="10" y="21" width="28" height="21" rx="4" fill="#ffd23f" stroke="${dt}" stroke-width="3.2"/><path d="M16 21 V15 a8 8 0 0 1 16 0 V21" fill="none" stroke="${dt}" stroke-width="3.5"/><circle cx="24" cy="31" r="3" fill="${dt}"/>`),check:oe(`<circle cx="24" cy="24" r="18" fill="#3ddc97" stroke="${dt}" stroke-width="3.2"/><path d="M15 25 l6 6 l12-13" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`),close:oe(`<path d="M13 13 L35 35 M35 13 L13 35" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M13 13 L35 35 M35 13 L13 35" stroke="${dt}" stroke-width="3" stroke-linecap="round"/>`),home:oe(`<path d="M6 24 L24 8 L42 24 M11 20 V41 H37 V20" fill="#fff" stroke="${dt}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="20" y="29" width="8" height="12" fill="#ff5fa2" stroke="${dt}" stroke-width="3"/>`),retry:oe(`<path d="M38 22 A14 14 0 1 1 30 11" fill="none" stroke="${dt}" stroke-width="4" stroke-linecap="round"/><path d="M27 4 L36 11 L27 17" fill="none" stroke="${dt}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),hand:oe(`<path d="M20 26 V9 a3.5 3.5 0 0 1 7 0 V22 l1-1 a3.5 3.5 0 0 1 6 2 l0 1 a3.5 3.5 0 0 1 6 2 v8 c0 6 -4 10 -10 10 h-4 c-4 0 -6 -2 -9 -5 l-7 -8 a3.5 3.5 0 0 1 5 -5 z" fill="#fff" stroke="${dt}" stroke-width="3" stroke-linejoin="round"/>`),scale:oe(`<rect x="6" y="12" width="36" height="30" rx="7" fill="#fff" stroke="${dt}" stroke-width="3.2"/><path d="M13 24 A11 11 0 0 1 35 24" fill="#e9e3ff" stroke="${dt}" stroke-width="3"/><path d="M24 25 L31 17" stroke="#ff4d6d" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="25" r="2.5" fill="${dt}"/>`),boss:oe(`<circle cx="24" cy="26" r="16" fill="#e9b48f" stroke="${dt}" stroke-width="3.2"/><ellipse cx="24" cy="9" rx="5" ry="5" fill="${dt}"/><path d="M12 19 Q24 13 36 19" fill="none" stroke="#ff3355" stroke-width="4"/><path d="M16 24 l5 2 M32 24 l-5 2" stroke="${dt}" stroke-width="3" stroke-linecap="round"/><path d="M18 34 Q24 30 30 34" fill="none" stroke="${dt}" stroke-width="3" stroke-linecap="round"/>`),trophy:oe(`<path d="M14 7 H34 V18 a10 10 0 0 1 -20 0 Z" fill="#ffd23f" stroke="${dt}" stroke-width="3.2"/><path d="M14 11 H7 a7 7 0 0 0 9 11 M34 11 H41 a7 7 0 0 1 -9 11" fill="none" stroke="${dt}" stroke-width="3"/><rect x="20" y="28" width="8" height="7" fill="#ffd23f" stroke="${dt}" stroke-width="3"/><rect x="13" y="35" width="22" height="7" rx="2" fill="#ff5fa2" stroke="${dt}" stroke-width="3"/>`),gate:oe(`<rect x="5" y="9" width="17" height="32" rx="3" fill="#3ddc97" stroke="${dt}" stroke-width="3"/><rect x="26" y="9" width="17" height="32" rx="3" fill="#ff4d6d" stroke="${dt}" stroke-width="3"/><path d="M10 25 h7 M13.5 21.5 v7 M31 25 h7" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`),wall:oe(`<g fill="#ff8fc0" stroke="${dt}" stroke-width="2.6"><rect x="5" y="8" width="18" height="10" rx="2"/><rect x="25" y="8" width="18" height="10" rx="2"/><rect x="5" y="20" width="10" height="10" rx="2"/><rect x="17" y="20" width="18" height="10" rx="2"/><rect x="37" y="20" width="6" height="10" rx="2"/><rect x="5" y="32" width="18" height="10" rx="2"/><rect x="25" y="32" width="18" height="10" rx="2"/></g><path d="M30 4 l-6 12 l8 -2 l-6 14" fill="none" stroke="#ffd23f" stroke-width="3.5" stroke-linejoin="round"/>`),ball:oe(`<circle cx="24" cy="24" r="18" fill="#fff" stroke="${dt}" stroke-width="3.2"/><path d="M24 6 Q12 24 24 42" fill="#2f8cff" stroke="${dt}" stroke-width="2.5"/><path d="M24 6 Q36 24 24 42" fill="#ff4b6e" stroke="${dt}" stroke-width="2.5"/>`),fever:oe(`<path d="M26 4 L10 27 H22 L18 44 L38 18 H26 Z" fill="#ffd23f" stroke="${dt}" stroke-width="3.2" stroke-linejoin="round"/>`),pads:oe(`<rect x="4" y="8" width="18" height="32" rx="3" fill="#2f8cff" stroke="${dt}" stroke-width="3"/><rect x="26" y="8" width="18" height="32" rx="3" fill="#ff8c42" stroke="${dt}" stroke-width="3"/><path d="M8 26 l5 -5 l5 5 M30 20 l5 5 l5 -5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),board:oe(`<rect x="5" y="20" width="38" height="9" rx="4.5" fill="#ff5fb0" stroke="${dt}" stroke-width="3"/><circle cx="12" cy="33" r="5" fill="#18f0ff" stroke="${dt}" stroke-width="3"/><circle cx="36" cy="33" r="5" fill="#18f0ff" stroke="${dt}" stroke-width="3"/>`),ramp:oe(`<path d="M4 40 L40 40 L40 18 Z" fill="#ff7ab8" stroke="${dt}" stroke-width="3.2" stroke-linejoin="round"/><path d="M14 16 Q24 2 38 8" fill="none" stroke="${dt}" stroke-width="3" stroke-dasharray="3 4" stroke-linecap="round"/>`),hammer:oe(`<rect x="8" y="8" width="26" height="14" rx="6" fill="#ff4b6e" stroke="${dt}" stroke-width="3.2"/><rect x="18" y="22" width="6" height="20" rx="2" fill="#fff" stroke="${dt}" stroke-width="3"/>`),gap:oe(`<rect x="4" y="10" width="14" height="32" rx="4" fill="#ff8fc7" stroke="${dt}" stroke-width="3"/><rect x="30" y="10" width="14" height="32" rx="4" fill="#8fd8ff" stroke="${dt}" stroke-width="3"/><path d="M21 26 h6 M19 26 l3 -3 M19 26 l3 3 M29 26 l-3 -3 M29 26 l-3 3" stroke="${dt}" stroke-width="2.5" stroke-linecap="round"/>`),mystery:oe(`<rect x="8" y="6" width="32" height="36" rx="6" fill="#b14dff" stroke="${dt}" stroke-width="3.2"/><path d="M18 18 a6 6 0 1 1 9 5 c-2 1 -3 2 -3 5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="34" r="2.6" fill="#fff"/>`),ad:oe(`<rect x="5" y="11" width="38" height="26" rx="6" fill="#fff" stroke="${dt}" stroke-width="3.2"/><path d="M20 18 L31 24 L20 30 Z" fill="#ff5fa2" stroke="${dt}" stroke-width="2.4" stroke-linejoin="round"/>`)};var Cn=null,Mi,_i,cr={};function ff(){if(Cn)return;let i=document.createElement("canvas");Cn=new $s({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Cn.setPixelRatio(1),Cn.outputColorSpace=Le,Mi=new Xs,Mi.add(new js("#ffffff","#c7b6ff",1.7));let t=new Qs("#ffffff",2);t.position.set(2,4,5),Mi.add(t),_i=new Ke(30,1,.1,50)}function cs(i,t=128){let e=`item:${i}:${t}`;if(cr[e])return cr[e];ff(),Cn.setSize(t,t,!1);let n=new pt(Ft[i],Yt("#ffffff",{vertexColors:!0,rim:.3})),s=Ft[i].boundingSphere||(Ft[i].computeBoundingSphere(),Ft[i].boundingSphere);n.position.copy(s.center).multiplyScalar(-1);let r=new ge;r.add(n),i==="coin"?r.rotation.y=.35:i==="pizza"?r.rotation.set(.9,.4,0):r.rotation.set(.25,-.5,0),Mi.add(r);let o=s.radius/Math.sin(Yr.degToRad(15))*.98;_i.position.set(0,0,o),_i.lookAt(0,0,0),Cn.setClearColor(0,0),Cn.render(Mi,_i);let a=Cn.domElement.toDataURL("image/png");return Mi.remove(r),cr[e]=a,a}function bi(i,t=192,e=55,n="body"){let s=`skin:${i.id}:${i.acc.join("+")}:${i.top}:${i.bottom}:${t}:${e}:${n}`;if(cr[s])return cr[s];ff(),Cn.setSize(t,t,!1);let r=new yi(i,{outline:!0,shadows:!1});r.setWeight(e,!0),r.setMode("idle"),r.time=4.5,r.update(1/60),Mi.add(r.root),n==="head"?(_i.position.set(.35,2.02,1.25),_i.lookAt(0,1.92,0)):(_i.position.set(.9,1.5,4.6),_i.lookAt(0,1.08,0)),Cn.setClearColor(0,0),Cn.render(Mi,_i);let o=Cn.domElement.toDataURL("image/png");return Mi.remove(r.root),r.dispose(),cr[s]=o,o}var ht=(i,t=document)=>t.querySelector(i),In=(i,t=document)=>Array.from(t.querySelectorAll(i)),Pn=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},gn=i=>(i=Math.round(i),i>=1e5?Math.round(i/1e3)+"K":i>=1e4?(i/1e3).toFixed(1).replace(".0","")+"K":String(i)),pf=i=>new Promise(t=>setTimeout(t,i)),mf='<svg viewBox="0 0 48 48" class="ico"><circle cx="15" cy="17" r="10" fill="#ffd23f" stroke="#2a1740" stroke-width="3.5"/><circle cx="15" cy="17" r="3.5" fill="#2a1740"/><path d="M22 22 L41 41 M33 33 L38 28 M37 37 L41 33" stroke="#2a1740" stroke-width="7" stroke-linecap="round"/><path d="M22 22 L41 41 M33 33 L38 28 M37 37 L41 33" stroke="#ffd23f" stroke-width="3.5" stroke-linecap="round"/></svg>',gf=2*60*60*1e3,Da=class{constructor(){this.root=ht("#ui"),this.modals=[],this.floatPool=[],this.last={},this.dailyShownFor=""}attach(t){this.game=t,this.device=ne.deviceType,document.body.classList.add("dev-"+this.device),this.coinImg=cs("coin",96),this.foodImg={burger:cs("burger",128),broccoli:cs("broccoli",128),coin:this.coinImg,donut:cs("donut",128)},this.chestImg={},this.chestOpenImg={};for(let n of["wood","silver","gold","key"])dh(n,!1),dh(n,!0),this.chestImg[n]=cs("chest_"+n,160),this.chestOpenImg[n]=cs("chest_"+n+"_open",160);this.buildHud(),this.buildHome(),this.floats=ht("#floats");for(let n=0;n<28;n++){let s=Pn('<div class="float"></div>');this.floats.appendChild(s),this.floatPool.push(s)}this.floatIdx=0,this.ensureMissions(),this.keyA="A",this.keyD="D";try{navigator.keyboard&&navigator.keyboard.getLayoutMap&&navigator.keyboard.getLayoutMap().then(n=>{this.keyA=(n.get("KeyA")||"a").toUpperCase(),this.keyD=(n.get("KeyD")||"d").toUpperCase(),this.spec&&this.game.state==="home"&&this.renderHome()}).catch(()=>{})}catch{}let e=ft.data.settings;X.setPrefs(e.music,e.sfx,e.vibration)}buildHud(){let t=Pn(`
      <div id="hud" class="hidden">
        <button class="btn-icon pause-btn" data-act="pause" aria-label="Pause">${ae.pause}</button>
        <div class="prog-wrap">
          <div class="lvl-pill"><span>LV</span><b id="hud-lvl">1</b></div>
          <div class="prog"><div class="prog-fill" id="hud-fill"></div><div class="prog-runner" id="hud-runner"></div></div>
          <div class="flag-pill"><svg viewBox="0 0 24 24" class="ico"><rect x="4" y="3" width="3" height="19" fill="#2a1740"/><path d="M7 4h13l-3 4 3 4H7z" fill="#ff5fa2" stroke="#2a1740" stroke-width="1.6"/></svg></div>
        </div>
        <div class="goal-chip" id="hud-goal"></div>
        <div class="coin-pill hud-coins"><img src="${this.coinImg}" alt=""><b id="hud-coins">0</b></div>
        <div class="key-pill hud-keys" id="hud-keys"></div>
        <div class="combo" id="hud-combo"><b>x0</b><span>COMBO</span><i><em></em></i></div>
        <div class="wbadge" id="wbadge"><b>50</b><span>SNACKY</span></div>
        <div class="fever-frame" id="fever"></div>
        <div class="boss-ui hidden" id="boss-ui">
          <div class="boss-bar"><div class="boss-you">YOU</div><div class="boss-track"><div class="boss-knob" id="boss-knob"></div></div><div class="boss-them">BOSS</div></div>
          <button class="tap-btn" id="tap-btn">TAP! TAP! TAP!</button>
        </div>
        <div class="scale-read hidden" id="scale-read">0</div>
      </div>`);this.root.appendChild(t),this.hudEl=t,ht("[data-act=pause]",t).addEventListener("click",()=>{X.play("click"),this.openPause()}),ht("#tap-btn",t).addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),this.game.bossTap()}),this.bannerEl=Pn('<div id="banner"></div>'),this.root.appendChild(this.bannerEl),this.stamp=Pn('<div id="stamp"></div>'),this.root.appendChild(this.stamp)}hud(t){let e=this.last,n=ht("#wbadge"),s=Math.round(t.w);if(e.w!==s){let a=e.w!=null&&s>e.w,l=e.w!=null&&s<e.w;n.firstElementChild.textContent=s,n.lastElementChild.textContent=Lh(s),(a||l)&&(n.classList.remove("pulse-up","pulse-down"),n.offsetWidth,n.classList.add(a?"pulse-up":"pulse-down")),e.w=s}e.helps!==t.helps&&(n.dataset.h=t.helps,e.helps=t.helps);let r=t.visible&&(t.state==="run"||t.state==="finish"||t.state==="home");n.style.transform=`translate(${t.sx.toFixed(1)}px, ${t.sy.toFixed(1)}px) translate(-50%, -100%)`,n.style.opacity=r?1:0;let o=Math.round(t.progress*1e3)/10;if(e.p!==o&&(ht("#hud-fill").style.width=o+"%",ht("#hud-runner").style.left=o+"%",e.p=o),e.coins!==t.coins){ht("#hud-coins").textContent=gn(t.coins);let a=ht(".hud-coins");a.classList.remove("bump"),a.offsetWidth,a.classList.add("bump"),e.coins=t.coins}if(e.combo!==t.combo){let a=ht("#hud-combo");a.classList.toggle("on",t.combo>=3),a.firstElementChild.textContent="x"+t.combo,ht("em",a).style.width=Math.min(100,t.combo/20*100)+"%",a.classList.remove("bump"),a.offsetWidth,a.classList.add("bump"),e.combo=t.combo}if(this.game.spec&&this.game.spec.goal.type==="scale"&&t.state==="run"){let a=s-this.game.spec.goal.target,l=a===0?"ON TARGET!":a>0?`${a} OVER`:`${-a} UNDER`;e.scaleT!==l&&(ht("#hud-goal .goal-sub").textContent=l,e.scaleT=l)}if(this.game.spec&&this.game.spec.goal.type==="boss"&&t.state==="run"){let a=s>=this.game.spec.goal.target;e.bossOk!==a&&(ht("#hud-goal .goal-sub").textContent=a?"HEAVY ENOUGH!":"KEEP EATING!",ht("#hud-goal").classList.toggle("ok",a),e.bossOk=a)}}hudCoins(){}float(t,e,n="neutral",s=!1){let r=this.game.project(e);if(!r.ok)return;let o=this.floatPool[this.floatIdx++%this.floatPool.length];o.textContent=t,o.className="float",o.style.left=r.x+(Math.random()-.5)*30+"px",o.style.top=r.y+"px",o.offsetWidth,o.className=`float show ${n}${s?" big":""}`}banner(t,e=""){this.showBanner(t,e)}showBanner(t,e=""){let n=this.bannerEl;n.textContent=t,n.className="",n.offsetWidth,n.className="show "+e}multStamp(t){let e=this.stamp;e.textContent=t,e.className="",e.offsetWidth,e.className="show"}setFever(t){ht("#fever").classList.toggle("on",t),document.body.classList.toggle("fever",t)}enterFinish(t){ht(".prog-wrap").classList.add("done"),ht("#hud-goal").classList.add("done"),t==="smash"?this.showBanner("SMASH TIME!","smash"):t==="squeeze"?this.showBanner("SQUEEZE!","squeeze"):t==="scale"?this.showBanner("WEIGH-IN!","power"):this.showBanner("SUMO SHOWDOWN!","boss")}scaleReadout(t){let e=ht("#scale-read");e.classList.remove("hidden"),e.textContent=t}bossStart(t,e){ht("#boss-ui").classList.remove("hidden"),this.bossMeter(0);let n=t/e;this.showBanner(n>=1?"YOU OUTWEIGH HIM!":n>.75?"CLOSE MATCH - MASH!":"TOO LIGHT - MASH HARD!",n>=1?"combo":"boss"),setTimeout(()=>{this.game.fin&&this.game.fin.phase!=="win"&&this.game.fin.phase!=="lose"&&this.showBanner("MASH!","boss")},1500)}bossMeter(t){ht("#boss-knob").style.left=(t+1)/2*100+"%"}bossTapFx(){let t=ht("#tap-btn");t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit")}bossEnd(t){ht("#boss-ui").classList.add("hidden"),this.showBanner(t?"SPLASH! YOU WIN!":"WIPEOUT!",t?"combo":"boss")}buildHome(){let t=Pn(`
      <div id="home" class="hidden">
        <div class="home-top">
          <button class="btn-icon" data-act="settings" aria-label="Settings">${ae.gear}</button>
          <div class="top-right">
            <div class="key-pill" id="home-keys"></div>
            <div class="coin-pill big" id="home-coins"><img src="${this.coinImg}" alt=""><b>0</b></div>
          </div>
        </div>
        <div class="logo" aria-label="Belly Blitz"><span class="l1">BELLY</span><span class="l2">BLITZ</span></div>
        <div class="level-card" id="level-card"></div>
        <div class="side side-left" id="side-left"></div>
        <div class="side side-right" id="side-right"></div>
        <div class="play-zone">
          <button class="btn btn-play" id="play-btn"><span>PLAY</span></button>
          <button class="nonstop" id="nonstop-btn"><i></i><span>NONSTOP</span></button>
        </div>
        <div class="start-hint" id="start-hint"><span class="hint-text"></span></div>
        <div class="upgrades" id="upgrades"></div>
        <div class="countdown hidden" id="countdown"><div class="cd-card"><small id="cd-title"></small><b id="cd-num">3</b><button class="btn btn-ghost small" id="cd-stop">STAY IN MENU</button></div></div>
      </div>`);this.root.appendChild(t),this.homeEl=t,ht("[data-act=settings]",t).addEventListener("click",()=>{X.play("click"),this.cancelCountdown(),this.autoNext=!1,this.openSettings()}),ht("#play-btn",t).addEventListener("click",()=>{X.play("click"),this.cancelCountdown(),this.requestStart()}),ht("#nonstop-btn",t).addEventListener("click",()=>{ft.data.nonstop=!ft.data.nonstop,ft.save(),X.play("click"),this.renderNonstop(),this.toast(ft.data.nonstop?"NONSTOP ON: levels chain automatically":"NONSTOP OFF",!1)}),ht("#cd-stop",t).addEventListener("click",()=>{X.play("back"),this.autoNext=!1,this.cancelCountdown()})}renderNonstop(){ht("#nonstop-btn").classList.toggle("on",!!ft.data.nonstop)}keysHtml(t){return[0,1,2].map(e=>`<i class="${e<t?"on":""}">${mf}</i>`).join("")}keyPickup(t){let e=ht("#hud-keys");e.innerHTML=this.keysHtml(t),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),this.showBanner(t>=3?"KEY ROOM UNLOCKED!":"KEY!","power")}roadHtml(t){let e=ft.data,n="",s=Math.max(1,Math.ceil((100-e.gift)/34));for(let r=0;r<6;r++){let o=t+r,a="",l="";o%5===0?(a=ae.boss,l="boss"):us(o)>us(o-1)?(a=ae.star,l="world"):r+1===s&&(a=`<img src="${this.chestImg.gold}" alt="">`,l="chest"),n+=`<div class="rd ${r===0?"now":""} ${l}"><b>${o}</b>${a?`<span>${a}</span>`:""}</div>`,r<5&&(n+='<i class="rd-line"></i>')}return`<div class="road">${n}</div>`}bestBuy(){let t=ft.data,e=[];fs.forEach(s=>s.id!=="none"&&!t.hats.includes(s.id)&&e.push({kind:"hat",id:s.id,name:s.name,price:s.price})),Vi.forEach(s=>s.id!=="none"&&!t.dyes.includes(s.id)&&e.push({kind:"dye",id:s.id,name:s.name+" outfit",price:s.price})),en.forEach(s=>s.unlock==="coins"&&!t.owned.includes(s.id)&&e.push({kind:"skin",name:s.name,price:s.price,skin:s})),e.sort((s,r)=>s.price-r.price);let n=e.filter(s=>s.price<=t.coins);return{can:n.length,cheapest:e.find(s=>s.price>t.coins)||null,top:n[n.length-1]||null}}onLevelLoaded(t){this.spec=t,this.last={},ht("#hud-lvl").textContent=t.level,ht(".prog-wrap").classList.remove("done"),ht("#hud-goal").classList.remove("done"),ht("#scale-read").classList.add("hidden"),ht("#boss-ui").classList.add("hidden");let e=ds[t.goal.type],n=e.title.replace("{t}",t.goal.target),s=e.icon==="burger"||e.icon==="broccoli"?`<img src="${this.foodImg[e.icon]}" alt="">`:ae[e.icon],r=t.goal.type==="smash"?"EAT JUNK FOOD":t.goal.type==="squeeze"?"EAT VEGGIES":t.goal.type==="scale"?"":"KEEP EATING!",o=ht("#hud-goal");o.className="goal-chip g-"+t.goal.type,o.innerHTML=`<span class="goal-ic">${s}</span><span class="goal-t">${n}</span><span class="goal-sub">${r}</span>`,o.style.setProperty("--gc",e.color),this.renderHome()}renderHome(){let t=ft.data,e=this.spec;this.hudEl.classList.add("hidden"),this.homeEl.classList.remove("hidden"),ht("#home-coins b").textContent=gn(t.coins),ht("#home-keys").innerHTML=this.keysHtml(t.keys);let n=ds[e.goal.type],s=t.level===1&&t.stats.levels===0,r=e.theme,o=n.icon==="burger"||n.icon==="broccoli"?`<img src="${this.foodImg[n.icon]}" alt="">`:ae[n.icon];ht("#level-card").innerHTML=`
      <div class="lc-top"><span class="lc-lvl">LEVEL ${e.level}</span><span class="lc-world">${r.name}</span></div>
      <div class="lc-goal" style="--gc:${n.color}"><span class="goal-ic">${o}</span><div><b>${n.title.replace("{t}",e.goal.target)}</b><small>${n.sub.replace("{t}",e.goal.target)}</small></div></div>
      ${s?"":this.roadHtml(e.level)}`;let a=this.device==="desktop";ht("#start-hint .hint-text").innerHTML=a?`or drag / use the arrow keys / ${this.keyA} ${this.keyD}`:"or hold &amp; drag to run",this.homeEl.classList.toggle("first",s),this.renderNonstop();let l=t.level>=2||t.stats.levels>0,c=t.level>=3,h=ht("#side-left"),d=ht("#side-right");if(h.innerHTML="",d.innerHTML="",l){let f=this.bestBuy(),u=this.sideBtn("shop",ae.shirt,"Shop",f.can>0);f.can>0&&u.appendChild(Pn(`<span class="can-buy">${f.can} TO BUY!</span>`)),h.appendChild(u);let p=f.cheapest;if(p){let _=Math.min(100,t.coins/p.price*100),g=p.skin?bi(Un(p.skin.id),96):p.kind==="hat"?bi(Un(t.skin,p.id,t.dye),96,55,"head"):bi(Un(t.skin,t.hat,p.id),96);h.appendChild(Pn(`<div class="next-unlock"><img src="${g}" alt=""><div><small>NEXT: ${p.name}</small><i><em style="width:${_}%"></em></i><b>${gn(t.coins)}/${gn(p.price)}</b></div></div>`))}h.appendChild(this.sideBtn("chests",`<img src="${this.chestImg.wood}" alt="">`,this.freeChestReady()?"Free Chest":"Chests",this.freeChestReady())),d.appendChild(this.giftWidget())}c&&(h.appendChild(this.sideBtn("missions",ae.target,"Missions",this.missionBadge())),d.prepend(this.sideBtn("wheel",ae.wheel,this.wheelReady()?"Free Spin":this.wheelTimer(),this.wheelReady())),d.prepend(this.sideBtn("daily",ae.calendar,"Daily",this.dailyReady()))),In("[data-open]",this.homeEl).forEach(f=>f.addEventListener("click",()=>{X.play("click"),this.cancelCountdown(),this.autoNext=!1;let u=f.dataset.open;u==="shop"&&this.openShop("runners"),u==="chests"&&this.openShop("chests"),u==="missions"&&this.openMissions(),u==="wheel"&&this.openWheel(),u==="daily"&&this.openDaily()})),this.renderUpgrades(l),this.homePopups().then(()=>this.maybeAutoStart()),clearInterval(this.homeTimer),this.homeTimer=setInterval(()=>{let f=ht("[data-open=wheel] .sb-label",this.homeEl);f&&(f.textContent=this.wheelReady()?"Free Spin":this.wheelTimer())},1e3)}maybeAutoStart(){if(!this.autoNext||!ft.data.nonstop||this.game.state!=="home"||this.modalOpen())return;this.autoNext=!1,ht("#countdown").classList.remove("hidden");let e=ds[this.spec.goal.type];ht("#cd-title").textContent=`LEVEL ${this.spec.level} \xB7 ${e.title.replace("{t}",this.spec.goal.target)}`;let n=5,s=n;ht("#cd-num").textContent=s,X.play("tick",4),clearInterval(this.cdTimer),this.cdTimer=setInterval(()=>{if(this.modalOpen()||this.game.state!=="home")return this.cancelCountdown();if(s--,s<=0){this.cancelCountdown(),this.requestStart();return}ht("#cd-num").textContent=s;let r=ht("#cd-num");r.classList.remove("pop"),r.offsetWidth,r.classList.add("pop"),X.play("tick",4+(n-s)*2)},1e3)}cancelCountdown(){clearInterval(this.cdTimer);let t=ht("#countdown");t&&t.classList.add("hidden")}async homePopups(){let t=ft.data,e=this.spec.level,n=us(e);n>t.worldsSeen&&(t.worldsSeen=n,ft.save(),await this.showWorld(fr(e),n));let s=Ba.find(r=>r.level===e&&!t.featuresSeen.includes(r.id));s&&(t.featuresSeen.push(s.id),ft.save(),await this.showFeature(s)),e>=3&&this.dailyReady()&&this.dailyShownFor!==ms()&&this.game.state==="home"&&(this.dailyShownFor=ms(),this.openDaily())}sideBtn(t,e,n,s){return Pn(`<button class="side-btn" data-open="${t}"><span class="sb-ic">${e}</span><span class="sb-label">${n}</span>${s?'<i class="dot"></i>':""}</button>`)}giftWidget(){let t=ft.data,e=Math.min(3,Math.round(t.gift/34));return Pn(`<div class="gift-w"><span class="sb-ic"><img src="${this.chestImg.silver}" alt=""></span><div class="gift-bar"><em style="width:${t.gift}%"></em></div><small>LEVEL CHEST ${e}/3</small></div>`)}renderUpgrades(t){let e=ht("#upgrades");if(e.innerHTML="",!t)return;let n=ft.data;Dh.forEach(s=>{let r=n.upgrades[s.id],o=r>=s.max,a=Uh(s,r),l=!o&&n.coins>=a,c=s.icon==="coin"?this.coinImg:this.foodImg[s.icon],h=Pn(`
        <button class="up-card ${l?"can":""} ${o?"max":""}" data-up="${s.id}">
          <span class="up-lvl">LV ${r+1}</span>
          <img src="${c}" alt="">
          <b>${s.name}</b>
          <span class="up-cost">${o?"MAX":`<img src="${this.coinImg}" alt="">${gn(a)}`}</span>
        </button>`);h.addEventListener("click",d=>{if(d.stopPropagation(),o)return;if(n.coins<a){X.play("back"),h.classList.remove("nope"),h.offsetWidth,h.classList.add("nope");return}n.coins-=a,n.upgrades[s.id]++,ft.save(),X.play("buy"),this.renderHome();let f=ht(`[data-up=${s.id}]`);f&&f.classList.add("bought")}),e.appendChild(h)})}nextSkinGoal(){let t=ft.data;return en.filter(e=>e.unlock==="coins"&&!t.owned.includes(e.id)).sort((e,n)=>e.price-n.price)[0]}skinBadge(){let t=ft.data;return en.some(e=>e.unlock==="coins"&&!t.owned.includes(e.id)&&t.coins>=e.price)}requestStart(){if(this.game.state!=="home"||this.modalOpen())return;this.autoNext=!1,this.cancelCountdown(),ht("#hud-keys").innerHTML=this.keysHtml(ft.data.keys),X.unlock(),X.startPending(),this.homeEl.classList.add("hidden"),this.hudEl.classList.remove("hidden"),clearInterval(this.homeTimer);let t=ds[this.spec.goal.type];this.showBanner(t.title.replace("{t}",this.spec.goal.target),"goal"),this.game.startRun()}modalOpen(){return this.modals.length>0}openModal(t,{cls:e="",onClose:n=null,dismiss:s=!0}={}){let r=Pn(`<div class="modal ${e}"><div class="modal-card">${t}</div></div>`);ht("#modals").appendChild(r);let o={m:r,onClose:n};this.modals.push(o),requestAnimationFrame(()=>r.classList.add("open"));let a=()=>this.closeModal(o);return In("[data-close]",r).forEach(l=>l.addEventListener("click",()=>{X.play("back"),a()})),s&&r.addEventListener("pointerdown",l=>{l.target===r&&(X.play("back"),a())}),{m:r,close:a}}closeModal(t){let e=this.modals.indexOf(t);e<0||(this.modals.splice(e,1),t.m.classList.remove("open"),t.m.classList.add("closing"),setTimeout(()=>t.m.remove(),220),t.onClose&&t.onClose(),this.autoNext&&!this.modals.length&&setTimeout(()=>this.maybeAutoStart(),250))}closeAll(){[...this.modals].forEach(t=>this.closeModal(t))}header(t,e="#ff5fa2"){return`<div class="ribbon" style="--rc:${e}"><span>${t}</span></div><button class="btn-icon close-x" data-close aria-label="Close">${ae.close}</button>`}openPause(t=!1){if(this.game.state!=="run"&&this.game.state!=="finish"||this.modals.some(o=>o.pause))return;this.game.pause(t);let e=ft.data.settings,{m:n,close:s}=this.openModal(`${this.header("PAUSED","#b69cff")}
      <div class="pause-body">
        <div class="toggles">${this.toggleHtml("music",ae.music,"Music",e.music)}${this.toggleHtml("sfx",ae.sound,"Sounds",e.sfx)}</div>
        <button class="btn btn-green btn-xl" data-act="resume">${ae.play}<span>RESUME</span></button>
        <div class="row2">
          <button class="btn btn-yellow" data-act="restart">${ae.retry}<span>RESTART</span></button>
          <button class="btn btn-pink" data-act="home">${ae.home}<span>HOME</span></button>
        </div>
      </div>`,{cls:"pause",dismiss:!1,onClose:()=>this.game.resume()});this.modals[this.modals.length-1].pause=!0,this.bindToggles(n),ht("[data-act=resume]",n).addEventListener("click",()=>{X.play("click"),s()});let r=()=>{X.play("click"),this.modals=this.modals.filter(o=>o.m!==n),n.remove(),this.game.paused=!1,this.game.state="home",ne.gameplayStop(),this.game.ui.setFever(!1),this.game.loadLevel(ft.data.level)};ht("[data-act=restart]",n).addEventListener("click",r),ht("[data-act=home]",n).addEventListener("click",r)}togglePause(){let t=this.modals.find(e=>e.pause);t?this.closeModal(t):this.openPause()}toggleHtml(t,e,n,s){return`<button class="toggle ${s?"on":""}" data-toggle="${t}"><span class="t-ic">${e}</span><span>${n}</span><i></i></button>`}bindToggles(t){In("[data-toggle]",t).forEach(e=>e.addEventListener("click",()=>{let n=e.dataset.toggle,s=ft.data.settings;s[n]=!s[n],e.classList.toggle("on",s[n]),ft.save(),X.setPrefs(s.music,s.sfx,s.vibration),X.play("click"),n==="vibration"&&s[n]&&X.vibrate(40)}))}openSettings(){let t=ft.data.settings,e=t.quality,n=this.device!=="desktop",{m:s}=this.openModal(`${this.header("SETTINGS","#5ac8fa")}
      <div class="settings-body">
        <div class="toggles">${this.toggleHtml("music",ae.music,"Music",t.music)}${this.toggleHtml("sfx",ae.sound,"Sounds",t.sfx)}${n?this.toggleHtml("vibration",ae.vibe,"Vibration",t.vibration):""}</div>
        <div class="seg-label">GRAPHICS</div>
        <div class="seg">${["auto","high","low"].map(o=>`<button data-q="${o}" class="${e===o?"on":""}">${o.toUpperCase()}</button>`).join("")}</div>
        <div class="controls-help">
          <b>HOW TO PLAY</b>
          <p>${this.device==="desktop"?`Click &amp; drag, or use the <kbd>Left</kbd><kbd>Right</kbd> arrow keys / <kbd>${this.keyA}</kbd><kbd>${this.keyD}</kbd> to steer. <kbd>Space</kbd> starts a run and mashes in boss fights. <kbd>P</kbd> pauses.`:"Hold &amp; drag to steer. Tap fast to win boss fights."}</p>
          <p>Junk food makes you bigger, veggies make you slimmer. Match the goal of each level!</p>
        </div>
        <button class="btn btn-ghost small" data-act="reset">Reset progress</button>
        <p class="credits">Belly Blitz v1.0 \xB7 Fonts: Lilita One &amp; Fredoka (OFL) \xB7 All sound synthesized in-game</p>
      </div>`,{cls:"settings"});this.bindToggles(s),In("[data-q]",s).forEach(o=>o.addEventListener("click",()=>{X.play("click"),In("[data-q]",s).forEach(a=>a.classList.toggle("on",a===o)),this.game.setQuality(o.dataset.q)}));let r=ht("[data-act=reset]",s);r.addEventListener("click",()=>{if(!r.classList.contains("confirm")){r.classList.add("confirm"),r.textContent="Tap again to erase everything",X.play("back");return}ft.reset(),this.closeAll(),this.game.setSkin(ft.data.skin),this.game.loadLevel(1)})}freeChestReady(){return Date.now()-(ft.data.freeChest||0)>=gf}openWardrobe(){this.openShop("runners")}openShop(t="runners"){let e=ft.data,{m:n,close:s}=this.openModal(`${this.header("SHOP","#ff5fa2")}
       <div class="wardrobe-coins coin-pill"><img src="${this.coinImg}" alt=""><b id="shop-coins">${gn(e.coins)}</b></div>
       <div class="tabs">${[["runners","Runners"],["hats","Hats"],["colors","Colors"],["chests","Chests"]].map(([r,o])=>`<button data-tab="${r}" class="${r===t?"on":""}">${o}${r==="chests"&&this.freeChestReady()?'<i class="dot"></i>':""}</button>`).join("")}</div>
       <div class="skin-grid" id="shop-grid"></div>`,{cls:"drawer wardrobe",onClose:()=>this.game.setSkin(ft.data.skin)});this.shopModal={m:n,close:s},In("[data-tab]",n).forEach(r=>r.addEventListener("click",()=>{X.play("click"),In("[data-tab]",n).forEach(o=>o.classList.toggle("on",o===r)),this.renderShopTab(r.dataset.tab)})),this.renderShopTab(t)}renderShopTab(t){let e=ft.data;if(!this.shopModal)return;let n=ht("#shop-grid",this.shopModal.m);if(!n)return;ht("#shop-coins",this.shopModal.m).textContent=gn(e.coins),n.className="skin-grid tab-"+t;let s=(o,a)=>`<span class="tag price ${a?"can":""}"><img src="${this.coinImg}" alt="">${gn(o)}</span>`,r="";if(t==="runners")r=en.map(o=>{let a=e.owned.includes(o.id),l=e.skin===o.id,c;return l?c='<span class="tag eq">EQUIPPED</span>':a?c='<span class="tag own">OWNED</span>':o.unlock==="coins"?c=s(o.price,e.coins>=o.price):o.unlock==="boss"?c=`<span class="tag lock">${ae.lock}LV ${o.bossLevel} BOSS</span>`:o.unlock==="daily"?c=`<span class="tag lock">${ae.lock}DAY 7</span>`:c=`<span class="tag lock">${ae.lock}CHESTS</span>`,`<button class="skin-card ${l?"eq":""} ${a?"owned":"locked"}" data-id="${o.id}"><img src="${bi(Un(o.id),192)}" alt=""><b>${o.name}</b>${c}</button>`}).join("");else if(t==="hats")r=fs.map(o=>{let a=e.hats.includes(o.id),l=e.hat===o.id,c=l?'<span class="tag eq">ON</span>':a?'<span class="tag own">OWNED</span>':s(o.price,e.coins>=o.price);return`<button class="skin-card ${l?"eq":""} ${a?"owned":"locked"}" data-id="${o.id}"><img src="${bi(Un(e.skin,o.id,e.dye),160,55,"head")}" alt=""><b>${o.name}</b>${c}</button>`}).join("");else if(t==="colors"){let o=en.find(a=>a.id===e.skin)||en[0];r=Vi.map(a=>{let l=e.dyes.includes(a.id),c=e.dye===a.id,h=c?'<span class="tag eq">ON</span>':l?'<span class="tag own">OWNED</span>':s(a.price,e.coins>=a.price),d=a.top||o.top,f=a.bottom||o.bottom;return`<button class="skin-card dye ${c?"eq":""} ${l?"owned":"locked"}" data-id="${a.id}"><span class="swatch" style="--a:${d};--b:${f}"><i></i></span><b>${a.name}</b>${h}</button>`}).join("")}else if(t==="chests"){let o=this.freeChestReady(),a=Math.max(0,gf-(Date.now()-(e.freeChest||0)));r=`<button class="chest-card free ${o?"ready":""}" data-chest="wood" data-free="1"><img src="${this.chestImg.wood}" alt=""><b>FREE CHEST</b><span class="tag ${o?"eq":"lock"}">${o?"OPEN NOW!":"in "+Math.ceil(a/6e4)+" min"}</span></button>`+["wood","silver","gold"].map(l=>{let c=ps[l],h=e.coins>=c.price;return`<button class="chest-card" data-chest="${l}"><img src="${this.chestImg[l]}" alt=""><b>${c.name}</b><small>${c.coins[0]}-${c.coins[1]} coins${c.itemChance>=1?" + 2 items":c.items>1?" + items":" + maybe an item"}${c.skinChance?" \xB7 runner chance!":""}</small>${s(c.price,h)}</button>`}).join("")}n.innerHTML=r,In("[data-id]",n).forEach(o=>o.addEventListener("click",()=>this.shopTap(t,o.dataset.id,o))),In("[data-chest]",n).forEach(o=>o.addEventListener("click",async()=>{let a=o.dataset.chest;if(o.dataset.free){if(!this.freeChestReady())return this.nope(o);e.freeChest=Date.now()}else{if(e.coins<ps[a].price)return this.nope(o);e.coins-=ps[a].price}ft.save(!0),X.play("buy"),await this.openChest(a),this.renderShopTab("chests"),this.renderHome()}))}nope(t){X.play("back"),t.classList.remove("nope"),t.offsetWidth,t.classList.add("nope")}shopTap(t,e,n){let s=ft.data;if(t==="runners"){let r=en.find(o=>o.id===e);if(s.owned.includes(e))s.skin=e,X.play("pop");else if(r.unlock==="coins"&&s.coins>=r.price)s.coins-=r.price,s.owned.push(e),s.skin=e,X.play("buy"),ne.happytime();else{this.nope(n),this.game.setSkin(e);return}this.game.setSkin(s.skin)}else if(t==="hats"){let r=fs.find(o=>o.id===e);if(s.hats.includes(e))s.hat=e,X.play("pop");else if(s.coins>=r.price)s.coins-=r.price,s.hats.push(e),s.hat=e,X.play("buy");else{this.nope(n),this.game.setSkin(s.skin,e,s.dye);return}this.game.setSkin(s.skin)}else if(t==="colors"){let r=Vi.find(o=>o.id===e);if(s.dyes.includes(e))s.dye=e,X.play("pop");else if(s.coins>=r.price)s.coins-=r.price,s.dyes.push(e),s.dye=e,X.play("buy");else{this.nope(n),this.game.setSkin(s.skin,s.hat,e);return}this.game.setSkin(s.skin)}ft.save(!0),this.renderShopTab(t),ht("#home-coins b").textContent=gn(s.coins)}rollChest(t){let e=ft.data,n=ps[t],s=Math.random,r=[],o=Math.round((n.coins[0]+s()*(n.coins[1]-n.coins[0]))*(1+Math.min(1.5,e.level*.02))/5)*5;r.push({kind:"coins",amount:o});for(let a=0;a<n.items;a++){if(s()>n.itemChance)continue;let l=en.filter(f=>f.unlock==="chest"&&!e.owned.includes(f.id)&&!r.some(u=>u.id===f.id));if(l.length&&s()<n.skinChance){r.push({kind:"skin",id:l[0].id,name:l[0].name});continue}let c=[];if(fs.forEach(f=>f.id!=="none"&&!e.hats.includes(f.id)&&!r.some(u=>u.id===f.id)&&c.push({kind:"hat",id:f.id,name:f.name,w:3e3/f.price})),Vi.forEach(f=>f.id!=="none"&&!e.dyes.includes(f.id)&&!r.some(u=>u.id===f.id)&&c.push({kind:"dye",id:f.id,name:f.name+" outfit",w:2e3/f.price})),!c.length){r.push({kind:"coins",amount:Math.round(o*.6)});continue}let h=s()*c.reduce((f,u)=>f+u.w,0),d=c[0];for(let f of c)if(h-=f.w,h<=0){d=f;break}r.push(d)}return r}grant(t){let e=ft.data;for(let n of t)n.kind==="coins"&&(e.coins+=n.amount),n.kind==="hat"&&!e.hats.includes(n.id)&&e.hats.push(n.id),n.kind==="dye"&&!e.dyes.includes(n.id)&&e.dyes.push(n.id),n.kind==="skin"&&!e.owned.includes(n.id)&&e.owned.push(n.id);e.chestsOpened=(e.chestsOpened||0)+1,ft.save(!0)}rewardCard(t){let e=ft.data;if(t.kind==="coins")return`<div class="rw coins"><img src="${this.coinImg}" alt=""><b>+${gn(t.amount)}</b><small>COINS</small></div>`;if(t.kind==="hat")return`<div class="rw item"><img src="${bi(Un(e.skin,t.id,e.dye),128,55,"head")}" alt=""><b>${t.name}</b><small>NEW HAT</small></div>`;if(t.kind==="dye"){let n=Vi.find(s=>s.id===t.id);return`<div class="rw item"><span class="swatch" style="--a:${n.top};--b:${n.bottom}"><i></i></span><b>${t.name}</b><small>NEW COLOR</small></div>`}return`<div class="rw item skin"><img src="${bi(Un(t.id),128)}" alt=""><b>${t.name}</b><small>NEW RUNNER!</small></div>`}openChest(t,e=null){return new Promise(n=>{let s=this.rollChest(t),r=ps[t],{m:o,close:a}=this.openModal(`<div class="new-tag">${e||r.name.toUpperCase()}</div>
         <div class="chest-stage"><div class="rays"></div><img class="chest-img" src="${this.chestImg[t]}" alt=""></div>
         <div class="rewards"></div>
         <p class="gift-p">Tap to open!</p>
         <button class="btn btn-pink btn-xl" data-act="open">OPEN</button>`,{cls:"gift chest-modal",dismiss:!1,onClose:n}),l=ht("[data-act=open]",o),c=ht(".chest-img",o),h=!1,d=async()=>{if(h){a();return}h=!0,l.disabled=!0,c.classList.add("shake"),X.play("whoosh"),await pf(850),c.classList.remove("shake"),c.src=this.chestOpenImg[t],c.classList.add("burst"),ht(".rays",o).classList.add("on"),X.play("gift"),X.vibrate(60),this.grant(s);let f=ht(".rewards",o);s.forEach((u,p)=>{setTimeout(()=>{f.insertAdjacentHTML("beforeend",this.rewardCard(u)),X.play(u.kind==="coins"?"buy":"star",p),u.kind==="skin"&&ne.happytime()},250+p*320)}),ht(".gift-p",o).textContent=s.some(u=>u.kind!=="coins")?"New stuff! Equip it in the Shop.":"Coins added!",setTimeout(()=>{l.disabled=!1,l.textContent="COLLECT"},300+s.length*320)};l.addEventListener("click",d),c.addEventListener("click",()=>!h&&d())})}openKeyRoom(){return new Promise(t=>{let e=ft.data,n=[];for(let h=0;h<9;h++)n.push(this.rollChest("key").slice(0,2));let s=this.rollChest("gold").find(h=>h.kind!=="coins")||{kind:"coins",amount:600+e.level*10},r=Math.floor(Math.random()*9);n[r]=[s];let o=3,{m:a,close:l}=this.openModal(`${this.header("KEY ROOM","#9b5cff")}
         <p class="sub">Use your 3 keys to open 3 chests. One hides the BEST PRIZE!</p>
         <div class="best"><small>BEST PRIZE</small>${this.rewardCard(s)}</div>
         <div class="key-left" id="kr-keys">${this.keysHtml(3)}</div>
         <div class="kr-grid">${n.map((h,d)=>`<button class="kr-chest" data-i="${d}"><img src="${this.chestImg.key}" alt=""></button>`).join("")}</div>
         <button class="btn btn-green btn-xl hidden" data-act="done">COLLECT ALL</button>`,{cls:"keyroom",dismiss:!1,onClose:t});e.keys=0,ft.save(!0);let c=[];In(".kr-chest",a).forEach(h=>h.addEventListener("click",()=>{if(o<=0||h.classList.contains("open"))return;o--;let d=n[+h.dataset.i];c.push(...d),h.classList.add("open"),h.innerHTML=`<img src="${this.chestOpenImg.key}" alt="">${d.map(f=>this.rewardCard(f)).join("")}`,+h.dataset.i===r?(h.classList.add("jackpot"),X.play("win"),ne.happytime()):X.play("gift"),ht("#kr-keys",a).innerHTML=this.keysHtml(o),o===0&&(this.grant(c),setTimeout(()=>{In(".kr-chest:not(.open)",a).forEach(f=>{let u=n[+f.dataset.i];f.classList.add("missed"),f.innerHTML=`<img src="${this.chestOpenImg.key}" alt="">${u.map(p=>this.rewardCard(p)).join("")}`}),ht("[data-act=done]",a).classList.remove("hidden")},700))})),ht("[data-act=done]",a).addEventListener("click",()=>{X.play("click"),l()})})}dailyReady(){return ft.data.daily.lastDay!==ms()}openDaily(){let t=ft.data,e=ms(),n=t.daily.streak,s=this.dailyReady();s&&t.daily.lastDay&&Bh(t.daily.lastDay,e)>1&&(n=0);let r=s?n%7:(n-1)%7,o=ka.map((c,h)=>{let d=h<r||!s&&h===r?"got":h===r?"now":"later",f=c.skin&&!t.owned.includes(c.skin)?`<img class="dskin" src="${bi(en.find(u=>u.id===c.skin),128)}" alt=""><small>SKIN!</small>`:`<img src="${this.coinImg}" alt=""><small>${gn(c.coins)}</small>`;return`<div class="day ${d} ${h===6?"d7":""}"><span>DAY ${h+1}</span>${f}${d==="got"?`<i class="ck">${ae.check}</i>`:""}</div>`}).join(""),{m:a,close:l}=this.openModal(`${this.header("DAILY TREATS","#ff8c42")}
       <p class="sub">Come back every day - day 7 unlocks a golden skin!</p>
       <div class="days">${o}</div>
       ${s?'<button class="btn btn-green btn-xl" data-act="claim">CLAIM!</button>':'<div class="come-back">Next treat in <b id="daily-t"></b></div>'}`,{cls:"daily"});if(!s){let c=ht("#daily-t",a),h=()=>{let f=new Date,u=new Date(f.getFullYear(),f.getMonth(),f.getDate()+1),p=Math.max(0,Math.floor((u-f)/1e3));c.textContent=`${Math.floor(p/3600)}h ${Math.floor(p%3600/60)}m`};h();let d=setInterval(()=>document.body.contains(c)?h():clearInterval(d),1e3);return}ht("[data-act=claim]",a).addEventListener("click",async()=>{let c=ka[r];t.daily.streak=n+1,t.daily.lastDay=e;let h;c.skin&&!t.owned.includes(c.skin)?(t.owned.push(c.skin),h="GOLDEN SKIN UNLOCKED!",ne.happytime()):(t.coins+=c.coins,h=`+${gn(c.coins)} COINS`),ft.save(!0),X.play("gift"),l(),this.toast(h),this.renderHome()})}wheelReady(){return Date.now()-ft.data.wheel.last>=Fa}wheelTimer(){let t=Math.max(0,Math.ceil((Fa-(Date.now()-ft.data.wheel.last))/1e3)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return e>0?`${e}h ${String(n).padStart(2,"0")}m`:`${n}:${String(s).padStart(2,"0")}`}wheelSvg(){let t=Vn.length,e="";for(let s=0;s<t;s++){let r=s/t*Math.PI*2-Math.PI/2-Math.PI/t,o=(s+1)/t*Math.PI*2-Math.PI/2-Math.PI/t,a=100+Math.cos(r)*92,l=100+Math.sin(r)*92,c=100+Math.cos(o)*92,h=100+Math.sin(o)*92,d=(r+o)/2,f=100+Math.cos(d)*62,u=100+Math.sin(d)*62,p=d*180/Math.PI+90;e+=`<path d="M100 100 L${a.toFixed(1)} ${l.toFixed(1)} A92 92 0 0 1 ${c.toFixed(1)} ${h.toFixed(1)} Z" fill="${Vn[s].color}" stroke="#2a1740" stroke-width="3"/>`,e+=`<text x="${f.toFixed(1)}" y="${u.toFixed(1)}" transform="rotate(${p.toFixed(1)} ${f.toFixed(1)} ${u.toFixed(1)})" text-anchor="middle" dominant-baseline="middle" class="wtxt">${Vn[s].coins}</text>`}let n="";for(let s=0;s<16;s++){let r=s/16*Math.PI*2;n+=`<circle cx="${(100+Math.cos(r)*97).toFixed(1)}" cy="${(100+Math.sin(r)*97).toFixed(1)}" r="3.2" class="bulb b${s%2}"/>`}return`<svg viewBox="0 0 200 200" class="wheel-svg"><circle cx="100" cy="100" r="99" fill="#2a1740"/><g class="wheel-rot">${e}</g>${n}<circle cx="100" cy="100" r="16" fill="#fff" stroke="#2a1740" stroke-width="4"/><circle cx="100" cy="100" r="7" fill="#ff5fa2"/></svg>`}openWheel(){let t=this.wheelReady(),{m:e,close:n}=this.openModal(`${this.header("LUCKY WHEEL","#ffd23f")}
       <div class="wheel-box"><div class="pointer"></div>${this.wheelSvg()}</div>
       ${t?'<button class="btn btn-pink btn-xl" data-act="spin">SPIN!</button>':`<div class="come-back">Next free spin in <b id="wheel-t">${this.wheelTimer()}</b></div>`}
       ${!t&&ne.adsEnabled?`<button class="btn btn-yellow" data-act="adspin">${ae.ad}<span>SPIN AGAIN</span></button>`:""}`,{cls:"wheel"}),s=ht(".wheel-rot",e);if(s.style.transformOrigin="100px 100px",!t){let l=ht("#wheel-t",e),c=setInterval(()=>document.body.contains(l)?l.textContent=this.wheelTimer():clearInterval(c),1e3)}let r=async l=>{let c=Vn.reduce((b,M)=>b+M.w,0),h=Math.random()*c,d=0;for(;d<Vn.length&&(h-=Vn[d].w,!(h<=0));d++);d=Math.min(d,Vn.length-1),l&&(ft.data.wheel.last=Date.now()),ft.save(!0);let f=ht("[data-act=spin]",e)||ht("[data-act=adspin]",e);f&&(f.disabled=!0);let u=360/Vn.length,p=360*6-d*u+(Math.random()-.5)*u*.6;s.style.transition="transform 4.2s cubic-bezier(.12,.75,.15,1)",s.style.transform=`rotate(${p}deg)`;let _=-1,g=performance.now(),m=()=>{let b=getComputedStyle(s).transform;if(b&&b!=="none"){let M=b.split("(")[1].split(")")[0].split(","),I=Math.atan2(+M[1],+M[0])*180/Math.PI,A=Math.floor((I+360)/u);A!==_&&(X.play("tick",0),_=A)}performance.now()-g<4300&&requestAnimationFrame(m)};requestAnimationFrame(m),await pf(4400);let x=Vn[d];ft.data.coins+=x.coins,ft.save(!0),X.play(x.coins>=500?"win":"buy"),x.coins>=1e3&&ne.happytime(),n(),this.toast(`+${x.coins} COINS!`),this.renderHome()},o=ht("[data-act=spin]",e);o&&o.addEventListener("click",()=>r(!0));let a=ht("[data-act=adspin]",e);a&&a.addEventListener("click",async()=>{await this.rewarded()&&r(!1)})}ensureMissions(){let t=ft.data,e=ms();if(t.missions.day===e&&t.missions.list.length)return;let n=ba(parseInt(e.replace(/-/g,""),10)),s=[...Oa],r=[];for(;r.length<3;){let o=s.splice(Math.floor(n()*s.length),1)[0],a=Math.min(1.6,1+t.level*.01),l=Math.round((o.min+n()*(o.max-o.min))*(o.single?1:a));r.push({id:o.id,n:l,p:0,done:!1,claimed:!1,reward:o.reward})}t.missions={day:e,list:r,bonusClaimed:!1},ft.save()}missionBadge(){return ft.data.missions.list.some(t=>t.p>=t.n&&!t.claimed)}progressMissions(t){this.ensureMissions(),ft.data.missions.list.forEach(n=>{n.claimed||(n.id==="junk"&&(n.p+=t.stats.junk),n.id==="veg"&&(n.p+=t.stats.veg),n.id==="coins"&&(n.p+=t.stats.coins),n.id==="gates"&&(n.p+=t.stats.gates),n.id==="walls"&&(n.p+=t.stats.walls),n.id==="levels"&&t.win&&(n.p+=1),n.id==="mult"&&t.mult>=n.n&&(n.p=n.n),n.id==="perfect"&&t.stars>=3&&(n.p+=1),n.p=Math.min(n.p,n.n))})}openMissions(){this.ensureMissions();let t=ft.data,e=t.missions.list,n=e.map((l,c)=>{let h=Oa.find(u=>u.id===l.id),d=l.p/l.n*100,f=l.p>=l.n&&!l.claimed;return`<div class="mission ${l.claimed?"claimed":""}">
        <div class="m-text"><b>${h.text.replace("{n}",l.n)}</b><i><em style="width:${d}%"></em><span>${l.id==="mult"?l.p>=l.n?"DONE":"":`${l.p}/${l.n}`}</span></i></div>
        <button class="btn ${f?"btn-green":"btn-ghost"} small" data-m="${c}" ${f?"":"disabled"}>${l.claimed?ae.check:`<img src="${this.coinImg}" alt="">${l.reward}`}</button>
      </div>`}).join(""),s=e.every(l=>l.claimed),{m:r,close:o}=this.openModal(`${this.header("TODAY'S MISSIONS","#3ddc97")}
       <div class="missions">${n}</div>
       <div class="m-bonus ${s&&!t.missions.bonusClaimed?"ready":""}">${ae.gift}<div><b>Finish all 3</b><small>Bonus: Golden Chest</small></div><button class="btn ${s&&!t.missions.bonusClaimed?"btn-pink":"btn-ghost"} small" data-act="bonus" ${s&&!t.missions.bonusClaimed?"":"disabled"}>${t.missions.bonusClaimed?ae.check:"OPEN"}</button></div>
       <p class="sub">New missions every day.</p>`,{cls:"missions-m"});In("[data-m]",r).forEach(l=>l.addEventListener("click",()=>{let c=e[+l.dataset.m];c.claimed||c.p<c.n||(c.claimed=!0,t.coins+=c.reward,ft.save(!0),X.play("buy"),o(),this.toast(`+${c.reward} COINS`),this.renderHome(),this.openMissions())})),ht("[data-act=bonus]",r).addEventListener("click",()=>{!e.every(l=>l.claimed)||t.missions.bonusClaimed||(t.missions.bonusClaimed=!0,ft.save(!0),o(),this.openChest("gold","MISSION CHEST!").then(()=>this.renderHome()))})}showFeature(t){return new Promise(e=>{let{m:n,close:s}=this.openModal(`<div class="new-tag">NEW!</div>
         <div class="feat-ic">${ae[t.icon]||ae.star}</div>
         <h2>${t.title}</h2><p>${t.text}</p>
         <button class="btn btn-green btn-xl" data-act="ok">GOT IT!</button>`,{cls:"feature",onClose:e});X.play("power"),ht("[data-act=ok]",n).addEventListener("click",()=>{X.play("click"),s()})})}showWorld(t,e){return new Promise(n=>{let s=no.length,r=Math.floor(e/s),{m:o,close:a}=this.openModal(`<div class="new-tag">NEW WORLD!</div>
         <div class="world-swatch" style="background:linear-gradient(180deg, ${t.skyTop}, ${t.skyHorizon} 55%, ${t.water} 56%, ${t.waterDeep})"><span style="background:repeating-linear-gradient(0deg, ${t.stripeA} 0 12px, ${t.stripeB} 12px 24px)"></span></div>
         <h2>${t.name}${r>0?" +"+r:""}</h2><p>Fresh snacks, new views. Keep the streak going!</p>
         <button class="btn btn-pink btn-xl" data-act="ok">LET'S GO!</button>`,{cls:"feature world",onClose:n});X.play("gift"),ne.happytime(),ht("[data-act=ok]",o).addEventListener("click",()=>{X.play("click"),a()})})}toast(t,e=!0){let n=Pn(`<div class="toast">${e?`<img src="${this.coinImg}" alt="">`:""}${t}</div>`);this.root.appendChild(n),requestAnimationFrame(()=>n.classList.add("show")),setTimeout(()=>{n.classList.remove("show"),setTimeout(()=>n.remove(),400)},1800)}async rewarded(){return ne.requestAd("rewarded",{onStart:()=>{X.setAdMute(!0),this.game.paused=!0},onEnd:()=>{X.setAdMute(!1),this.game.paused=!1,this.game.last=performance.now()}})}showResult(t){this.hudEl.classList.add("hidden"),document.body.classList.remove("fever");let e=ft.data,n=!t.win,s,r="";n?(s="SO CLOSE!",r=`The boss weighed ${this.spec.goal.target}. You were ${t.weight}. Eat more junk on the way and mash faster!`):t.type==="boss"?(s="BOSS DEFEATED!",r="Into the sea he goes!"):(s=`LEVEL ${t.level} CLEAR!`,t.type==="smash"&&(r=t.mult>=10?"You smashed EVERY wall! Legendary!":t.need?`Only <b>${t.need}</b> more weight to smash <b>x${t.nextMult}</b>!`:""),t.type==="squeeze"&&(r=t.mult>=10?"Slipped through every door!":t.need?`Just <b>${t.need}</b> lighter for <b>x${t.nextMult}</b>!`:""),t.type==="scale"&&(r=`${t.rating} You weighed ${t.weight} (target ${this.spec.goal.target}).`));let o=[0,1,2].map(x=>`<span class="st ${x<t.stars?"on":""}" style="--i:${x}">${x<t.stars?ae.star:ae.starEmpty}</span>`).join(""),a=ne.adsEnabled&&!n,{m:l,close:c}=this.openModal(`<div class="res-title ${n?"fail":""}">${s}</div>
       ${n?"":`<div class="stars">${o}</div>`}
       <p class="res-sub">${r}</p>
       <div class="res-rows">
         <div class="rr"><span>Coins grabbed</span><b><img src="${this.coinImg}" alt="">${t.coins}</b></div>
         ${t.keys?`<div class="rr keys"><span>Keys found</span><b class="kk">${mf} x${t.keys}</b></div>`:""}
         ${n?"":`<div class="rr"><span>Level bonus</span><b>+${t.base-t.coins}</b></div><div class="rr mult"><span>Finish multiplier</span><b class="mult-b">x${t.mult}</b></div>`}
         ${e.upgrades.coin?`<div class="rr"><span>Coin Bonus</span><b>+${e.upgrades.coin*10}%</b></div>`:""}
       </div>
       <div class="res-total"><img src="${this.coinImg}" alt=""><b id="res-total">0</b></div>
       <div class="res-btns">
         ${n?`<button class="btn btn-yellow btn-xl" data-act="retry">${ae.retry}<span>RETRY</span></button>`:'<button class="btn btn-green btn-xl" data-act="claim"><span>CLAIM</span></button>'}
         ${a?`<button class="btn btn-pink" data-act="x3">${ae.ad}<span>CLAIM x3</span></button>`:""}
       </div>
       ${n?"":`<div class="res-gift"><span class="sb-ic"><img src="${this.chestImg.silver}" alt=""></span><div class="gift-bar"><em style="width:${e.gift}%"></em></div><small>${e.gift+34>=100?"CHEST READY!":"LEVEL CHEST "+Math.min(3,Math.round(e.gift/34)+1)+"/3"}</small></div>`}
       ${n?"":this.nextUpHtml(t.level+1)}`,{cls:"result",dismiss:!1}),h=ht("#res-total",l),d=performance.now(),f=900,u=()=>{let x=Math.min(1,(performance.now()-d)/f),b=Math.round(t.total*(1-Math.pow(1-x,3)));h.textContent=gn(b),x<1?(Math.random()<.5&&X.play("tick",x*12),requestAnimationFrame(u)):X.play("stamp")};setTimeout(()=>requestAnimationFrame(u),450),n||[0,1,2].forEach(x=>{x<t.stars&&setTimeout(()=>X.play("star",x),300+x*220)});let p=async x=>{c(),await this.claim(t,x)},_=ht("[data-act=claim]",l);_&&_.addEventListener("click",()=>p(1));let g=ht("[data-act=x3]",l);g&&g.addEventListener("click",async()=>{let x=await this.rewarded();p(x?3:1)});let m=ht("[data-act=retry]",l);m&&m.addEventListener("click",async()=>{X.play("click"),c(),await this.claim(t,1)})}nextUpHtml(t){let e=fh(t),n=ds[e],s=Ba.find(l=>l.level===t),r=e==="boss"?`BOSS FIGHT (${ph(t)})`:e==="scale"?"WEIGH-IN":n.title,a=us(t)>us(t-1)?` \xB7 NEW WORLD: ${fr(t).name}`:s?` \xB7 NEW: ${s.title}`:"";return`<div class="next-up" style="--gc:${n.color}">NEXT UP: <b>${r}</b>${a}</div>`}async claim(t,e){let n=ft.data,s=t.total*e;n.coins+=s;let r=n.stats;r.junk+=t.stats.junk,r.veg+=t.stats.veg,r.walls+=t.stats.walls,r.gates+=t.stats.gates,r.coins+=t.stats.coins,r.plays++,r.bestMult=Math.max(r.bestMult,t.mult),t.stars>=3&&r.threeStars++,this.progressMissions(t);let o=!1;if(t.win&&(r.levels++,n.level++,n.gift=Math.min(100,n.gift+34),o=n.gift>=100,t.type==="boss")){n.bossesBeaten++,ne.happytime();let a=en.find(l=>l.unlock==="boss"&&l.bossLevel===t.level);a&&!n.owned.includes(a.id)&&(n.owned.push(a.id),setTimeout(()=>this.toast(`${a.name} unlocked!`),600))}n.keys=Math.min(3,n.keys+(t.keys||0)),ne.reportProgress((n.level-1)/me.FINISH_LEVEL_FOR_100*100),ft.save(!0),this.toast(`+${gn(s)} COINS`),o&&(n.gift=0,n.giftsOpened++,ft.save(!0),await this.openChest(n.giftsOpened%3===0?"gold":"silver","LEVEL CHEST!")),n.keys>=3&&await this.openKeyRoom(),this.autoNext=!!n.nonstop,t.win&&ne.adsEnabled&&n.level>4&&n.level%3===0&&await ne.requestAd("midgame",{onStart:()=>X.setAdMute(!0),onEnd:()=>X.setAdMute(!1)}),this.game.loadLevel(n.level)}};function xf(i,t){document.body.classList.add("cover-mode","cover-"+t),i.loadLevel(1),i.ui.closeAll(),i.state="cover";let e=i.scene,n=i.player;n.setSkin(en.find(m=>m.id==="bella")),n.root.add(i.boardMesh),n.setWeight(215,!0),n.setMode("air"),n.root.rotation.y=-.25,n.mouthOpen=99;let s=new yi(en.find(m=>m.id==="benny"),{shadows:!0});s.setWeight(16,!0),s.setMode("run"),s.speed01=1.2,e.add(s.root);let r=Yt("#ffffff",{vertexColors:!0,rim:.3}),o=[],a=(m,x,b,M,I,A,E,R)=>{let y=new pt(Ft[m],r);y.position.set(x,b,M),y.scale.setScalar(I),y.rotation.set(A,E,R),y.castShadow=!0,e.add(y),o.push({m:y,y:b,ph:Math.random()*6})},l={landscape:{hero:[1.3,.35,0],k:1.35,kid:[-.9,0,-2.6],cam:[.35,1.85,4.9],look:[.85,1.95,0],fov:52},portrait:{hero:[.1,.3,0],k:1.6,kid:[-1.35,0,-2.8],cam:[0,1.6,5.6],look:[0,2.6,0],fov:62},square:{hero:[.35,.3,0],k:1.5,kid:[-1.5,0,-2.6],cam:[.2,1.7,5.2],look:[.35,2.35,0],fov:58}}[t]||{},[c,h,d]=l.hero;n.root.position.set(c,h,d),n.root.scale.setScalar(l.k);let f=l.k;s.root.position.set(...l.kid),s.root.rotation.y=.5,t==="landscape"?a("burger",c-1.2*f,h+2.5*f,d+1.2,1.5,.4,.5,-.3):a("burger",c-1.75*f,h+2.7*f,d+.6,1.7,.4,.5,-.3),a("donut",c+1.75*f,h+3*f,d+.3,1.6,.2,-.4,.3),a("fries",c+1.95*f,h+1*f,d+1,1.6,.2,-.6,.25),a("pizza",c-2.5*f,h+1.2*f,d+.6,1.6,1.2,.5,.5),a("burger",c+.8*f,h+4.1*f,d-.9,1.3,-.3,.8,.2),a("coin",c-.8*f,h+3.9*f,d+.4,1.4,0,.5,.2),a("coin",c+2.7*f,h+2.2*f,d-.5,1.2,0,-.6,-.2),a("coin",c-2.9*f,h+2.6*f,d-.6,1.1,0,.8,.1),a("broccoli",l.kid[0]-1.1,.3,l.kid[2]-.6,1.4,0,.4,0),a("carrot",l.kid[0]+.9,.3,l.kid[2]-1.2,1.4,0,-.4,0),i.blob.visible=!1;let u=i.camera;u.fov=l.fov,u.updateProjectionMatrix();let p=new P(...l.look);u.position.set(...l.cam),u.lookAt(p);let _=document.createElement("div");_.className="cover-title",_.innerHTML='<span class="l1">BELLY</span><span class="l2">BLITZ</span>',document.getElementById("ui").appendChild(_);let g=0;i.coverMode={update(m){g+=m,n.time=1.3,n.update(0),s.update(m),o.forEach(x=>{x.m.position.y=x.y+Math.sin(g*2+x.ph)*.06}),g<.1&&i.fx.confetti(new P(c,h+5,d-1),60,9,2),i.fx.update(m*.2),i.world.update(m,u,0,0),i.view.update(m,0),u.position.set(...l.cam),u.lookAt(p)}},window.COVER_READY=!0}var Ua=i=>new Promise(t=>setTimeout(t,i));function Qr(i,t){let e=document.getElementById("load-fill");e&&(e.style.width=i+"%");let n=document.getElementById("load-msg");n&&t&&(n.textContent=t)}function Rv(){window.addEventListener("wheel",t=>t.preventDefault(),{passive:!1}),document.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("gesturestart",t=>t.preventDefault()),document.addEventListener("dblclick",t=>t.preventDefault());let i=()=>{X.unlock(),X.startPending()};["pointerdown","touchend","keydown","click"].forEach(t=>document.addEventListener(t,i,{passive:!0}))}async function Cv(){Rv(),Qr(8,"Warming up the fryer..."),await ne.init(),ne.loadingStart(),Qr(25,"Unpacking snacks..."),ft.load();try{await Promise.race([Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load('600 20px "Fredoka"'),document.fonts.load('700 20px "Fredoka"')]),Ua(2500)])}catch{}Qr(45,"Inflating beach balls..."),X.setPlatformMute(ne.muteAudio),ne.onSettings(r=>X.setPlatformMute(!!(r&&r.muteAudio))),await Ua(16);let i=document.getElementById("game"),t=new Da,e=new La(i,t);window.__game=e,window.__save=ft;try{e.init()}catch(r){console.error(r),document.getElementById("load-msg").textContent="Your browser could not start WebGL. Please enable hardware acceleration and reload.";return}Qr(70,"Polishing the track..."),await Ua(16),t.attach(e),e.loadLevel(ft.data.level);let n=new URLSearchParams(location.search).get("cover");n&&xf(e,n),Qr(100,"Ready!"),ne.reportProgress((ft.data.level-1)/me.FINISH_LEVEL_FOR_100*100),ne.loadingStop(),document.addEventListener("visibilitychange",()=>{let r=document.visibilityState==="hidden";X.setHidden(r),r&&(e.state==="run"||e.state==="finish")&&!e.paused&&t.openPause(!0)}),await Ua(150);let s=document.getElementById("loading");s.classList.add("done"),setTimeout(()=>s.remove(),600)}Cv();})();
