(()=>{var be={ADS_ENABLED:!1,SAVE_KEY:"bellyblitz_save_v1",TRACK_W:8,W_MIN:10,W_MAX:400,W_START:50,FINISH_LEVEL_FOR_100:50};function Ln(i){return Math.max(0,Math.min(1.32,(i-30)/255))}function Sr(i){return Math.max(0,Math.min(1,(30-i)/20))}function Dn(i){return .72+2.1*Ln(i)-.2*Sr(i)}function ou(i){return i<25?"TWIG":i<45?"SLIM":i<80?"SNACKY":i<130?"CHUNKY":i<200?"MEGA":i<300?"ABSOLUTE UNIT":"COLOSSAL"}var hn=[{id:"bella",name:"Bella",gender:"girl",skin:"#f7c9a6",hair:"#7a3b1d",hairStyle:"bun",top:"#ff4b5c",bottom:"#ff4b5c",dress:!0,shoes:"#e0263f",acc:[],unlock:"free",price:0},{id:"benny",name:"Benny",gender:"boy",skin:"#eab58f",hair:"#2b1b14",hairStyle:"spiky",top:"#3aa7ff",bottom:"#f2c46b",dress:!1,shoes:"#ffffff",acc:[],unlock:"free",price:0},{id:"sam",name:"Sporty Sam",gender:"boy",skin:"#c98d66",hair:"#1d1410",hairStyle:"short",top:"#2ed47a",bottom:"#1f3b73",dress:!1,shoes:"#ffdd33",acc:["headband"],accColor:"#ffffff",unlock:"coins",price:400},{id:"chloe",name:"Chef Chloe",gender:"girl",skin:"#f9d3b4",hair:"#e8a33c",hairStyle:"ponytail",top:"#ffffff",bottom:"#2a2a3a",dress:!1,shoes:"#2a2a3a",acc:["chefhat","bowtie"],accColor:"#ff4b5c",unlock:"coins",price:800},{id:"bo",name:"Beach Bo",gender:"boy",skin:"#f0c19c",hair:"#f5d36b",hairStyle:"short",top:"#ff7ab8",bottom:"#29c5c5",dress:!1,shoes:"#ff9f1c",acc:["shades"],unlock:"coins",price:1200},{id:"pia",name:"Princess Pia",gender:"girl",skin:"#f7cfb2",hair:"#ffd34d",hairStyle:"long",top:"#ff8fd0",bottom:"#ff8fd0",dress:!0,shoes:"#c04dff",acc:["crown"],unlock:"coins",price:2e3},{id:"nori",name:"Ninja Nori",gender:"girl",skin:"#f2c8a0",hair:"#141018",hairStyle:"ponytail",top:"#2b2540",bottom:"#2b2540",dress:!1,shoes:"#2b2540",acc:["headband"],accColor:"#ff3355",unlock:"coins",price:3e3},{id:"max",name:"Super Snack",gender:"boy",skin:"#e6b18c",hair:"#3a2416",hairStyle:"spiky",top:"#ff3b3b",bottom:"#2f62ff",dress:!1,shoes:"#ffd23f",acc:["cape"],accColor:"#ffd23f",unlock:"coins",price:4500},{id:"sora",name:"Sumo Sora",gender:"boy",skin:"#f3c7a0",hair:"#141018",hairStyle:"topknot",top:"#f3c7a0",bottom:"#5b3ccf",dress:!1,shoes:"#f3c7a0",acc:["mawashi"],accColor:"#5b3ccf",unlock:"boss",bossLevel:10,price:0},{id:"vera",name:"Viking Vera",gender:"girl",skin:"#fad9c0",hair:"#ff8c3a",hairStyle:"braids",top:"#6d8cff",bottom:"#7a4b2a",dress:!1,shoes:"#7a4b2a",acc:["vikinghelm"],unlock:"coins",price:6500},{id:"ace",name:"Astro Ace",gender:"boy",skin:"#d99c74",hair:"#1d1410",hairStyle:"short",top:"#f4f6ff",bottom:"#f4f6ff",dress:!1,shoes:"#ff6b2c",acc:["astrohelm"],unlock:"coins",price:9e3},{id:"bea",name:"Busy Bea",gender:"girl",skin:"#f7cfae",hair:"#2b1b14",hairStyle:"bob",top:"#ffd21f",bottom:"#2b2540",dress:!0,shoes:"#2b2540",acc:["antennae","stripes"],unlock:"chest",price:0},{id:"dex",name:"Disco Dex",gender:"boy",skin:"#8d5a3b",hair:"#1d1410",hairStyle:"afro",top:"#b14dff",bottom:"#b14dff",dress:!1,shoes:"#ffffff",acc:["shades"],unlock:"chest",price:0},{id:"goldie",name:"Golden Goldie",gender:"girl",skin:"#f7c9a6",hair:"#ffef9a",hairStyle:"bun",top:"#ffc93c",bottom:"#ffc93c",dress:!0,shoes:"#ffe680",acc:["crown"],unlock:"daily",price:0,shiny:!0}],vo=[{name:"Candy Coast",icing:"#fff3fa",sponge:"#f6c48c",jam:"#ff6f9c",cream:"#fffaf0",caneA:"#ffffff",caneB:"#a07bff",skyTop:"#62c6ff",skyHorizon:"#dff7ff",sun:"#fff7d1",water:"#3fd0ef",waterDeep:"#1b93dc",foam:"#f2fdff",stripeA:"#dcd0ff",stripeB:"#fff5fb",rail:"#a07bff",pier:"#c7b6ff",fog:"#d4f1ff",deco:"islands",night:!1},{name:"Sunset Pier",icing:"#fff0dc",sponge:"#c97f4a",jam:"#ff4f7b",cream:"#ffe9d0",caneA:"#ffffff",caneB:"#ff5c8a",skyTop:"#ff7aa8",skyHorizon:"#ffd79a",sun:"#fff1c4",water:"#f0789f",waterDeep:"#7b3fa8",foam:"#ffe3ef",stripeA:"#ffd9bf",stripeB:"#fff5ea",rail:"#ff5c8a",pier:"#ffb38a",fog:"#ffc9b0",deco:"buoys",night:!1},{name:"Neon Night",icing:"#ff7af0",sponge:"#2e2470",jam:"#18f0ff",cream:"#4b3aa8",caneA:"#2c2068",caneB:"#18f0ff",skyTop:"#0d0830",skyHorizon:"#4c1f86",sun:"#ff7bf2",water:"#211a6b",waterDeep:"#0b0830",foam:"#ff5fe0",stripeA:"#2c2068",stripeB:"#3b2c8a",rail:"#18f0ff",pier:"#3a2a7a",fog:"#2a1660",deco:"neon",night:!0},{name:"Frosty Treats",icing:"#ffffff",sponge:"#7a4428",jam:"#ff9fc4",cream:"#fff4dc",caneA:"#ffffff",caneB:"#6fb0ff",skyTop:"#8fd0ff",skyHorizon:"#f4fbff",sun:"#ffffff",water:"#7fe3f2",waterDeep:"#3d9fe0",foam:"#ffffff",stripeA:"#dff2ff",stripeB:"#ffffff",rail:"#6fb0ff",pier:"#bfe2ff",fog:"#e4f5ff",deco:"icebergs",night:!1,snow:!0},{name:"Cosmic Diner",icing:"#ffd3f3",sponge:"#6a4bc0",jam:"#ffc93c",cream:"#f3e6ff",caneA:"#ffffff",caneB:"#ffc93c",skyTop:"#160934",skyHorizon:"#6f36e8",sun:"#ffd36b",water:"#4a2aa0",waterDeep:"#1a0d48",foam:"#c9a6ff",stripeA:"#ffd3f3",stripeB:"#fff0fb",rail:"#ffc93c",pier:"#8a6ad8",fog:"#3a1f80",deco:"planets",night:!0}];function Tr(i){return vo[Math.floor((i-1)/10)%vo.length]}function Ms(i){return Math.floor((i-1)/10)}var au=[{id:"snack",name:"Snack Power",desc:"Junk food packs more weight",icon:"burger",max:25,base:60},{id:"veggie",name:"Veggie Power",desc:"Veggies burn more weight",icon:"broccoli",max:25,base:60},{id:"coin",name:"Coin Bonus",desc:"+10% coins every level",icon:"coin",max:30,base:90}];function cu(i,t){return Math.round(i.base*Math.pow(1.38,t)/5)*5}var sc=[{coins:100},{coins:150},{coins:250},{coins:350},{coins:500},{coins:750},{skin:"goldie",coins:2e3}],ei=[{coins:50,w:22,color:"#ff8fc7"},{coins:150,w:16,color:"#ffd23f"},{coins:75,w:20,color:"#7be0ff"},{coins:500,w:5,color:"#b69cff"},{coins:100,w:18,color:"#7cf0a8"},{coins:250,w:10,color:"#ff9f5a"},{coins:60,w:21,color:"#ff8fc7"},{coins:1e3,w:2,color:"#ff4d6d"}],rc=4*60*60*1e3,oc=[{id:"junk",text:"Eat {n} junk snacks",min:40,max:90,reward:150},{id:"veg",text:"Eat {n} veggies",min:30,max:70,reward:150},{id:"coins",text:"Grab {n} coins on the track",min:60,max:140,reward:120},{id:"gates",text:"Run through {n} gates",min:8,max:18,reward:120},{id:"walls",text:"Smash {n} walls",min:10,max:30,reward:200},{id:"levels",text:"Finish {n} levels",min:3,max:6,reward:200},{id:"mult",text:"Hit a x{n} finish multiplier",min:5,max:8,reward:250,single:!0},{id:"perfect",text:"Get {n} three-star finishes",min:2,max:4,reward:220}],bs={smash:{title:"GET BIG!",sub:"Smash the walls at the finish",color:"#ff8c42",icon:"burger"},squeeze:{title:"GET SLIM!",sub:"Squeeze through the tiny doors",color:"#3ddc97",icon:"broccoli"},scale:{title:"HIT {t}!",sub:"Land on the scale at exactly {t}",color:"#5ac8fa",icon:"scale"},boss:{title:"BOSS: OUTWEIGH {t}!",sub:"Get heavier than the sumo boss, then mash!",color:"#ff4d6d",icon:"boss"}},ac=[{level:2,id:"gates",title:"Choice Gates",text:"Green gates help your goal, red ones hurt it. Pick a side fast!",icon:"gate"},{level:3,id:"walls",title:"Smashable Walls",text:"Heavy enough? Crash right through for bonus coins!",icon:"wall"},{level:4,id:"balls",title:"Beach Balls",text:"Dodge the bouncing balls or you will drop coins.",icon:"ball"},{level:5,id:"boss",title:"Sumo Boss",text:"Outweigh the boss, then MASH to push them into the sea!",icon:"boss"},{level:6,id:"fever",title:"Snack Fever",text:"Chain 20 pickups without a bump to go into FEVER mode!",icon:"fever"},{level:7,id:"pads",title:"Gym & Buffet Lanes",text:"Blue lanes burn weight, orange lanes pile it on.",icon:"pads"},{level:8,id:"board",title:"Hoverboards & Magnets",text:"Grab them for speed, coin magnets and no bumps!",icon:"board"},{level:9,id:"ramps",title:"Jump Ramps",text:"Big air = big coins. Lighter runners fly higher!",icon:"ramp"},{level:11,id:"hammers",title:"Party Hammers",text:"Time your run past the swinging hammers.",icon:"hammer"},{level:12,id:"gaps",title:"Tight Squeeze",text:"Too wide for the gap? It squeezes the snacks right out of you!",icon:"gap"},{level:13,id:"mystery",title:"Mystery Gates",text:"Purple gates are a gamble. Feeling lucky?",icon:"mystery"}],ws=[{id:"none",name:"No Hat",price:0},{id:"cap",name:"Ball Cap",price:120,color:"#ff4d6d"},{id:"headband",name:"Sweatband",price:150,color:"#3ddc97"},{id:"flower",name:"Hibiscus",price:220,color:"#ff5fa2"},{id:"partyhat",name:"Party Hat",price:300,color:"#5ac8fa"},{id:"shades",name:"Cool Shades",price:380},{id:"bunny",name:"Bunny Ears",price:520,color:"#ffffff"},{id:"chefhat",name:"Chef Hat",price:650},{id:"antennae",name:"Bug Antennae",price:800},{id:"vikinghelm",name:"Viking Helm",price:1100},{id:"halo",name:"Halo",price:1500,chestOnly:!1},{id:"crown",name:"Royal Crown",price:2400},{id:"astrohelm",name:"Space Helmet",price:3200}],cp=["headband","chefhat","crown","shades","vikinghelm","astrohelm","antennae","cap","partyhat","bunny","flower","halo","mask"],ts=[{id:"none",name:"Original",price:0},{id:"cherry",name:"Cherry",price:90,top:"#ff3355",bottom:"#ff3355"},{id:"bubblegum",name:"Bubblegum",price:110,top:"#ff8fd0",bottom:"#ff8fd0"},{id:"mint",name:"Mint",price:130,top:"#3ddc97",bottom:"#2a9d74"},{id:"ocean",name:"Ocean",price:160,top:"#2f8cff",bottom:"#1f3b73"},{id:"sunny",name:"Sunny",price:190,top:"#ffd23f",bottom:"#ff8c42"},{id:"grape",name:"Grape",price:240,top:"#9b5cff",bottom:"#5b3ccf"},{id:"noir",name:"Noir",price:320,top:"#2b2540",bottom:"#141018"},{id:"candy",name:"Candy Stripe",price:450,top:"#ffffff",bottom:"#ff5fa2"},{id:"gold",name:"Gold Rush",price:900,top:"#ffc93c",bottom:"#e0a21c",shiny:!0}],Es={wood:{name:"Snack Chest",price:280,color:"#c07a3a",trim:"#ffd23f",coins:[70,160],items:1,itemChance:.45,skinChance:0},silver:{name:"Silver Chest",price:750,color:"#b9c6e0",trim:"#5ac8fa",coins:[160,360],items:2,itemChance:.7,skinChance:.06},gold:{name:"Golden Chest",price:1900,color:"#ffc93c",trim:"#ff5fa2",coins:[380,800],items:2,itemChance:1,skinChance:.22},key:{name:"Key Chest",price:0,color:"#9b5cff",trim:"#ffd23f",coins:[40,260],items:1,itemChance:.12,skinChance:.03}};function Wn(i,t="none",e="none"){let n=hn.find(a=>a.id===i)||hn[0],s={...n,acc:[...n.acc]},r=ws.find(a=>a.id===t);r&&r.id!=="none"&&(s.acc=s.acc.filter(a=>!cp.includes(a)),s.acc.push(r.id),s.hatColor=r.color);let o=ts.find(a=>a.id===e);return o&&o.id!=="none"&&(s.top=o.top,s.bottom=o.bottom,o.shiny&&(s.shiny=!0),s.acc.includes("stripes")&&(s.acc=s.acc.filter(a=>a!=="stripes"))),s}var lu=new Set,Ze=null,Rr="disabled",gn=!1,Ar=!1,_o=!1,cc=!1;function hu(...i){Rr==="local"&&console.log("[CG]",...i)}function Mn(i,t){try{return i()}catch(e){return hu("sdk call failed",e),t}}var ae={get environment(){return Rr},get ready(){return gn},get adPlaying(){return cc},async init(){let i=window.CrazyGames&&window.CrazyGames.SDK;if(!i)return!1;try{await Promise.race([i.init(),new Promise((t,e)=>setTimeout(()=>e(new Error("sdk init timeout")),8e3))]),Rr=i.environment||"disabled",(Rr==="local"||Rr==="crazygames")&&(Ze=i,gn=!0,Mn(()=>Ze.game.addSettingsChangeListener(t=>{lu.forEach(e=>e(t))})))}catch(t){console.warn("CrazyGames SDK unavailable, continuing without it.",t)}return gn},loadingStart(){!gn||_o||(_o=!0,Mn(()=>Ze.game.loadingStart()))},loadingStop(){!gn||!_o||(_o=!1,Mn(()=>Ze.game.loadingStop()))},gameplayStart(){Ar||(Ar=!0,gn&&Mn(()=>Ze.game.gameplayStart()))},gameplayStop(){Ar&&(Ar=!1,gn&&Mn(()=>Ze.game.gameplayStop()))},get isPlaying(){return Ar},happytime(){gn&&Mn(()=>Ze.game.happytime())},reportProgress(i){if(!gn)return;let t=Math.max(0,Math.min(100,Math.round(i)));Mn(()=>Ze.game.reportGameCompletedPercentage&&Ze.game.reportGameCompletedPercentage(t))},setContext(i){gn&&Mn(()=>Ze.game.setGameContext&&Ze.game.setGameContext(i))},clearContext(){gn&&Mn(()=>Ze.game.clearGameContext&&Ze.game.clearGameContext())},get muteAudio(){return gn?!!Mn(()=>Ze.game.settings.muteAudio,!1):!1},onSettings(i){lu.add(i)},get deviceType(){if(gn){let t=Mn(()=>Ze.user.systemInfo.device.type,null);if(t)return t}let i=navigator.userAgent||"";return/iPad|Tablet/i.test(i)?"tablet":/Mobi|Android|iPhone/i.test(i)?"mobile":"desktop"},get dataAvailable(){return gn&&!!Mn(()=>Ze.data,null)},dataGet(i){return Mn(()=>Ze.data.getItem(i),null)},dataSet(i,t){return Mn(()=>(Ze.data.setItem(i,t),!0),!1)},get adsEnabled(){return be.ADS_ENABLED&&gn},requestAd(i,t={}){return new Promise(e=>{if(!this.adsEnabled)return e(!1);let n=!1,s=r=>{n||(n=!0,cc=!1,t.onEnd&&t.onEnd(),e(r))};try{Ze.ad.requestAd(i,{adStarted:()=>{cc=!0,t.onStart&&t.onStart()},adFinished:()=>s(!0),adError:r=>{hu("ad error",r),s(!1)}})}catch{s(!1)}setTimeout(()=>s(!1),6e4)})}};function Mo(){return{v:1,level:1,coins:0,skin:"bella",owned:["bella","benny"],upgrades:{snack:0,veggie:0,coin:0},daily:{lastDay:"",streak:0,claimedToday:!1},wheel:{last:0},missions:{day:"",list:[],bonusClaimed:!1},gift:0,giftsOpened:0,keys:0,hat:"none",hats:["none"],dye:"none",dyes:["none"],chestsOpened:0,freeChest:0,nonstop:!0,bossesBeaten:0,worldsSeen:0,featuresSeen:[],stats:{junk:0,veg:0,walls:0,gates:0,coins:0,levels:0,bestMult:0,plays:0,threeStars:0},settings:{music:!0,sfx:!0,vibration:!0,quality:"auto"},firstPlay:Date.now(),lastPlay:Date.now(),tutorial:!1}}function fu(i,t){if(!t||typeof t!="object")return i;for(let e of Object.keys(i)){if(!(e in t))continue;let n=i[e],s=t[e];n&&typeof n=="object"&&!Array.isArray(n)&&s&&typeof s=="object"&&!Array.isArray(s)?i[e]=fu(n,s):(typeof s==typeof n||n===null)&&(i[e]=s)}return i}var uu=null,yt={data:Mo(),load(){let i=null;if(ae.dataAvailable&&(i=ae.dataGet(be.SAVE_KEY)),i==null&&!ae.dataAvailable)try{i=window.localStorage.getItem(be.SAVE_KEY)}catch{i=null}if(i)try{this.data=fu(Mo(),JSON.parse(i))}catch{this.data=Mo()}let t=this.data;return t.level=Math.max(1,Math.floor(t.level)||1),t.coins=Math.max(0,Math.floor(t.coins)||0),t.owned.includes("bella")||t.owned.push("bella"),t.owned.includes("benny")||t.owned.push("benny"),t.owned.includes(t.skin)||(t.skin="bella"),t.hats.includes(t.hat)||(t.hat="none"),t.dyes.includes(t.dye)||(t.dye="none"),t.keys=Math.max(0,Math.min(3,t.keys|0)),t},save(i=!1){clearTimeout(uu);let t=()=>{this.data.lastPlay=Date.now();let e=JSON.stringify(this.data),n=!1;if(ae.dataAvailable&&(n=ae.dataSet(be.SAVE_KEY,e)),!n)try{window.localStorage.setItem(be.SAVE_KEY,e)}catch{}};i?t():uu=setTimeout(t,250)},reset(){let i=this.data.settings;this.data=Mo(),this.data.settings=i,this.save(!0)}};function Ss(i=new Date){return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}function du(i,t){let e=i.split("-").map(Number),n=t.split("-").map(Number),s=Date.UTC(e[0],e[1]-1,e[2]),r=Date.UTC(n[0],n[1]-1,n[2]);return Math.round((r-s)/864e5)}var wt=null,Ts,ke,kt,Di,mc,yc=!0,gc=!0,pu=!0,wo=!1,Eo=!1,So=!1,rn=i=>440*Math.pow(2,(i-69)/12),Cr,xc;function lp(i,t){let e=Math.floor(wt.sampleRate*i),n=wt.createBuffer(2,e,wt.sampleRate);for(let s=0;s<2;s++){let r=n.getChannelData(s),o=0;for(let a=0;a<e;a++){let c=a/e;o+=(Math.random()*2-1-o)*(.55-.4*c),r[a]=o*Math.pow(1-c,t)*(a<90?a/90:1)}}return n}function hp(){if(wt)return wt;let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;wt=new i;let t=wt.createBiquadFilter();t.type="highpass",t.frequency.value=32,Di=wt.createDynamicsCompressor(),Di.threshold.value=-16,Di.knee.value=12,Di.ratio.value=3,Di.attack.value=.006,Di.release.value=.25;let e=wt.createDynamicsCompressor();e.threshold.value=-3,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.1,Ts=wt.createGain(),Ts.gain.value=.95,ke=wt.createGain(),kt=wt.createGain(),ke.connect(Ts),kt.connect(Ts),Ts.connect(t),t.connect(Di),Di.connect(e),e.connect(wt.destination);let n=wt.createConvolver();n.buffer=lp(1.9,2.6),Cr=wt.createGain(),Cr.gain.value=1;let s=wt.createGain();s.gain.value=.55,Cr.connect(n),n.connect(s),s.connect(Ts);let r=wt.createGain();r.gain.value=.28,ke.connect(r),r.connect(Cr);let o=wt.createGain();o.gain.value=.14,kt.connect(o),o.connect(Cr),xc=wt.createGain();let a=wt.createDelay(1.2),c=wt.createDelay(1.2);a.delayTime.value=.38,c.delayTime.value=.38;let l=wt.createGain();l.gain.value=.34;let h=wt.createBiquadFilter();h.type="lowpass",h.frequency.value=3200;let u=wt.createChannelMerger(2),d=wt.createGain();d.gain.value=.2,xc.connect(a),a.connect(h),h.connect(c),c.connect(l),l.connect(a),a.connect(u,0,0),c.connect(u,0,1),u.connect(d),d.connect(ke),mc=wt.createBuffer(1,wt.sampleRate*1,wt.sampleRate);let f=mc.getChannelData(0);for(let p=0;p<f.length;p++)f[p]=Math.random()*2-1;return Ir(!0),wt}function As(i,t,e=0,n=0){let s=i;if(e&&wt.createStereoPanner){let r=wt.createStereoPanner();r.pan.value=e,s.connect(r),s=r}if(s.connect(t),n>0){let r=wt.createGain();r.gain.value=n,s.connect(r),r.connect(xc)}}function Ir(i){if(!wt)return;let t=wo||Eo||So,e=wt.currentTime,n=t||!yc?0:.5,s=t||!gc?0:.85;ke.gain.cancelScheduledValues(e),kt.gain.cancelScheduledValues(e),i?(ke.gain.value=n,kt.gain.value=s):(ke.gain.setTargetAtTime(n,e,.08),kt.gain.setTargetAtTime(s,e,.03))}function up(i,t,e,n,s,r=.05){i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.setValueAtTime(n,t+Math.max(e,s-r)),i.gain.exponentialRampToValueAtTime(1e-4,t+s)}function Yt(i,{type:t="sine",f:e=440,f1:n=null,t:s=0,dur:r=.15,vol:o=.3,a=.005,curve:c="exp",detune:l=0,lp:h=null,q:u=1,vib:d=0,vibF:f=6,decay:p=!0,pan:_=0,rel:g=.05}){let m=wt.createOscillator(),x=wt.createGain();m.type=t,m.frequency.setValueAtTime(e,s),l&&(m.detune.value=l),n!=null&&(c==="exp"?m.frequency.exponentialRampToValueAtTime(Math.max(20,n),s+r):m.frequency.linearRampToValueAtTime(n,s+r));let b=m;if(h){let M=wt.createBiquadFilter();M.type="lowpass",M.frequency.value=h,M.Q.value=u,m.connect(M),b=M}if(d){let M=wt.createOscillator(),I=wt.createGain();M.frequency.value=f,I.gain.value=d,M.connect(I),I.connect(m.frequency),M.start(s),M.stop(s+r+.05)}b.connect(x),As(x,i,_),p?(x.gain.setValueAtTime(1e-4,s),x.gain.linearRampToValueAtTime(o,s+a),x.gain.exponentialRampToValueAtTime(1e-4,s+r)):up(x,s,a,o,r,g),m.start(s),m.stop(s+r+.05)}function Pe(i,{t=0,dur:e=.1,vol:n=.3,type:s="bandpass",f:r=1e3,f1:o=null,q:a=1,a:c=.002}){let l=wt.createBufferSource();l.buffer=mc,l.loop=!0;let h=wt.createBiquadFilter();h.type=s,h.frequency.setValueAtTime(r,t),o&&h.frequency.exponentialRampToValueAtTime(o,t+e),h.Q.value=a;let u=wt.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(n,t+c),u.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(h),h.connect(u),u.connect(i),l.start(t,Math.random()*.5),l.stop(t+e+.05)}var lc={},mu={eatJunk(i,t=0){let e=Math.pow(2,t/12);Pe(kt,{t:i,dur:.06,vol:.35,f:900,q:1.5}),Yt(kt,{type:"square",f:260*e,f1:130*e,t:i,dur:.09,vol:.12,lp:1400}),Pe(kt,{t:i+.085,dur:.05,vol:.25,f:1300,q:2}),Yt(kt,{type:"sine",f:520*e,f1:700*e,t:i+.08,dur:.07,vol:.12})},eatVeg(i,t=0){let e=Math.pow(2,t/12);Pe(kt,{t:i,dur:.04,vol:.3,type:"highpass",f:3e3}),Pe(kt,{t:i+.045,dur:.04,vol:.25,type:"highpass",f:4e3}),Yt(kt,{type:"sine",f:880*e,f1:1400*e,t:i,dur:.1,vol:.12})},coin(i,t=0){let e=Math.pow(2,Math.min(t,14)/12);Yt(kt,{type:"triangle",f:988*e,t:i,dur:.07,vol:.18}),Yt(kt,{type:"triangle",f:1319*e,t:i+.055,dur:.16,vol:.18})},gateGood(i){Yt(kt,{type:"sine",f:380,f1:1300,t:i,dur:.22,vol:.2}),[0,4,7,12].forEach((t,e)=>Yt(kt,{type:"triangle",f:rn(72+t),t:i+.05+e*.05,dur:.18,vol:.12})),Pe(kt,{t:i,dur:.25,vol:.12,f:600,f1:3e3,q:.8})},gateBad(i){Yt(kt,{type:"sawtooth",f:520,f1:160,t:i,dur:.35,vol:.14,lp:1200}),Yt(kt,{type:"square",f:260,f1:90,t:i+.04,dur:.3,vol:.06,lp:900})},gateMystery(i){[0,3,6,9,12,15].forEach((t,e)=>Yt(kt,{type:"triangle",f:rn(67+t),t:i+e*.035,dur:.12,vol:.1}))},smash(i){Pe(kt,{t:i,dur:.45,vol:.55,type:"lowpass",f:2400,f1:200}),Yt(kt,{type:"sine",f:120,f1:38,t:i,dur:.35,vol:.6});for(let t=0;t<4;t++)Pe(kt,{t:i+.04+t*.045,dur:.05,vol:.18,f:1800+t*500,q:3})},bonk(i){Yt(kt,{type:"sine",f:330,f1:90,t:i,dur:.32,vol:.4,vib:30,vibF:18}),Pe(kt,{t:i,dur:.12,vol:.3,type:"lowpass",f:700})},squeeze(i){Yt(kt,{type:"sine",f:700,f1:1500,t:i,dur:.18,vol:.18,vib:80,vibF:30,curve:"lin"}),Yt(kt,{type:"sine",f:1500,f1:650,t:i+.18,dur:.2,vol:.16,vib:80,vibF:30,curve:"lin"})},whoosh(i){Pe(kt,{t:i,dur:.35,vol:.25,f:400,f1:2400,q:1.2,a:.08})},jump(i){Yt(kt,{type:"square",f:240,f1:760,t:i,dur:.18,vol:.1,lp:2400}),Pe(kt,{t:i,dur:.2,vol:.15,f:800,f1:3e3,q:1})},land(i){Pe(kt,{t:i,dur:.18,vol:.35,type:"lowpass",f:500}),Yt(kt,{type:"sine",f:140,f1:50,t:i,dur:.18,vol:.35})},power(i){[0,4,7,12,16,19,24].forEach((t,e)=>Yt(kt,{type:"square",f:rn(64+t),t:i+e*.045,dur:.12,vol:.07,lp:3200}))},fever(i){Yt(kt,{type:"sawtooth",f:200,f1:1600,t:i,dur:.9,vol:.12,lp:3e3,curve:"exp"}),Pe(kt,{t:i,dur:.9,vol:.18,f:300,f1:6e3,q:1.5,a:.5}),[0,7,12,19,24].forEach((t,e)=>Yt(kt,{type:"triangle",f:rn(72+t),t:i+.7+e*.05,dur:.3,vol:.12}))},tick(i,t=0){Yt(kt,{type:"square",f:1800*Math.pow(2,t/12),t:i,dur:.025,vol:.06,lp:5e3})},multi(i,t=0){let e=Math.pow(2,t/12);Yt(kt,{type:"triangle",f:523*e,t:i,dur:.12,vol:.18}),Yt(kt,{type:"square",f:1046*e,t:i,dur:.08,vol:.05,lp:3e3})},win(i){[60,64,67,72,76,79,84].forEach((e,n)=>Yt(kt,{type:"square",f:rn(e),t:i+n*.07,dur:.16,vol:.07,lp:3500})),[72,76,79,84].forEach(e=>Yt(kt,{type:"triangle",f:rn(e),t:i+.5,dur:.9,vol:.1,decay:!1})),Pe(kt,{t:i+.5,dur:.8,vol:.12,type:"highpass",f:6e3})},lose(i){[67,66,65].forEach((t,e)=>Yt(kt,{type:"sawtooth",f:rn(t-12),t:i+e*.28,dur:.26,vol:.12,lp:1100,decay:!1})),Yt(kt,{type:"sawtooth",f:rn(52),f1:rn(50),t:i+.84,dur:.7,vol:.12,lp:900,vib:6,vibF:5,decay:!1})},click(i){Yt(kt,{type:"sine",f:520,f1:980,t:i,dur:.06,vol:.22})},back(i){Yt(kt,{type:"sine",f:760,f1:420,t:i,dur:.07,vol:.18})},buy(i){Yt(kt,{type:"triangle",f:1568,t:i,dur:.1,vol:.18}),Yt(kt,{type:"triangle",f:2093,t:i+.08,dur:.3,vol:.18}),Pe(kt,{t:i+.05,dur:.35,vol:.1,type:"highpass",f:7e3})},stamp(i){Yt(kt,{type:"sine",f:160,f1:45,t:i,dur:.3,vol:.55}),Pe(kt,{t:i,dur:.15,vol:.4,f:1500,q:.7})},tap(i,t=0){Yt(kt,{type:"sine",f:180*Math.pow(2,t/12),f1:60,t:i,dur:.14,vol:.45}),Pe(kt,{t:i,dur:.07,vol:.25,f:1200,q:1})},splash(i){Pe(kt,{t:i,dur:.9,vol:.45,type:"lowpass",f:3e3,f1:300,a:.01}),Pe(kt,{t:i+.05,dur:.6,vol:.2,type:"highpass",f:3e3})},gift(i){Pe(kt,{t:i,dur:.4,vol:.2,f:500,f1:5e3,q:1}),[0,4,7,11,14,19,24].forEach((t,e)=>Yt(kt,{type:"triangle",f:rn(76+t),t:i+.25+e*.05,dur:.25,vol:.12}))},star(i,t=0){Yt(kt,{type:"triangle",f:rn(79+t*4),t:i,dur:.35,vol:.2}),Yt(kt,{type:"sine",f:rn(91+t*4),t:i+.02,dur:.3,vol:.08})},pop(i){Yt(kt,{type:"sine",f:300,f1:1200,t:i,dur:.05,vol:.25})},sweat(i){Yt(kt,{type:"sine",f:1200,f1:600,t:i,dur:.05,vol:.06})},burp(i){Yt(kt,{type:"sawtooth",f:110,f1:80,t:i,dur:.35,vol:.2,lp:500,vib:20,vibF:25})}},fp={menu:{bpm:92,chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],roots:[41,40,38,36],style:"chill"},run:{bpm:120,chords:[[60,64,67,72],[59,62,67,71],[57,60,64,69],[57,60,65,69]],roots:[48,47,45,41],style:"run"},boss:{bpm:136,chords:[[57,60,64],[53,57,60],[55,59,62],[52,56,59]],roots:[45,41,43,40],style:"boss"}},dp=[[0,76,2],[2,79,2],[4,81,1],[5,79,1],[6,76,2],[10,74,1],[11,76,1],[12,79,3],[16,79,2],[18,81,1],[19,79,1],[20,74,2],[24,71,2],[26,74,2],[28,79,4],[32,81,2],[34,84,2],[36,83,1],[37,81,1],[38,79,2],[42,76,1],[43,79,1],[44,81,3],[48,77,2],[50,76,1],[51,74,1],[52,72,2],[56,74,2],[58,76,2],[60,72,4]],pp=[[0,72,1],[1,74,1],[2,76,2],[4,79,2],[6,76,1],[7,74,1],[8,72,4],[16,71,1],[17,72,1],[18,74,2],[20,79,2],[22,77,2],[24,74,4],[32,72,1],[33,74,1],[34,76,2],[36,81,2],[38,79,2],[40,76,4],[48,77,2],[50,76,2],[52,74,2],[54,72,2],[56,71,2],[58,72,4]],gu=[0,0,12,0,3,0,7,0,0,0,12,0,5,3,7,10],Se=null;function bo(i,t=1){let e=wt.createOscillator(),n=wt.createGain();e.type="sine",e.frequency.setValueAtTime(165,i),e.frequency.exponentialRampToValueAtTime(44,i+.12),n.gain.setValueAtTime(1e-4,i),n.gain.linearRampToValueAtTime(.95*t,i+.003),n.gain.exponentialRampToValueAtTime(1e-4,i+.34),e.connect(n),As(n,ke),e.start(i),e.stop(i+.4),Pe(ke,{t:i,dur:.015,vol:.25*t,type:"highpass",f:2500})}function xu(i,t=1){Pe(ke,{t:i,dur:.16,vol:.3*t,f:1900,q:.8}),Pe(ke,{t:i+.008,dur:.09,vol:.18*t,type:"highpass",f:5e3}),Yt(ke,{type:"triangle",f:230,f1:150,t:i,dur:.09,vol:.22*t})}function hc(i,t=1){for(let e=0;e<3;e++)Pe(ke,{t:i+e*.011,dur:.05+(e===2?.1:0),vol:.26*t,f:1300,q:1.1})}function yu(i,t=1,e=!1){Pe(ke,{t:i,dur:e?.14:.03,vol:.12*t,type:"highpass",f:8e3})}function vu(i,t=1){Pe(ke,{t:i,dur:.06,vol:.07*t,type:"bandpass",f:6500,q:1.5,a:.02})}function uc(i,t,e,n=1){let s=rn(t);Yt(ke,{type:"sine",f:s,t:i,dur:e,vol:.38*n,a:.006,decay:!1,rel:.04});let r=wt.createOscillator(),o=wt.createBiquadFilter(),a=wt.createGain();r.type="sawtooth",r.frequency.value=s,o.type="lowpass",o.Q.value=3,o.frequency.setValueAtTime(900,i),o.frequency.exponentialRampToValueAtTime(220,i+Math.min(.25,e)),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.09*n,i+.005),a.gain.exponentialRampToValueAtTime(1e-4,i+e),r.connect(o),o.connect(a),As(a,ke),r.start(i),r.stop(i+e+.05)}function _u(i,t,e=1,n=0){let s=rn(t),r=wt.createBiquadFilter(),o=wt.createGain();r.type="lowpass",r.Q.value=2.5,r.frequency.setValueAtTime(5200,i),r.frequency.exponentialRampToValueAtTime(650,i+.22);for(let a of[-7,7]){let c=wt.createOscillator();c.type="sawtooth",c.frequency.value=s,c.detune.value=a,c.connect(r),c.start(i),c.stop(i+.5)}o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(.06*e,i+.004),o.gain.exponentialRampToValueAtTime(1e-4,i+.42),r.connect(o),As(o,ke,n,.25)}function fc(i,t,e=1,n=0){let s=rn(t);Yt(ke,{type:"sine",f:s,t:i,dur:.55,vol:.13*e,pan:n}),Yt(ke,{type:"sine",f:s*4,t:i,dur:.07,vol:.05*e,pan:n}),Yt(ke,{type:"sine",f:s*9.2,t:i,dur:.02,vol:.02*e,pan:n})}function dc(i,t,e,n=1){let s=rn(t),r=wt.createOscillator(),o=wt.createOscillator(),a=wt.createGain(),c=wt.createGain();r.type="sine",o.type="sine",r.frequency.value=s,o.frequency.value=s*3.5,a.gain.setValueAtTime(s*2.2,i),a.gain.exponentialRampToValueAtTime(s*.15,i+.35),o.connect(a),a.connect(r.frequency);let l=Math.max(.35,e+.25);c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(.11*n,i+.004),c.gain.exponentialRampToValueAtTime(.03*n,i+Math.min(e,.3)+.05),c.gain.exponentialRampToValueAtTime(1e-4,i+l),r.connect(c),As(c,ke,0,.45),r.start(i),o.start(i),r.stop(i+l+.05),o.stop(i+l+.05),Yt(ke,{type:"square",f:s/2,t:i,dur:e*.9,vol:.018*n,lp:1800,a:.01,decay:!1})}function pc(i,t,e,n=1){let s=wt.createBiquadFilter();s.type="lowpass",s.frequency.value=1300,s.Q.value=.6;let r=wt.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(.028*n,i+.35),r.gain.setValueAtTime(.028*n,i+e-.3),r.gain.linearRampToValueAtTime(1e-4,i+e+.25),s.connect(r),As(r,ke),t.forEach((o,a)=>{for(let c of[-11,9]){let l=wt.createOscillator();l.type="sawtooth",l.frequency.value=rn(o),l.detune.value=c+a,l.connect(s),l.start(i),l.stop(i+e+.3)}})}function mp(){if(!Se||!wt)return;let i=fp[Se.track],t=60/i.bpm/4/Se.rate;Se.next<wt.currentTime-.1&&(Se.next=wt.currentTime+.02);let e=!yc||wo||Eo||So;for(;Se.next<wt.currentTime+.16;){if(e){Se.step++,Se.next+=t;continue}let n=Se.next,s=Se.step%64,r=Math.floor(s/16),o=s%16,a=Math.floor(Se.step/64),c=i.chords[r],l=i.roots[r],h=o%2===1?t*.1:0,u=n+h,d=t*16;if(i.style==="run"){if(o===0&&pc(u,c.map(p=>p-12),d,Se.fever?1.2:1),o%4===0&&bo(u),(o===4||o===12)&&(xu(u,.9),hc(u,.6)),o%2===1&&yu(u,o%4===3?.9:.55,o===14),vu(u,o%2?.6:1),[0,3,6,8,11,14].includes(o)&&uc(u,l+(o===6||o===14?7:o===8?12:0)-12,t*1.7),[2,6,10,14].includes(o)&&c.slice(0,3).forEach((p,_)=>_u(u,p,.7,(_-1)*.35)),a%4===1||a%4===2||Se.fever){let p=a%4===2?pp:dp;for(let _ of p)_[0]===s&&dc(u,_[1],_[2]*t,Se.fever?1.15:1)}else o%2===0&&fc(u,c[o/2%c.length]+12,.7,o%4?.3:-.3);Se.fever&&o%2===1&&fc(u,c[(o>>1)%c.length]+24,.5,.4),o===15&&r===3&&Pe(ke,{t:u-t*3,dur:t*3.5,vol:.06,f:500,f1:7e3,q:1,a:t*3})}else if(i.style==="chill"){o===0&&pc(u,c,d,1.1),o===0&&bo(u,.45),o===10&&bo(u,.3),o===8&&hc(u,.25),o%2===0&&vu(u,o%4?.5:.8),[0,6,10].includes(o)&&uc(u,l-12,t*3,.65);let f=[0,1,2,3,2,1,3,2];o%2===0&&fc(u,c[f[o/2%8]]+12,.75,o/2%2?.35:-.35),a%2===1&&(o===0||o===6||o===12)&&dc(u,c[3]+24-(o===6?3:0),t*2,.45)}else i.style==="boss"&&(o===0&&pc(u,c,d,.9),o%4===0&&bo(u,1),(o===4||o===12)&&(xu(u,1),hc(u,.7)),yu(u,o%2?.7:.4),uc(u,l+gu[o]-12,t*.9,.95),o%4===2&&_u(u,c[(o>>2)%3]+12,.8,o%8===2?-.4:.4),a%2===1&&[0,3,6,8,12].includes(o)&&dc(u,l+24+gu[(o+4)%16],t*2,.6));Se.step++,Se.next+=t}}var J={unlock(){let i=hp();i&&i.state!=="running"&&!So&&i.resume().catch(()=>{})},get ready(){return!!wt},setPrefs(i,t,e=!0){yc=i,gc=t,pu=e,Ir()},setPlatformMute(i){wo=!!i,Ir()},setAdMute(i){Eo=!!i,Ir()},setHidden(i){So=i,wt&&(i?wt.suspend().catch(()=>{}):wt.resume().catch(()=>{}),Ir(!0))},play(i,t=0,e=0){if(!wt||!mu[i]||!gc||wo||Eo||wt.state!=="running")return;let n=wt.currentTime;lc[i]&&n-lc[i]<.025&&!e||(lc[i]=n,mu[i](n+.005+e,t))},music(i){if(!wt){this._pending=i;return}Se&&Se.track===i||(Se?(Se.track=i,Se.step=0,Se.next=Math.max(Se.next,wt.currentTime+.05)):(Se={track:i,step:0,next:wt.currentTime+.05,rate:1,fever:!1},this._timer=setInterval(mp,30)))},startPending(){if(this._pending&&wt){let i=this._pending;this._pending=null,this.music(i)}},setFever(i){Se&&(Se.fever=i,Se.rate=i?1.08:1)},vibrate(i){if(pu)try{navigator.vibrate&&navigator.vibrate(i)}catch{}}};var Mh="170";var gp=0,Mu=1,xp=2;var zf=1,bh=2,vi=3,si=0,We=1,on=2,zi=0,$s=1,bu=2,wu=3,Eu=4,yp=5,cs=100,vp=101,_p=102,Mp=103,bp=104,wp=200,Ep=201,Sp=202,Tp=203,tl=204,el=205,Ap=206,Rp=207,Cp=208,Ip=209,Pp=210,Lp=211,Dp=212,Up=213,kp=214,nl=0,il=1,sl=2,Ks=3,rl=4,ol=5,al=6,cl=7,Vf=0,Np=1,Fp=2,Vi=0,Op=1,Bp=2,Hp=3,zp=4,Vp=5,Gp=6,co=7,Su="attached",Wp="detached",Gf=300,Js=301,js=302,ll=303,hl=304,Ia=306,ri=1e3,Mi=1001,ul=1002,dn=1003,Xp=1004;var To=1005;var ii=1006,vc=1007;var us=1008;var Ei=1009,Wf=1010,Xf=1011,Xr=1012,wh=1013,fs=1014,Yn=1015,qi=1016,Eh=1017,Sh=1018,Qs=1020,$f=35902,qf=1021,Yf=1022,kn=1023,Zf=1024,Kf=1025,qs=1026,tr=1027,Pa=1028,Th=1029,Jf=1030,Ah=1031;var Rh=1033,ea=33776,na=33777,ia=33778,sa=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,yl=37496,vl=37808,_l=37809,Ml=37810,bl=37811,wl=37812,El=37813,Sl=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Ll=37821,ra=36492,Dl=36494,Ul=36495,jf=36283,kl=36284,Nl=36285,Fl=36286;var oa=2300,Ol=2301,_c=2302,Tu=2400,Au=2401,Ru=2402;var $p=3200,qp=3201;var Qf=0,Yp=1,Hi="",Ne="srgb",ur="srgb-linear",La="linear",Te="srgb";var Rs=7680;var Cu=519,Zp=512,Kp=513,Jp=514,td=515,jp=516,Qp=517,t0=518,e0=519,Iu=35044,ed=35048;var Pu="300 es",bi=2e3,aa=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,Hr=Math.PI/180,$r=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function Ch(i,t){return(i%t+t)%t}function n0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function i0(i,t,e){return i!==t?(e-i)/(t-i):0}function zr(i,t,e){return(1-e)*i+e*t}function s0(i,t,e,n){return zr(i,t,1-Math.exp(-e*n))}function r0(i,t=1){return t-Math.abs(Ch(i,t*2)-t)}function o0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function a0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function c0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function l0(i,t){return i+Math.random()*(t-i)}function h0(i){return i*(.5-Math.random())}function u0(i){i!==void 0&&(Lu=i);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function f0(i){return i*Hr}function d0(i){return i*$r}function p0(i){return(i&i-1)===0&&i!==0}function m0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function g0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function x0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lo={DEG2RAD:Hr,RAD2DEG:$r,generateUUID:Yi,clamp:Qe,euclideanModulo:Ch,mapLinear:n0,inverseLerp:i0,lerp:zr,damp:s0,pingpong:r0,smoothstep:o0,smootherstep:a0,randInt:c0,randFloat:l0,randFloatSpread:h0,seededRandom:u0,degToRad:f0,radToDeg:d0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:g0,setQuaternionFromProperEuler:x0,normalize:xn,denormalize:Gs},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],x=s[1],b=s[4],M=s[7],I=s[2],R=s[5],w=s[8];return r[0]=o*_+a*x+c*I,r[3]=o*g+a*b+c*R,r[6]=o*m+a*M+c*w,r[1]=l*_+h*x+u*I,r[4]=l*g+h*b+u*R,r[7]=l*m+h*M+u*w,r[2]=d*_+f*x+p*I,r[5]=d*g+f*b+p*R,r[8]=d*m+f*M+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new te;function nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y0(){let i=ca("canvas");return i.style.display="block",i}var Du={};function Or(i){i in Du||(Du[i]=!0,console.warn(i))}function v0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function M0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?La:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uu=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],Nu=[.3127,.329],Fu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[ur]:{primaries:Uu,whitePoint:Nu,transfer:La,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Uu,whitePoint:Nu,transfer:Te,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});var Cs,Bl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=ca("canvas")),Cs.width=t.width,Cs.height=t.height;let n=Cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b0=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bc(s[o].image)):r.push(bc(s[o]))}else r=bc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,bn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=ii,o=us,a=kn,c=Ei,l=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Yi(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Gf;bn.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,M=(f+1)/2,I=(m+1)/2,R=(h+d)/4,w=(u+_)/4,T=(p+g)/4;return b>M&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=w/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=T/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=w/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==p){let g=1-a,m=c*d+l*f+h*p+u*_,x=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let I=Math.sqrt(b),R=Math.atan2(I,m*x);g=Math.sin(g*R)/I,a=Math.sin(a*R)/I}let M=a*x;if(c=c*g+d*M,l=l*g+f*M,h=h*g+p*M,u=u*g+_*M,g===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new P,Bu=new Ve,oi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),Ro.subVectors(this.max,Pr),Is.subVectors(t.a,Pr),Ps.subVectors(t.b,Pr),Ls.subVectors(t.c,Pr),Ui.subVectors(Ps,Is),ki.subVectors(Ls,Ps),es.subVectors(Is,Ls);let e=[0,-Ui.z,Ui.y,0,-ki.z,ki.y,0,-es.z,es.y,Ui.z,0,-Ui.x,ki.z,0,-ki.x,es.z,0,-es.x,-Ui.y,Ui.x,0,-ki.y,ki.x,0,-es.y,es.x,0];return!Ec(e,Is,Ps,Ls,Ro)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,Is,Ps,Ls,Ro))?!1:(Co.crossVectors(Ui,ki),e=[Co.x,Co.y,Co.z],Ec(e,Is,Ps,Ls,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pi=[new P,new P,new P,new P,new P,new P,new P,new P],Xn=new P,Ao=new oi,Is=new P,Ps=new P,Ls=new P,Ui=new P,ki=new P,es=new P,Pr=new P,Ro=new P,Co=new P,ns=new P;function Ec(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var E0=new oi,Lr=new P,Sc=new P,ai=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):E0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Sc)),this.expandByPoint(Lr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new P,Tc=new P,Io=new P,Ni=new P,Ac=new P,Po=new P,Rc=new P,qr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Ni.dot(this.direction),c=-Ni.dot(Io),l=Ni.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(Io,d),f}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){Ac.subVectors(e,t),Po.subVectors(n,t),Rc.crossVectors(Ac,Po);let o=this.direction.dot(Rc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let c=a*this.direction.dot(Po.crossVectors(Ni,Po));if(c<0)return null;let l=a*this.direction.dot(Ac.cross(Ni));if(l<0||c+l>o)return null;let h=-a*Ni.dot(Rc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,p,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,p,_,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,_=l*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S0,t,T0)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Fi.crossVectors(n,Tn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Fi.crossVectors(n,Tn)),Fi.normalize(),Lo.crossVectors(Tn,Fi),s[0]=Fi.x,s[4]=Lo.x,s[8]=Tn.x,s[1]=Fi.y,s[5]=Lo.y,s[9]=Tn.y,s[2]=Fi.z,s[6]=Lo.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],x=n[3],b=n[7],M=n[11],I=n[15],R=s[0],w=s[4],T=s[8],y=s[12],v=s[1],S=s[5],D=s[9],U=s[13],k=s[2],X=s[6],H=s[10],Q=s[14],z=s[3],Y=s[7],j=s[11],pt=s[15];return r[0]=o*R+a*v+c*k+l*z,r[4]=o*w+a*S+c*X+l*Y,r[8]=o*T+a*D+c*H+l*j,r[12]=o*y+a*U+c*Q+l*pt,r[1]=h*R+u*v+d*k+f*z,r[5]=h*w+u*S+d*X+f*Y,r[9]=h*T+u*D+d*H+f*j,r[13]=h*y+u*U+d*Q+f*pt,r[2]=p*R+_*v+g*k+m*z,r[6]=p*w+_*S+g*X+m*Y,r[10]=p*T+_*D+g*H+m*j,r[14]=p*y+_*U+g*Q+m*pt,r[3]=x*R+b*v+M*k+I*z,r[7]=x*w+b*S+M*X+I*Y,r[11]=x*T+b*D+M*H+I*j,r[15]=x*y+b*U+M*Q+I*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],x=u*g*l-_*d*l+_*c*f-a*g*f-u*c*m+a*d*m,b=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,M=h*_*l-p*u*l+p*a*f-o*_*f-h*a*m+o*u*m,I=p*u*c-h*_*c-p*a*d+o*_*d+h*a*g-o*u*g,R=e*x+n*b+s*M+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return t[0]=x*w,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*m-n*d*m)*w,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*m+n*c*m)*w,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*w,t[4]=b*w,t[5]=(h*g*r-p*d*r+p*s*f-e*g*f-h*s*m+e*d*m)*w,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*w,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*w,t[8]=M*w,t[9]=(p*u*r-h*_*r-p*n*f+e*_*f+h*n*m-e*u*m)*w,t[10]=(o*_*r-p*a*r+p*n*l-e*_*l-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*w,t[12]=I*w,t[13]=(h*_*s-p*u*s+p*n*d-e*_*d-h*n*g+e*u*g)*w,t[14]=(p*a*s-o*_*s-p*n*c+e*_*c+o*n*g-e*a*g)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,x=c*l,b=c*h,M=c*u,I=n.x,R=n.y,w=n.z;return s[0]=(1-(_+m))*I,s[1]=(f+M)*I,s[2]=(p-b)*I,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(d+m))*R,s[6]=(g+x)*R,s[7]=0,s[8]=(p+b)*w,s[9]=(g-x)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let l=1/r,h=1/o,u=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=bi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,p;if(a===bi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===aa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,p,_;if(a===bi)p=(o+r)*u,_=-2*u;else if(a===aa)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new P,$n=new Zt,S0=new P(0,0,0),T0=new P(1,1,1),Fi=new P,Lo=new P,Tn=new P,Hu=new Zt,zu=new Ve,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,Vu=new P,Us=new Ve,gi=new Zt,Do=new P,Dr=new P,R0=new P,C0=new Ve,Gu=new P(1,0,0),Wu=new P(0,1,0),Xu=new P(0,0,1),$u={type:"added"},I0={type:"removed"},ks={type:"childadded",child:null},Cc={type:"childremoved",child:null},an=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Xe,n=new Ve,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new te}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Dr,Do,this.up):gi.lookAt(Do,Dr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(gi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($u),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($u),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new P(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new P,xi=new P,Ic=new P,yi=new P,Ns=new P,Fs=new P,qu=new P,Pc=new P,Lc=new P,Dc=new P,Uc=new xe,kc=new xe,Nc=new xe,ls=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),xi.subVectors(n,e),Ic.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(xi),c=qn.dot(Ic),l=xi.dot(xi),h=xi.dot(Ic),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Uc.setScalar(0),kc.setScalar(0),Nc.setScalar(0),Uc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Nc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(kc,r.y),o.addScaledVector(Nc,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),xi.subVectors(t,e),qn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),qn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Fs.subVectors(r,n),Pc.subVectors(t,n);let c=Ns.dot(Pc),l=Fs.dot(Pc);if(c<=0&&l<=0)return e.copy(n);Lc.subVectors(t,s);let h=Ns.dot(Lc),u=Fs.dot(Lc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ns,o);Dc.subVectors(t,r);let f=Ns.dot(Dc),p=Fs.dot(Dc);if(p>=0&&f<=p)return e.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Fs,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return qu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(qu,a);let m=1/(g+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Ch(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fc(o,r,t+1/3),this.g=Fc(o,r,t),this.b=Fc(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return de.fromWorkingColorSpace(fn.copy(this),t),Math.round(Qe(fn.r*255,0,255))*65536+Math.round(Qe(fn.g*255,0,255))*256+Math.round(Qe(fn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ne){de.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Uo);let n=zr(Oi.h,Uo.h,e),s=zr(Oi.s,Uo.s,e),r=zr(Oi.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ut;ut.NAMES=id;var P0=0,Xi=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Yi(),this.name="",this.blending=$s,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=el,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pe=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new P,ko=new ft,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Iu&&(t.usage=this.usage),t}};var er=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},L0=0,Un=new Zt,Oc=new an,Os=new P,An=new oi,Ur=new oi,je=new P,_e=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?fa:er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Oc.lookAt(t),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(An.min,Ur.min),An.expandByPoint(je),je.addVectors(An.max,Ur.max),An.expandByPoint(je)):(An.expandByPoint(Ur.min),An.expandByPoint(Ur.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),je.add(Os)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new P,c[T]=new P;let l=new P,h=new P,u=new P,d=new ft,f=new ft,p=new ft,_=new P,g=new P;function m(T,y,v){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,y),p.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let S=1/(f.x*p.y-p.x*f.y);isFinite(S)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(S),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(S),a[T].add(_),a[y].add(_),a[v].add(_),c[T].add(g),c[y].add(g),c[v].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,y=x.length;T<y;++T){let v=x[T],S=v.start,D=v.count;for(let U=S,k=S+D;U<k;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new P,M=new P,I=new P,R=new P;function w(T){I.fromBufferAttribute(s,T),R.copy(I);let y=a[T];b.copy(y),b.sub(I.multiplyScalar(I.dot(y))).normalize(),M.crossVectors(R,y);let S=M.dot(c[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,S)}for(let T=0,y=x.length;T<y;++T){let v=x[T],S=v.start,D=v.count;for(let U=S,k=S+D;U<k;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new we(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yu=new Zt,is=new qr,No=new ai,Zu=new P,Fo=new P,Oo=new P,Bo=new P,Bc=new P,Ho=new P,Ku=new P,zo=new P,it=class extends an{constructor(t=new _e,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Bc.fromBufferAttribute(u,t),o?Ho.addScaledVector(Bc,h):Ho.addScaledVector(Bc.sub(e),h))}e.add(Ho)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(No.containsPoint(is.origin)===!1&&(is.intersectSphere(No,Zu)===null||is.origin.distanceToSquared(Zu)>(t.far-t.near)**2))&&(Yu.copy(r).invert(),is.copy(t.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,I=b;M<I;M+=3){let R=a.getX(M),w=a.getX(M+1),T=a.getX(M+2);s=Vo(this,m,t,n,l,h,u,R,w,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);s=Vo(this,o,t,n,l,h,u,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,I=b;M<I;M+=3){let R=M,w=M+1,T=M+2;s=Vo(this,m,t,n,l,h,u,R,w,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=g,b=g+1,M=g+2;s=Vo(this,o,t,n,l,h,u,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function D0(i,t,e,n,s,r,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===si,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(zo);return l<e.near||l>e.far?null:{distance:l,point:zo.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Fo),i.getVertexPosition(c,Oo),i.getVertexPosition(l,Bo);let h=D0(i,t,e,n,Fo,Oo,Bo,Ku);if(h){let u=new P;ls.getBarycoord(Ku,Fo,Oo,Bo,u),s&&(h.uv=ls.getInterpolatedAttribute(s,a,c,l,u,new ft)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,c,l,u,new ft)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};ls.getNormal(Fo,Oo,Bo,d.normal),h.face=d,h.barycoord=u}return h}var re=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function p(_,g,m,x,b,M,I,R,w,T,y){let v=M/w,S=I/T,D=M/2,U=I/2,k=R/2,X=w+1,H=T+1,Q=0,z=0,Y=new P;for(let j=0;j<H;j++){let pt=j*S-U;for(let Nt=0;Nt<X;Nt++){let $t=Nt*v-D;Y[_]=$t*x,Y[g]=pt*b,Y[m]=k,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[m]=R>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Nt/w),u.push(1-j/T),Q+=1}}for(let j=0;j<T;j++)for(let pt=0;pt<w;pt++){let Nt=d+pt+X*j,$t=d+pt+X*(j+1),$=d+(pt+1)+X*(j+1),ot=d+(pt+1)+X*j;c.push(Nt,$t,ot),c.push($t,$,ot),z+=6}a.addGroup(f,z,y),f+=z,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function U0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var k0={clone:nr,merge:yn},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=U0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},da=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new P,Ju=new ft,ju=new ft,tn=class extends da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,ju),e.subVectors(ju,Ju)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,Hs=1,Vl=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Bs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new tn(Bs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new tn(Bs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new tn(Bs,Hs,t,e);a.layers=this.layers,this.add(a);let c=new tn(Bs,Hs,t,e);c.layers=this.layers,this.add(c);let l=new tn(Bs,Hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pa=class extends bn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gl=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:zi});r.uniforms.tEquirect.value=e;let o=new it(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=ii),new Vl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hc=new P,O0=new P,B0=new te,_i=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hc.subVectors(n,e).cross(O0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||B0.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new ai,Go=new P,Yr=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],_=s[10],g=s[11],m=s[12],x=s[13],b=s[14],M=s[15];if(n[0].setComponents(c-r,d-l,g-f,M-m).normalize(),n[1].setComponents(c+r,d+l,g+f,M+m).normalize(),n[2].setComponents(c+o,d+h,g+p,M+x).normalize(),n[3].setComponents(c-o,d-h,g-p,M-x).normalize(),n[4].setComponents(c-a,d-u,g-_,M-b).normalize(),e===bi)n[5].setComponents(c+a,d+u,g+_,M+b).normalize();else if(e===aa)n[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var $e=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let x=m*d-o;for(let b=0;b<l;b++){let M=b*u-r;p.push(M,-x,0),_.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let b=x+l*m,M=x+l*(m+1),I=x+1+l*(m+1),R=x+1+l*m;f.push(b,M,R),f.push(M,I,R)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`struct PhysicalMaterial {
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
}`,Hm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,dx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:z0,alphahash_pars_fragment:V0,alphamap_fragment:G0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:$0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:K0,begin_vertex:J0,beginnormal_vertex:j0,bsdfs:Q0,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:cm,color_vertex:lm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:ym,envmap_fragment:vm,envmap_common_pars_fragment:_m,envmap_pars_fragment:Mm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:wm,fog_vertex:Em,fog_pars_vertex:Sm,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Um,lights_toon_pars_fragment:km,lights_phong_fragment:Nm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:Hm,lights_fragment_maps:zm,lights_fragment_end:Vm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:$m,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Km,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:cg,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:yg,dithering_pars_fragment:vg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:wg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Sg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Ig,specularmap_pars_fragment:Pg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ug,transmission_pars_fragment:kg,uv_pars_fragment:Ng,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:Hg,background_frag:zg,backgroundCube_vert:Vg,backgroundCube_frag:Gg,cube_vert:Wg,cube_frag:Xg,depth_vert:$g,depth_frag:qg,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:Kg,equirect_frag:Jg,linedashed_vert:jg,linedashed_frag:Qg,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:cx,meshphong_frag:lx,meshphysical_vert:hx,meshphysical_frag:ux,meshtoon_vert:fx,meshtoon_frag:dx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:yx,sprite_frag:vx},_t={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ni={basic:{uniforms:yn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:yn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ut(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:yn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:yn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:yn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ut(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:yn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:yn([_t.points,_t.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:yn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:yn([_t.common,_t.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:yn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:yn([_t.sprite,_t.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:yn([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:yn([_t.lights,_t.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ni.physical={uniforms:yn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Wo={r:0,b:0,g:0},rs=new Xe,_x=new Zt;function Mx(i,t,e,n,s,r,o){let a=new ut(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?e:t).get(b)),b}function _(x){let b=!1,M=p(x);M===null?m(a,c):M&&M.isColor&&(m(M,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,b){let M=p(b);M&&(M.isCubeTexture||M.mapping===Ia)?(h===void 0&&(h=new it(new re(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:nr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rs.copy(b.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(rs)),h.material.toneMapped=de.getTransfer(M.colorSpace)!==Te,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new it(new $e(2,2),new en({name:"BackgroundMaterial",uniforms:nr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=de.getTransfer(M.colorSpace)!==Te,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(Wo,sd(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:_,addToRenderList:g}}function bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,S,D,U,k){let X=!1,H=u(U,D,S);r!==H&&(r=H,l(r.object)),X=f(v,U,D,k),X&&p(v,U,D,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(v,S,D,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,S,D){let U=D.wireframe===!0,k=n[v.id];k===void 0&&(k={},n[v.id]=k);let X=k[S.id];X===void 0&&(X={},k[S.id]=X);let H=X[U];return H===void 0&&(H=d(c()),X[U]=H),H}function d(v){let S=[],D=[],U=[];for(let k=0;k<e;k++)S[k]=0,D[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:D,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,S,D,U){let k=r.attributes,X=S.attributes,H=0,Q=D.getAttributes();for(let z in Q)if(Q[z].location>=0){let j=k[z],pt=X[z];if(pt===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor)),j===void 0||j.attribute!==pt||pt&&j.data!==pt.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function p(v,S,D,U){let k={},X=S.attributes,H=0,Q=D.getAttributes();for(let z in Q)if(Q[z].location>=0){let j=X[z];j===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(j=v.instanceColor));let pt={};pt.attribute=j,j&&j.data&&(pt.data=j.data),k[z]=pt,H++}r.attributes=k,r.attributesNum=H,r.index=U}function _(){let v=r.newAttributes;for(let S=0,D=v.length;S<D;S++)v[S]=0}function g(v){m(v,0)}function m(v,S){let D=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;D[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),k[v]!==S&&(i.vertexAttribDivisor(v,S),k[v]=S)}function x(){let v=r.newAttributes,S=r.enabledAttributes;for(let D=0,U=S.length;D<U;D++)S[D]!==v[D]&&(i.disableVertexAttribArray(D),S[D]=0)}function b(v,S,D,U,k,X,H){H===!0?i.vertexAttribIPointer(v,S,D,k,X):i.vertexAttribPointer(v,S,D,U,k,X)}function M(v,S,D,U){_();let k=U.attributes,X=D.getAttributes(),H=S.defaultAttributeValues;for(let Q in X){let z=X[Q];if(z.location>=0){let Y=k[Q];if(Y===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){let j=Y.normalized,pt=Y.itemSize,Nt=t.get(Y);if(Nt===void 0)continue;let $t=Nt.buffer,$=Nt.type,ot=Nt.bytesPerElement,St=$===i.INT||$===i.UNSIGNED_INT||Y.gpuType===wh;if(Y.isInterleavedBufferAttribute){let lt=Y.data,Mt=lt.stride,Gt=Y.offset;if(lt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<z.locationSize;Vt++)m(z.location+Vt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Vt=0;Vt<z.locationSize;Vt++)g(z.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Vt=0;Vt<z.locationSize;Vt++)b(z.location+Vt,pt/z.locationSize,$,j,Mt*ot,(Gt+pt/z.locationSize*Vt)*ot,St)}else{if(Y.isInstancedBufferAttribute){for(let lt=0;lt<z.locationSize;lt++)m(z.location+lt,Y.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let lt=0;lt<z.locationSize;lt++)g(z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let lt=0;lt<z.locationSize;lt++)b(z.location+lt,pt/z.locationSize,$,j,pt*ot,pt/z.locationSize*lt*ot,St)}}else if(H!==void 0){let j=H[Q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(z.location,j);break;case 3:i.vertexAttrib3fv(z.location,j);break;case 4:i.vertexAttrib4fv(z.location,j);break;default:i.vertexAttrib1fv(z.location,j)}}}}x()}function I(){T();for(let v in n){let S=n[v];for(let D in S){let U=S[D];for(let k in U)h(U[k].object),delete U[k];delete S[D]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let S=n[v.id];for(let D in S){let U=S[D];for(let k in U)h(U[k].object),delete U[k];delete S[D]}delete n[v.id]}function w(v){for(let S in n){let D=n[S];if(D[v.id]===void 0)continue;let U=D[v.id];for(let k in U)h(U[k].object),delete U[k];delete D[v.id]}}function T(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function wx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==kn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ei&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Yn&&!T)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:I,maxSamples:R}}function Sx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _i,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,b=x*4,M=m.clippingState||null;c.value=M,M=h(p,d,b,f);for(let I=0;I!==b;++I)M[I]=e[I];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=f;b!==_;++b,M+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Tx(i){let t=new WeakMap;function e(o,a){return a===ll?o.mapping=Js:a===hl&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ll||a===hl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ir=class extends da{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,Qu=[.125,.215,.35,.446,.526,.582],hs=20,zc=new ir,tf=new ut,Vc=null,Gc=0,Wc=0,Xc=!1,as=(1+Math.sqrt(5))/2,zs=1/as,ef=[new P(-as,zs,0),new P(as,zs,0),new P(-zs,0,as),new P(zs,0,as),new P(0,as,-zs),new P(0,as,zs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],$i=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vc,Gc,Wc),this._renderer.xr.enabled=Xc,t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:qi,format:kn,colorSpace:ur,depthBuffer:!1},s=nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(r)),this._blurMaterial=Rx(r,t,e)}return s}_compileMaterial(t){let e=new it(this._lodPlanes[0],t);this._renderer.compile(e,zc)}_sceneToCubeUV(t,e,n,s){let a=new tn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(tf),h.toneMapping=Vi,h.autoClear=!1;let f=new pe({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),p=new it(new re,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(tf),_=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let b=this._cubeSize;Xo(s,x*b,m>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Js||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,zc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ef[(s-r-1)%ef.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new it(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hs-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let m=[],x=0;for(let w=0;w<hs;++w){let T=w/_,y=Math.exp(-T*T/2);m.push(y),w===0?x+=y:w<g&&(x+=2*y)}for(let w=0;w<m.length;w++)m[w]=m[w]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;let M=this._sizeLods[s],I=3*M*(s>b-Ws?s-b+Ws:0),R=4*(this._cubeSize-M);Xo(e,I,R,3*M,2*M),c.setRenderTarget(e),c.render(u,zc)}};function Ax(i){let t=[],e=[],n=[],s=i,r=i-Ws+1+Qu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ws?c=Qu[o-i+Ws-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,x=new Float32Array(_*p*f),b=new Float32Array(g*p*f),M=new Float32Array(m*p*f);for(let R=0;R<f;R++){let w=R%3*2/3-1,T=R>2?0:-1,y=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];x.set(y,_*p*R),b.set(d,g*p*R);let v=[R,R,R,R,R,R];M.set(v,m*p*R)}let I=new _e;I.setAttribute("position",new we(x,_)),I.setAttribute("uv",new we(b,g)),I.setAttribute("faceIndex",new we(M,m)),t.push(I),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nf(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=Ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rx(i,t,e){let n=new Float32Array(hs),s=new P(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function sf(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function rf(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function Cx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ll||c===hl,h=c===Js||c===js;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new $i(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new $i(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ix(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let _=d.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let _=f[p];for(let g=0,m=_.length;g<m;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,p=u.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let b=0,M=x.length;b<M;b+=3){let I=x[b+0],R=x[b+1],w=x[b+2];d.push(I,R,R,w,w,I)}}else if(p!==void 0){let x=p.array;_=p.version;for(let b=0,M=x.length/3-1;b<M;b+=3){let I=b+0,R=b+1,w=b+2;d.push(I,R,R,w,w,I)}}else return;let g=new(nd(d)?fa:er)(d,1);g.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Lx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x]*_[x];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*I*4*u),w=new ha(R,M,I,u);w.type=Yn,w.needsUpdate=!0;let T=b*4;for(let v=0;v<u;v++){let S=g[v],D=m[v],U=x[v],k=M*I*4*v;for(let X=0;X<S.count;X++){let H=X*T;f===!0&&(s.fromBufferAttribute(S,X),R[k+H+0]=s.x,R[k+H+1]=s.y,R[k+H+2]=s.z,R[k+H+3]=0),p===!0&&(s.fromBufferAttribute(D,X),R[k+H+4]=s.x,R[k+H+5]=s.y,R[k+H+6]=s.z,R[k+H+7]=0),_===!0&&(s.fromBufferAttribute(U,X),R[k+H+8]=s.x,R[k+H+9]=s.y,R[k+H+10]=s.z,R[k+H+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new ft(M,I)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function kx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ma=class extends bn{constructor(t,e,n,s,r,o,a,c,l,h=qs){if(h!==qs&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qs&&(n=fs),n===void 0&&h===tr&&(n=Qs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},od=new bn,of=new ma(1,1),ad=new ha,cd=new zl,ld=new pa,af=[],cf=[],lf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Da(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),Je(e,n)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),Je(e,n)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),Je(e,n)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(of.compareFunction=td,r=of):r=od,e.setTexture2D(t||r,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ld,s)}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ad,s)}function ey(i){switch(i){case 5126:return Nx;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return Hx;case 35675:return zx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return $x;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ty}}function ny(i,t){i.uniform1fv(this.addr,t)}function iy(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function sy(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function ry(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function oy(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ay(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cy(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ly(i,t){i.uniform1iv(this.addr,t)}function hy(i,t){i.uniform2iv(this.addr,t)}function uy(i,t){i.uniform3iv(this.addr,t)}function fy(i,t){i.uniform4iv(this.addr,t)}function dy(i,t){i.uniform1uiv(this.addr,t)}function py(i,t){i.uniform2uiv(this.addr,t)}function my(i,t){i.uniform3uiv(this.addr,t)}function gy(i,t){i.uniform4uiv(this.addr,t)}function xy(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||od,r[o])}function yy(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cd,r[o])}function vy(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ld,r[o])}function _y(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ad,r[o])}function My(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return fy;case 5125:return dy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return _y}}var Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ey(e.type)}},Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=My(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function by(i,t,e){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ff(e,l===void 0?new Wl(a,i,t):new Xl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new $l(a),ff(e,u)),e=u}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);by(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function df(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wy=37297,Ey=0;function Sy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pf=new te;function Ty(i){de._getMatrix(pf,de.workingColorSpace,i);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case La:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sy(i.getShaderSource(t),o)}else return s}function Ay(i,t){let e=Ty(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ry(i,t){let e;switch(t){case Op:e="Linear";break;case Bp:e="Reinhard";break;case Hp:e="Cineon";break;case zp:e="ACESFilmic";break;case Gp:e="AgX";break;case co:e="Neutral";break;case Vp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new P;function Cy(){de.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Py(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Br(i){return i!==""}function gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(Dy,ky)}var Uy=new Map;function ky(i,t){let e=se[t];if(e===void 0){let n=Uy.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ql(e)}var Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(Ny,Fy)}function Fy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Oy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function By(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case js:t="ENVMAP_TYPE_CUBE";break;case Ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:t="ENVMAP_MODE_REFRACTION";break}return t}function zy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vf:t="ENVMAP_BLENDING_MULTIPLY";break;case Np:t="ENVMAP_BLENDING_MIX";break;case Fp:t="ENVMAP_BLENDING_ADD";break}return t}function Vy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Gy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Oy(e),l=By(e),h=Hy(e),u=zy(e),d=Vy(e),f=Iy(e),p=Py(r),_=s.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Br).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Br).join(`
`),m.length>0&&(m+=`
`)):(g=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?se.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Ay("linearToOutputTexel",e.outputColorSpace),Cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=ql(o),o=gf(o,e),o=xf(o,e),a=ql(a),a=gf(a,e),a=xf(a,e),o=yf(o),a=yf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=x+g+o,M=x+m+a,I=df(s,s.VERTEX_SHADER,b),R=df(s,s.FRAGMENT_SHADER,M);s.attachShader(_,I),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(S){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(I).trim(),k=s.getShaderInfoLog(R).trim(),X=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,R);else{let Q=mf(s,I,"vertex"),z=mf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+Q+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||k==="")&&(H=!1);H&&(S.diagnostics={runnable:X,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:k,prefix:m}})}s.deleteShader(I),s.deleteShader(R),T=new Zs(s,_),y=Ly(s,_)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,wy)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=R,this}var Wy=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=Wy++,this.code=t,this.usedTimes=0}};function Xy(i,t,e,n,s,r,o){let a=new ua,c=new Yl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,v,S,D,U){let k=D.fog,X=U.geometry,H=y.isMeshStandardMaterial?D.environment:null,Q=(y.isMeshStandardMaterial?e:t).get(y.envMap||H),z=Q&&Q.mapping===Ia?Q.image.height:null,Y=p[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let j=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pt=j!==void 0?j.length:0,Nt=0;X.morphAttributes.position!==void 0&&(Nt=1),X.morphAttributes.normal!==void 0&&(Nt=2),X.morphAttributes.color!==void 0&&(Nt=3);let $t,$,ot,St;if(Y){let Me=ni[Y];$t=Me.vertexShader,$=Me.fragmentShader}else $t=y.vertexShader,$=y.fragmentShader,c.update(y),ot=c.getVertexShaderID(y),St=c.getFragmentShaderID(y);let lt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Vt=U.isBatchedMesh===!0,le=!!y.map,tt=!!y.matcap,at=!!Q,L=!!y.aoMap,It=!!y.lightMap,ct=!!y.bumpMap,Ct=!!y.normalMap,mt=!!y.displacementMap,st=!!y.emissiveMap,rt=!!y.metalnessMap,C=!!y.roughnessMap,E=y.anisotropy>0,B=y.clearcoat>0,Z=y.dispersion>0,nt=y.iridescence>0,K=y.sheen>0,Pt=y.transmission>0,vt=E&&!!y.anisotropyMap,Et=B&&!!y.clearcoatMap,ne=B&&!!y.clearcoatNormalMap,ht=B&&!!y.clearcoatRoughnessMap,Dt=nt&&!!y.iridescenceMap,Wt=nt&&!!y.iridescenceThicknessMap,Xt=K&&!!y.sheenColorMap,Ut=K&&!!y.sheenRoughnessMap,he=!!y.specularMap,ie=!!y.specularColorMap,Ce=!!y.specularIntensityMap,N=Pt&&!!y.transmissionMap,bt=Pt&&!!y.thicknessMap,q=!!y.gradientMap,et=!!y.alphaMap,Rt=y.alphaTest>0,Tt=!!y.alphaHash,jt=!!y.extensions,He=Vi;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(He=i.toneMapping);let ln={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:$t,fragmentShader:$,defines:y.defines,customVertexShaderID:ot,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ur,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:tt,envMap:at,envMapMode:at&&Q.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:It,bumpMap:ct,normalMap:Ct,displacementMap:d&&mt,emissiveMap:st,normalMapObjectSpace:Ct&&y.normalMapType===Yp,normalMapTangentSpace:Ct&&y.normalMapType===Qf,metalnessMap:rt,roughnessMap:C,anisotropy:E,anisotropyMap:vt,clearcoat:B,clearcoatMap:Et,clearcoatNormalMap:ne,clearcoatRoughnessMap:ht,dispersion:Z,iridescence:nt,iridescenceMap:Dt,iridescenceThicknessMap:Wt,sheen:K,sheenColorMap:Xt,sheenRoughnessMap:Ut,specularMap:he,specularColorMap:ie,specularIntensityMap:Ce,transmission:Pt,transmissionMap:N,thicknessMap:bt,gradientMap:q,opaque:y.transparent===!1&&y.blending===$s&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:Rt,alphaHash:Tt,combine:y.combine,mapUv:le&&_(y.map.channel),aoMapUv:L&&_(y.aoMap.channel),lightMapUv:It&&_(y.lightMap.channel),bumpMapUv:ct&&_(y.bumpMap.channel),normalMapUv:Ct&&_(y.normalMap.channel),displacementMapUv:mt&&_(y.displacementMap.channel),emissiveMapUv:st&&_(y.emissiveMap.channel),metalnessMapUv:rt&&_(y.metalnessMap.channel),roughnessMapUv:C&&_(y.roughnessMap.channel),anisotropyMapUv:vt&&_(y.anisotropyMap.channel),clearcoatMapUv:Et&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ne&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(y.sheenRoughnessMap.channel),specularMapUv:he&&_(y.specularMap.channel),specularColorMapUv:ie&&_(y.specularColorMap.channel),specularIntensityMapUv:Ce&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:bt&&_(y.thicknessMap.channel),alphaMapUv:et&&_(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ct||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(le||et),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Nt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&de.getTransfer(y.map.colorSpace)===Te,decodeVideoTextureEmissive:st&&y.emissiveMap.isVideoTexture===!0&&de.getTransfer(y.emissiveMap.colorSpace)===Te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===We,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:jt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&y.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ln.vertexUv1s=l.has(1),ln.vertexUv2s=l.has(2),ln.vertexUv3s=l.has(3),l.clear(),ln}function m(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let S in y.defines)v.push(S),v.push(y.defines[S]);return y.isRawShaderMaterial===!1&&(x(v,y),b(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function x(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let v=p[y.type],S;if(v){let D=ni[v];S=k0.clone(D.uniforms)}else S=y.uniforms;return S}function I(y,v){let S;for(let D=0,U=h.length;D<U;D++){let k=h[D];if(k.cacheKey===v){S=k,++S.usedTimes;break}}return S===void 0&&(S=new Gy(i,v,y,r),h.push(S)),S}function R(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function w(y){c.remove(y)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:I,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:T}}function $y(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,p,_,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),t++,m}function a(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,p,_,g){let m=o(u,d,f,p,_,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||qy),n.length>1&&n.sort(d||_f),s.length>1&&s.sort(d||_f)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Yy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mf,i.set(n,[o])):s>=r.length?(o=new Mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ut};break;case"SpotLight":e={position:new P,direction:new P,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Ky(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jy=0;function jy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qy(i){let t=new Zy,e=Ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Zt,o=new Zt;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,x=0,b=0,M=0,I=0,R=0,w=0;l.sort(jy);for(let y=0,v=l.length;y<v;y++){let S=l[y],D=S.color,U=S.intensity,k=S.distance,X=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(S.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(S.sh.coefficients[H],U);w++}else if(S.isDirectionalLight){let H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Q=S.shadow,z=e.get(S);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=S.shadow.matrix,x++}n.directional[f]=H,f++}else if(S.isSpotLight){let H=t.get(S);H.position.setFromMatrixPosition(S.matrixWorld),H.color.copy(D).multiplyScalar(U),H.distance=k,H.coneCos=Math.cos(S.angle),H.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),H.decay=S.decay,n.spot[_]=H;let Q=S.shadow;if(S.map&&(n.spotLightMap[I]=S.map,I++,Q.updateMatrices(S),S.castShadow&&R++),n.spotLightMatrix[_]=Q.matrix,S.castShadow){let z=e.get(S);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=X,M++}_++}else if(S.isRectAreaLight){let H=t.get(S);H.color.copy(D).multiplyScalar(U),H.halfWidth.set(S.width*.5,0,0),H.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=H,g++}else if(S.isPointLight){let H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),H.distance=S.distance,H.decay=S.decay,S.castShadow){let Q=S.shadow,z=e.get(S);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,z.shadowCameraNear=Q.camera.near,z.shadowCameraFar=Q.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=S.shadow.matrix,b++}n.point[p]=H,p++}else if(S.isHemisphereLight){let H=t.get(S);H.skyColor.copy(S.color).multiplyScalar(U),H.groundColor.copy(S.groundColor).multiplyScalar(U),n.hemi[m]=H,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==x||T.numPointShadows!==b||T.numSpotShadows!==M||T.numSpotMaps!==I||T.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,T.directionalLength=f,T.pointLength=p,T.spotLength=_,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=x,T.numPointShadows=b,T.numSpotShadows=M,T.numSpotMaps=I,T.numLightProbes=w,n.version=Jy++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let b=l[m];if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function bf(i){let t=new Qy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function tv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bf(i),t.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kl=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`;function iv(i,t,e){let n=new Yr,s=new ft,r=new ft,o=new xe,a=new Kl({depthPacking:qp}),c=new Jl,l={},h=e.maxTextureSize,u={[si]:We,[We]:si,[on]:on},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:ev,fragmentShader:nv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new it(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let m=this.type;this.render=function(R,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),D=i.state;D.setBlending(zi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==vi&&this.type===vi,k=m===vi&&this.type!==vi;for(let X=0,H=R.length;X<H;X++){let Q=R[X],z=Q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();if(s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y)),z.map===null||U===!0||k===!0){let pt=this.type!==vi?{minFilter:dn,magFilter:dn}:{};z.map!==null&&z.map.dispose(),z.map=new Rn(s.x,s.y,pt),z.map.texture.name=Q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let j=z.getViewportCount();for(let pt=0;pt<j;pt++){let Nt=z.getViewport(pt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),D.viewport(o),z.updateMatrices(Q,pt),n=z.getFrustum(),M(w,T,z.camera,Q,this.type)}z.isPointLightShadow!==!0&&this.type===vi&&x(z,T),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(y,v,S)};function x(R,w){let T=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,T,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,T,f,_,null)}function b(R,w,T,y){let v=null,S=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)v=S;else if(v=T.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=v.uuid,U=w.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let X=k[U];X===void 0&&(X=v.clone(),k[U]=X,w.addEventListener("dispose",I)),v=X}if(v.visible=w.visible,v.wireframe=w.wireframe,y===vi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=i.properties.get(v);D.light=T}return v}function M(R,w,T,y,v){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===vi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let U=t.update(R),k=R.material;if(Array.isArray(k)){let X=U.groups;for(let H=0,Q=X.length;H<Q;H++){let z=X[H],Y=k[z.materialIndex];if(Y&&Y.visible){let j=b(R,Y,y,v);R.onBeforeShadow(i,R,w,T,U,j,z),i.renderBufferDirect(T,null,U,j,R,z),R.onAfterShadow(i,R,w,T,U,j,z)}}}else if(k.visible){let X=b(R,k,y,v);R.onBeforeShadow(i,R,w,T,U,X,null),i.renderBufferDirect(T,null,U,X,R,null),R.onAfterShadow(i,R,w,T,U,X,null)}}let D=R.children;for(let U=0,k=D.length;U<k;U++)M(D[U],w,T,y,v)}function I(R){R.target.removeEventListener("dispose",I);for(let T in l){let y=l[T],v=R.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var sv={[nl]:il,[sl]:al,[rl]:cl,[Ks]:ol,[il]:nl,[al]:sl,[cl]:rl,[ol]:Ks};function rv(i,t){function e(){let N=!1,bt=new xe,q=null,et=new xe(0,0,0,0);return{setMask:function(Rt){q!==Rt&&!N&&(i.colorMask(Rt,Rt,Rt,Rt),q=Rt)},setLocked:function(Rt){N=Rt},setClear:function(Rt,Tt,jt,He,ln){ln===!0&&(Rt*=He,Tt*=He,jt*=He),bt.set(Rt,Tt,jt,He),et.equals(bt)===!1&&(i.clearColor(Rt,Tt,jt,He),et.copy(bt))},reset:function(){N=!1,q=null,et.set(-1,0,0,0)}}}function n(){let N=!1,bt=!1,q=null,et=null,Rt=null;return{setReversed:function(Tt){if(bt!==Tt){let jt=t.get("EXT_clip_control");bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let He=Rt;Rt=null,this.setClear(He)}bt=Tt},getReversed:function(){return bt},setTest:function(Tt){Tt?lt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Tt){q!==Tt&&!N&&(i.depthMask(Tt),q=Tt)},setFunc:function(Tt){if(bt&&(Tt=sv[Tt]),et!==Tt){switch(Tt){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){Rt!==Tt&&(bt&&(Tt=1-Tt),i.clearDepth(Tt),Rt=Tt)},reset:function(){N=!1,q=null,et=null,Rt=null,bt=!1}}}function s(){let N=!1,bt=null,q=null,et=null,Rt=null,Tt=null,jt=null,He=null,ln=null;return{setTest:function(Me){N||(Me?lt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Me){bt!==Me&&!N&&(i.stencilMask(Me),bt=Me)},setFunc:function(Me,Vn,fi){(q!==Me||et!==Vn||Rt!==fi)&&(i.stencilFunc(Me,Vn,fi),q=Me,et=Vn,Rt=fi)},setOp:function(Me,Vn,fi){(Tt!==Me||jt!==Vn||He!==fi)&&(i.stencilOp(Me,Vn,fi),Tt=Me,jt=Vn,He=fi)},setLocked:function(Me){N=Me},setClear:function(Me){ln!==Me&&(i.clearStencil(Me),ln=Me)},reset:function(){N=!1,bt=null,q=null,et=null,Rt=null,Tt=null,jt=null,He=null,ln=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,x=null,b=null,M=null,I=null,R=null,w=new ut(0,0,0),T=0,y=!1,v=null,S=null,D=null,U=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=Q>=2);let Y=null,j={},pt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),$t=new xe().fromArray(pt),$=new xe().fromArray(Nt);function ot(N,bt,q,et){let Rt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<q;jt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(bt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Tt}let St={};St[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(Ks),ct(!1),Ct(Mu),lt(i.CULL_FACE),L(zi);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Mt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Gt(N,bt){return u[N]!==bt?(i.bindFramebuffer(N,bt),u[N]=bt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function Vt(N,bt){let q=f,et=!1;if(N){q=d.get(bt),q===void 0&&(q=[],d.set(bt,q));let Rt=N.textures;if(q.length!==Rt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,jt=Rt.length;Tt<jt;Tt++)q[Tt]=i.COLOR_ATTACHMENT0+Tt;q.length=Rt.length,et=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,et=!0);et&&i.drawBuffers(q)}function le(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let tt={[cs]:i.FUNC_ADD,[vp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};tt[Mp]=i.MIN,tt[bp]=i.MAX;let at={[wp]:i.ZERO,[Ep]:i.ONE,[Sp]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[Pp]:i.SRC_ALPHA_SATURATE,[Cp]:i.DST_COLOR,[Ap]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[kp]:i.ONE_MINUS_CONSTANT_ALPHA};function L(N,bt,q,et,Rt,Tt,jt,He,ln,Me){if(N===zi){_===!0&&(Mt(i.BLEND),_=!1);return}if(_===!1&&(lt(i.BLEND),_=!0),N!==yp){if(N!==g||Me!==y){if((m!==cs||M!==cs)&&(i.blendEquation(i.FUNC_ADD),m=cs,M=cs),Me)switch(N){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bu:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,b=null,I=null,R=null,w.set(0,0,0),T=0,g=N,y=Me}return}Rt=Rt||bt,Tt=Tt||q,jt=jt||et,(bt!==m||Rt!==M)&&(i.blendEquationSeparate(tt[bt],tt[Rt]),m=bt,M=Rt),(q!==x||et!==b||Tt!==I||jt!==R)&&(i.blendFuncSeparate(at[q],at[et],at[Tt],at[jt]),x=q,b=et,I=Tt,R=jt),(He.equals(w)===!1||ln!==T)&&(i.blendColor(He.r,He.g,He.b,ln),w.copy(He),T=ln),g=N,y=!1}function It(N,bt){N.side===on?Mt(i.CULL_FACE):lt(i.CULL_FACE);let q=N.side===We;bt&&(q=!q),ct(q),N.blending===$s&&N.transparent===!1?L(zi):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let et=N.stencilWrite;a.setTest(et),et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),st(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function Ct(N){N!==gp?(lt(i.CULL_FACE),N!==S&&(N===Mu?i.cullFace(i.BACK):N===xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),S=N}function mt(N){N!==D&&(H&&i.lineWidth(N),D=N)}function st(N,bt,q){N?(lt(i.POLYGON_OFFSET_FILL),(U!==bt||k!==q)&&(i.polygonOffset(bt,q),U=bt,k=q)):Mt(i.POLYGON_OFFSET_FILL)}function rt(N){N?lt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+X-1),Y!==N&&(i.activeTexture(N),Y=N)}function E(N,bt,q){q===void 0&&(Y===null?q=i.TEXTURE0+X-1:q=Y);let et=j[q];et===void 0&&(et={type:void 0,texture:void 0},j[q]=et),(et.type!==N||et.texture!==bt)&&(Y!==q&&(i.activeTexture(q),Y=q),i.bindTexture(N,bt||St[N]),et.type=N,et.texture=bt)}function B(){let N=j[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(N){$t.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$t.copy(N))}function Ut(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function he(N,bt){let q=l.get(bt);q===void 0&&(q=new WeakMap,l.set(bt,q));let et=q.get(N);et===void 0&&(et=i.getUniformBlockIndex(bt,N.name),q.set(N,et))}function ie(N,bt){let et=l.get(bt).get(N);c.get(bt)!==et&&(i.uniformBlockBinding(bt,et,N.__bindingPointIndex),c.set(bt,et))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,j={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,x=null,b=null,M=null,I=null,R=null,w=new ut(0,0,0),T=0,y=!1,v=null,S=null,D=null,U=null,k=null,$t.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Mt,bindFramebuffer:Gt,drawBuffers:Vt,useProgram:le,setBlending:L,setMaterial:It,setFlipSided:ct,setCullFace:Ct,setLineWidth:mt,setPolygonOffset:st,setScissorTest:rt,activeTexture:C,bindTexture:E,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:nt,texImage2D:Dt,texImage3D:Wt,updateUBOMapping:he,uniformBlockBinding:ie,texStorage2D:ne,texStorage3D:ht,texSubImage2D:K,texSubImage3D:Pt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Et,scissor:Xt,viewport:Ut,reset:Ce}}function wf(i,t,e,n){let s=ov(n);switch(e){case qf:return i*t;case Zf:return i*t;case Kf:return i*t*2;case Pa:return i*t/s.components*s.byteLength;case Th:return i*t/s.components*s.byteLength;case Jf:return i*t*2/s.components*s.byteLength;case Ah:return i*t*2/s.components*s.byteLength;case Yf:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Rh:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(t,8)/2;case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ra:case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jf:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ov(i){switch(i){case Ei:case Wf:return{byteLength:1,components:1};case Xr:case Xf:case qi:return{byteLength:2,components:1};case Eh:case Sh:return{byteLength:2,components:4};case fs:case wh:case Yn:return{byteLength:4,components:1};case $f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function av(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return f?new OffscreenCanvas(C,E):ca("canvas")}function _(C,E,B){let Z=1,nt=rt(C);if((nt.width>B||nt.height>B)&&(Z=B/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let K=Math.floor(Z*nt.width),Pt=Math.floor(Z*nt.height);u===void 0&&(u=p(K,Pt));let vt=E?p(K,Pt):u;return vt.width=K,vt.height=Pt,vt.getContext("2d").drawImage(C,0,0,K,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Pt+")."),vt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,E,B,Z,nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=E;if(E===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),E===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),E===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),E===i.RGBA){let Pt=nt?La:de.getTransfer(Z);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=Pt===Te?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(C,E){let B;return C?E===null||E===fs||E===Qs?B=i.DEPTH24_STENCIL8:E===Yn?B=i.DEPTH32F_STENCIL8:E===Xr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fs||E===Qs?B=i.DEPTH_COMPONENT24:E===Yn?B=i.DEPTH_COMPONENT32F:E===Xr&&(B=i.DEPTH_COMPONENT16),B}function I(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==dn&&C.minFilter!==ii?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=C.target;E.removeEventListener("dispose",R),T(E),E.isVideoTexture&&h.delete(E)}function w(C){let E=C.target;E.removeEventListener("dispose",w),v(E)}function T(C){let E=n.get(C);if(E.__webglInit===void 0)return;let B=C.source,Z=d.get(B);if(Z){let nt=Z[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(C),Object.keys(Z).length===0&&d.delete(B)}n.remove(C)}function y(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let B=C.source,Z=d.get(B);delete Z[E.__cacheKey],o.memory.textures--}function v(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let nt=0;nt<E.__webglFramebuffer[Z].length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[Z][nt]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let B=C.textures;for(let Z=0,nt=B.length;Z<nt;Z++){let K=n.get(B[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(B[Z])}n.remove(C)}let S=0;function D(){S=0}function U(){let C=S;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),S+=1,C}function k(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function X(C,E){let B=n.get(C);if(C.isVideoTexture&&mt(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,C,E);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function H(C,E){let B=n.get(C);if(C.version>0&&B.__version!==C.version){$(B,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function Q(C,E){let B=n.get(C);if(C.version>0&&B.__version!==C.version){$(B,C,E);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function z(C,E){let B=n.get(C);if(C.version>0&&B.__version!==C.version){ot(B,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}let Y={[ri]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ul]:i.MIRRORED_REPEAT},j={[dn]:i.NEAREST,[Xp]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[vc]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},pt={[Zp]:i.NEVER,[e0]:i.ALWAYS,[Kp]:i.LESS,[td]:i.LEQUAL,[Jp]:i.EQUAL,[t0]:i.GEQUAL,[jp]:i.GREATER,[Qp]:i.NOTEQUAL};function Nt(C,E){if(E.type===Yn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ii||E.magFilter===vc||E.magFilter===To||E.magFilter===us||E.minFilter===ii||E.minFilter===vc||E.minFilter===To||E.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,j[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===dn||E.minFilter!==To&&E.minFilter!==us||E.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $t(C,E){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",R));let Z=E.source,nt=d.get(Z);nt===void 0&&(nt={},d.set(Z,nt));let K=k(E);if(K!==C.__cacheKey){nt[K]===void 0&&(nt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[K].usedTimes++;let Pt=nt[C.__cacheKey];Pt!==void 0&&(nt[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(E)),C.__cacheKey=K,C.__webglTexture=nt[K].texture}return B}function $(C,E,B){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);let nt=$t(C,E),K=E.source;e.bindTexture(Z,C.__webglTexture,i.TEXTURE0+B);let Pt=n.get(K);if(K.version!==Pt.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let vt=de.getPrimaries(de.workingColorSpace),Et=E.colorSpace===Hi?null:de.getPrimaries(E.colorSpace),ne=E.colorSpace===Hi||vt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ht=_(E.image,!1,s.maxTextureSize);ht=st(E,ht);let Dt=r.convert(E.format,E.colorSpace),Wt=r.convert(E.type),Xt=b(E.internalFormat,Dt,Wt,E.colorSpace,E.isVideoTexture);Nt(Z,E);let Ut,he=E.mipmaps,ie=E.isVideoTexture!==!0,Ce=Pt.__version===void 0||nt===!0,N=K.dataReady,bt=I(E,ht);if(E.isDepthTexture)Xt=M(E.format===tr,E.type),Ce&&(ie?e.texStorage2D(i.TEXTURE_2D,1,Xt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ht.width,ht.height,0,Dt,Wt,null));else if(E.isDataTexture)if(he.length>0){ie&&Ce&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,he[0].width,he[0].height);for(let q=0,et=he.length;q<et;q++)Ut=he[q],ie?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Ut.width,Ut.height,Dt,Wt,Ut.data):e.texImage2D(i.TEXTURE_2D,q,Xt,Ut.width,Ut.height,0,Dt,Wt,Ut.data);E.generateMipmaps=!1}else ie?(Ce&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,ht.width,ht.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Dt,Wt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ht.width,ht.height,0,Dt,Wt,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&Ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Xt,he[0].width,he[0].height,ht.depth);for(let q=0,et=he.length;q<et;q++)if(Ut=he[q],E.format!==kn)if(Dt!==null)if(ie){if(N)if(E.layerUpdates.size>0){let Rt=wf(Ut.width,Ut.height,E.format,E.type);for(let Tt of E.layerUpdates){let jt=Ut.data.subarray(Tt*Rt/Ut.data.BYTES_PER_ELEMENT,(Tt+1)*Rt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Tt,Ut.width,Ut.height,1,Dt,jt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ut.width,Ut.height,ht.depth,Dt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Xt,Ut.width,Ut.height,ht.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ut.width,Ut.height,ht.depth,Dt,Wt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Xt,Ut.width,Ut.height,ht.depth,0,Dt,Wt,Ut.data)}else{ie&&Ce&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,he[0].width,he[0].height);for(let q=0,et=he.length;q<et;q++)Ut=he[q],E.format!==kn?Dt!==null?ie?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ut.width,Ut.height,Dt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Xt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Ut.width,Ut.height,Dt,Wt,Ut.data):e.texImage2D(i.TEXTURE_2D,q,Xt,Ut.width,Ut.height,0,Dt,Wt,Ut.data)}else if(E.isDataArrayTexture)if(ie){if(Ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Xt,ht.width,ht.height,ht.depth),N)if(E.layerUpdates.size>0){let q=wf(ht.width,ht.height,E.format,E.type);for(let et of E.layerUpdates){let Rt=ht.data.subarray(et*q/ht.data.BYTES_PER_ELEMENT,(et+1)*q/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,Dt,Wt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Dt,Wt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ht.width,ht.height,ht.depth,0,Dt,Wt,ht.data);else if(E.isData3DTexture)ie?(Ce&&e.texStorage3D(i.TEXTURE_3D,bt,Xt,ht.width,ht.height,ht.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Dt,Wt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ht.width,ht.height,ht.depth,0,Dt,Wt,ht.data);else if(E.isFramebufferTexture){if(Ce)if(ie)e.texStorage2D(i.TEXTURE_2D,bt,Xt,ht.width,ht.height);else{let q=ht.width,et=ht.height;for(let Rt=0;Rt<bt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Xt,q,et,0,Dt,Wt,null),q>>=1,et>>=1}}else if(he.length>0){if(ie&&Ce){let q=rt(he[0]);e.texStorage2D(i.TEXTURE_2D,bt,Xt,q.width,q.height)}for(let q=0,et=he.length;q<et;q++)Ut=he[q],ie?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Dt,Wt,Ut):e.texImage2D(i.TEXTURE_2D,q,Xt,Dt,Wt,Ut);E.generateMipmaps=!1}else if(ie){if(Ce){let q=rt(ht);e.texStorage2D(i.TEXTURE_2D,bt,Xt,q.width,q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Wt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Dt,Wt,ht);g(E)&&m(Z),Pt.__version=K.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ot(C,E,B){if(E.image.length!==6)return;let Z=$t(C,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let K=n.get(nt);if(nt.version!==K.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);let Pt=de.getPrimaries(de.workingColorSpace),vt=E.colorSpace===Hi?null:de.getPrimaries(E.colorSpace),Et=E.colorSpace===Hi||Pt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let ne=E.isCompressedTexture||E.image[0].isCompressedTexture,ht=E.image[0]&&E.image[0].isDataTexture,Dt=[];for(let et=0;et<6;et++)!ne&&!ht?Dt[et]=_(E.image[et],!0,s.maxCubemapSize):Dt[et]=ht?E.image[et].image:E.image[et],Dt[et]=st(E,Dt[et]);let Wt=Dt[0],Xt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type),he=b(E.internalFormat,Xt,Ut,E.colorSpace),ie=E.isVideoTexture!==!0,Ce=K.__version===void 0||Z===!0,N=nt.dataReady,bt=I(E,Wt);Nt(i.TEXTURE_CUBE_MAP,E);let q;if(ne){ie&&Ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,he,Wt.width,Wt.height);for(let et=0;et<6;et++){q=Dt[et].mipmaps;for(let Rt=0;Rt<q.length;Rt++){let Tt=q[Rt];E.format!==kn?Xt!==null?ie?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,Tt.width,Tt.height,Xt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,he,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,Tt.width,Tt.height,Xt,Ut,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,he,Tt.width,Tt.height,0,Xt,Ut,Tt.data)}}}else{if(q=E.mipmaps,ie&&Ce){q.length>0&&bt++;let et=rt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,he,et.width,et.height)}for(let et=0;et<6;et++)if(ht){ie?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Dt[et].width,Dt[et].height,Xt,Ut,Dt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,he,Dt[et].width,Dt[et].height,0,Xt,Ut,Dt[et].data);for(let Rt=0;Rt<q.length;Rt++){let jt=q[Rt].image[et].image;ie?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,jt.width,jt.height,Xt,Ut,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,he,jt.width,jt.height,0,Xt,Ut,jt.data)}}else{ie?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Xt,Ut,Dt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,he,Xt,Ut,Dt[et]);for(let Rt=0;Rt<q.length;Rt++){let Tt=q[Rt];ie?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,Xt,Ut,Tt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,he,Xt,Ut,Tt.image[et])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),K.__version=nt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function St(C,E,B,Z,nt,K){let Pt=r.convert(B.format,B.colorSpace),vt=r.convert(B.type),Et=b(B.internalFormat,Pt,vt,B.colorSpace),ne=n.get(E),ht=n.get(B);if(ht.__renderTarget=E,!ne.__hasExternalTextures){let Dt=Math.max(1,E.width>>K),Wt=Math.max(1,E.height>>K);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,Et,Dt,Wt,E.depth,0,Pt,vt,null):e.texImage2D(nt,K,Et,Dt,Wt,0,Pt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,nt,ht.__webglTexture,0,ct(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,nt,ht.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(C,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let Z=E.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,K=M(E.stencilBuffer,nt),Pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=ct(E);Ct(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,K,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,C)}else{let Z=E.textures;for(let nt=0;nt<Z.length;nt++){let K=Z[nt],Pt=r.convert(K.format,K.colorSpace),vt=r.convert(K.type),Et=b(K.internalFormat,Pt,vt,K.colorSpace),ne=ct(E);B&&Ct(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Et,E.width,E.height):Ct(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,Et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);let nt=Z.__webglTexture,K=ct(E);if(E.depthTexture.format===qs)Ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(E.depthTexture.format===tr)Ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Gt(C){let E=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=Z}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Mt(E.__webglFramebuffer,C)}else if(B){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),lt(E.__webglDepthbuffer[Z],C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),lt(E.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(C,E,B){let Z=n.get(C);E!==void 0&&St(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Gt(C)}function le(C){let E=C.texture,B=n.get(C),Z=n.get(E);C.addEventListener("dispose",w);let nt=C.textures,K=C.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,o.memory.textures++),K){B.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[vt]=[];for(let Et=0;Et<E.mipmaps.length;Et++)B.__webglFramebuffer[vt][Et]=i.createFramebuffer()}else B.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let vt=0;vt<E.mipmaps.length;vt++)B.__webglFramebuffer[vt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let vt=0,Et=nt.length;vt<Et;vt++){let ne=n.get(nt[vt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Ct(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let vt=0;vt<nt.length;vt++){let Et=nt[vt];B.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[vt]);let ne=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),Dt=b(Et.internalFormat,ne,ht,Et.colorSpace,C.isXRRenderTarget===!0),Wt=ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Dt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,B.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,E);for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)St(B.__webglFramebuffer[vt][Et],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Et);else St(B.__webglFramebuffer[vt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let vt=0,Et=nt.length;vt<Et;vt++){let ne=nt[vt],ht=n.get(ne);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),Nt(i.TEXTURE_2D,ne),St(B.__webglFramebuffer,C,ne,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),g(ne)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Z.__webglTexture),Nt(vt,E),E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)St(B.__webglFramebuffer[Et],C,E,i.COLOR_ATTACHMENT0,vt,Et);else St(B.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,vt,0);g(E)&&m(vt),e.unbindTexture()}C.depthBuffer&&Gt(C)}function tt(C){let E=C.textures;for(let B=0,Z=E.length;B<Z;B++){let nt=E[B];if(g(nt)){let K=x(C),Pt=n.get(nt).__webglTexture;e.bindTexture(K,Pt),m(K),e.unbindTexture()}}}let at=[],L=[];function It(C){if(C.samples>0){if(Ct(C)===!1){let E=C.textures,B=C.width,Z=C.height,nt=i.COLOR_BUFFER_BIT,K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(C),vt=E.length>1;if(vt)for(let Et=0;Et<E.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Et=0;Et<E.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);let ne=n.get(E[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,nt,i.NEAREST),c===!0&&(at.length=0,L.length=0,at.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(at.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Et=0;Et<E.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);let ne=n.get(E[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ct(C){return Math.min(s.maxSamples,C.samples)}function Ct(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function st(C,E){let B=C.colorSpace,Z=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ur&&B!==Hi&&(de.getTransfer(B)===Te?(Z!==kn||nt!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function rt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=z,this.rebindTextures=Vt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ct}function cv(i,t){function e(n,s=Hi){let r,o=de.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===Eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wf)return i.BYTE;if(n===Xf)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===wh)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===qf)return i.ALPHA;if(n===Yf)return i.RGB;if(n===kn)return i.RGBA;if(n===Zf)return i.LUMINANCE;if(n===Kf)return i.LUMINANCE_ALPHA;if(n===qs)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===Th)return i.RED_INTEGER;if(n===Jf)return i.RG;if(n===Ah)return i.RG_INTEGER;if(n===Rh)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vl||n===_l||n===Ml||n===bl||n===wl||n===El||n===Sl||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ra)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jf||n===kl||n===Nl||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jl=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ce=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},lv={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,_=new Ql,g=e.getContextAttributes(),m=null,x=null,b=[],M=[],I=new ft,R=null,w=new tn;w.viewport=new xe;let T=new tn;T.viewport=new xe;let y=[w,T],v=new jl,S=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=b[$];return ot===void 0&&(ot=new Vr,b[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=b[$];return ot===void 0&&(ot=new Vr,b[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=b[$];return ot===void 0&&(ot=new Vr,b[$]=ot),ot.getHandSpace()};function U($){let ot=M.indexOf($.inputSource);if(ot===-1)return;let St=b[ot];St!==void 0&&(St.update($.inputSource,$.frame,l||o),St.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let $=0;$<b.length;$++){let ot=M[$];ot!==null&&(M[$]=null,b[$].disconnect(ot))}S=null,D=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,x=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Rn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,St=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?tr:qs,St=g.stencil?Qs:fs);let Mt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Rn(d.textureWidth,d.textureHeight,{format:kn,type:Ei,depthTexture:new ma(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X($){for(let ot=0;ot<$.removed.length;ot++){let St=$.removed[ot],lt=M.indexOf(St);lt>=0&&(M[lt]=null,b[lt].disconnect(St))}for(let ot=0;ot<$.added.length;ot++){let St=$.added[ot],lt=M.indexOf(St);if(lt===-1){for(let Gt=0;Gt<b.length;Gt++)if(Gt>=M.length){M.push(St),lt=Gt;break}else if(M[Gt]===null){M[Gt]=St,lt=Gt;break}if(lt===-1)break}let Mt=b[lt];Mt&&Mt.connect(St)}}let H=new P,Q=new P;function z($,ot,St){H.setFromMatrixPosition(ot.matrixWorld),Q.setFromMatrixPosition(St.matrixWorld);let lt=H.distanceTo(Q),Mt=ot.projectionMatrix.elements,Gt=St.projectionMatrix.elements,Vt=Mt[14]/(Mt[10]-1),le=Mt[14]/(Mt[10]+1),tt=(Mt[9]+1)/Mt[5],at=(Mt[9]-1)/Mt[5],L=(Mt[8]-1)/Mt[0],It=(Gt[8]+1)/Gt[0],ct=Vt*L,Ct=Vt*It,mt=lt/(-L+It),st=mt*-L;if(ot.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(st),$.translateZ(mt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Mt[10]===-1)$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let rt=Vt+mt,C=le+mt,E=ct-st,B=Ct+(lt-st),Z=tt*le/C*rt,nt=at*le/C*rt;$.projectionMatrix.makePerspective(E,B,Z,nt,rt,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Y($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ot=$.near,St=$.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(St=_.depthFar)),v.near=T.near=w.near=ot,v.far=T.far=w.far=St,(S!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,D=v.far),w.layers.mask=$.layers.mask|2,T.layers.mask=$.layers.mask|4,v.layers.mask=w.layers.mask|T.layers.mask;let lt=$.parent,Mt=v.cameras;Y(v,lt);for(let Gt=0;Gt<Mt.length;Gt++)Y(Mt[Gt],lt);Mt.length===2?z(v,w,T):v.projectionMatrix.copy(w.projectionMatrix),j($,v,lt)};function j($,ot,St){St===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=$r*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let pt=null;function Nt($,ot){if(h=ot.getViewerPose(l||o),p=ot,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let lt=!1;St.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Gt=0;Gt<St.length;Gt++){let Vt=St[Gt],le=null;if(f!==null)le=f.getViewport(Vt);else{let at=u.getViewSubImage(d,Vt);le=at.viewport,Gt===0&&(t.setRenderTargetTextures(x,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(x))}let tt=y[Gt];tt===void 0&&(tt=new tn,tt.layers.enable(Gt),tt.viewport=new xe,y[Gt]=tt),tt.matrix.fromArray(Vt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Vt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(le.x,le.y,le.width,le.height),Gt===0&&(v.matrix.copy(tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(tt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let Gt=u.getDepthInformation(St[0]);Gt&&Gt.isValid&&Gt.texture&&_.init(t,Gt,s.renderState)}}for(let St=0;St<b.length;St++){let lt=M[St],Mt=b[St];lt!==null&&Mt!==void 0&&Mt.update(lt,ot,l||o)}pt&&pt($,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}let $t=new rd;$t.setAnimationLoop(Nt),this.setAnimationLoop=function($){pt=$},this.dispose=function(){}}},os=new Xe,fv=new Zt;function dv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,sd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,b,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,x,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===We&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===We&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),b=x.envMap,M=x.envMapRotation;b&&(g.envMap.value=b,os.copy(M),os.x*=-1,os.y*=-1,os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(os)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){let M=b.program;n.uniformBlockBinding(x,M)}function l(x,b){let M=s[x.id];M===void 0&&(p(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",g));let I=b.program;n.updateUBOMapping(x,I);let R=t.render.frame;r[x.id]!==R&&(d(x),r[x.id]=R)}function h(x){let b=u();x.__bindingPointIndex=b;let M=i.createBuffer(),I=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let b=s[x.id],M=x.uniforms,I=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,w=M.length;R<w;R++){let T=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,v=T.length;y<v;y++){let S=T[y];if(f(S,R,y,I)===!0){let D=S.__offset,U=Array.isArray(S.value)?S.value:[S.value],k=0;for(let X=0;X<U.length;X++){let H=U[X],Q=_(H);typeof H=="number"||typeof H=="boolean"?(S.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+k,S.__data)):H.isMatrix3?(S.__data[0]=H.elements[0],S.__data[1]=H.elements[1],S.__data[2]=H.elements[2],S.__data[3]=0,S.__data[4]=H.elements[3],S.__data[5]=H.elements[4],S.__data[6]=H.elements[5],S.__data[7]=0,S.__data[8]=H.elements[6],S.__data[9]=H.elements[7],S.__data[10]=H.elements[8],S.__data[11]=0):(H.toArray(S.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,b,M,I){let R=x.value,w=b+"_"+M;if(I[w]===void 0)return typeof R=="number"||typeof R=="boolean"?I[w]=R:I[w]=R.clone(),!0;{let T=I[w];if(typeof R=="number"||typeof R=="boolean"){if(T!==R)return I[w]=R,!0}else if(T.equals(R)===!1)return T.copy(R),!0}return!1}function p(x){let b=x.uniforms,M=0,I=16;for(let w=0,T=b.length;w<T;w++){let y=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,S=y.length;v<S;v++){let D=y[v],U=Array.isArray(D.value)?D.value:[D.value];for(let k=0,X=U.length;k<X;k++){let H=U[k],Q=_(H),z=M%I,Y=z%Q.boundary,j=z+Y;M+=Y,j!==0&&I-j<Q.storage&&(M+=I-j),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=Q.storage}}}let R=M%I;return R>0&&(M+=I-R),x.__size=M,x.__cache={},this}function _(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){let b=x.target;b.removeEventListener("dispose",g);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var sr=class{constructor(t={}){let{canvas:e=y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Vi,this.toneMappingExposure=1;let M=this,I=!1,R=0,w=0,T=null,y=-1,v=null,S=new xe,D=new xe,U=null,k=new ut(0),X=0,H=e.width,Q=e.height,z=1,Y=null,j=null,pt=new xe(0,0,H,Q),Nt=new xe(0,0,H,Q),$t=!1,$=new Yr,ot=!1,St=!1,lt=new Zt,Mt=new Zt,Gt=new P,Vt=new xe,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function at(){return T===null?z:1}let L=n;function It(A,F){return e.getContext(A,F)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mh}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),L===null){let F="webgl2";if(L=It(F,A),L===null)throw It(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ct,Ct,mt,st,rt,C,E,B,Z,nt,K,Pt,vt,Et,ne,ht,Dt,Wt,Xt,Ut,he,ie,Ce,N;function bt(){ct=new Ix(L),ct.init(),ie=new cv(L,ct),Ct=new Ex(L,ct,t,ie),mt=new rv(L,ct),Ct.reverseDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),st=new Dx(L),rt=new $y,C=new av(L,ct,mt,rt,Ct,ie,st),E=new Tx(M),B=new Cx(M),Z=new H0(L),Ce=new bx(L,Z),nt=new Px(L,Z,st,Ce),K=new kx(L,nt,Z,st),Xt=new Ux(L,Ct,C),ht=new Sx(rt),Pt=new Xy(M,E,B,ct,Ct,Ce,ht),vt=new dv(M,rt),Et=new Yy,ne=new tv(ct),Wt=new Mx(M,E,B,mt,K,f,c),Dt=new iv(M,K,Ct),N=new pv(L,st,Ct,mt),Ut=new wx(L,ct,st),he=new Lx(L,ct,st),st.programs=Pt.programs,M.capabilities=Ct,M.extensions=ct,M.properties=rt,M.renderLists=Et,M.shadowMap=Dt,M.state=mt,M.info=st}bt();let q=new th(M,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(H,Q,!1))},this.getSize=function(A){return A.set(H,Q)},this.setSize=function(A,F,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,Q=F,e.width=Math.floor(A*z),e.height=Math.floor(F*z),V===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(H*z,Q*z).floor()},this.setDrawingBufferSize=function(A,F,V){H=A,Q=F,z=V,e.width=Math.floor(A*V),e.height=Math.floor(F*V),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(S)},this.getViewport=function(A){return A.copy(pt)},this.setViewport=function(A,F,V,G){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,F,V,G),mt.viewport(S.copy(pt).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,F,V,G){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,F,V,G),mt.scissor(D.copy(Nt).multiplyScalar(z).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(A){mt.setScissorTest($t=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){j=A},this.getClearColor=function(A){return A.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(A=!0,F=!0,V=!0){let G=0;if(A){let O=!1;if(T!==null){let dt=T.texture.format;O=dt===Rh||dt===Ah||dt===Th}if(O){let dt=T.texture.type,At=dt===Ei||dt===fs||dt===Xr||dt===Qs||dt===Eh||dt===Sh,Ft=Wt.getClearColor(),Ot=Wt.getClearAlpha(),qt=Ft.r,Qt=Ft.g,Bt=Ft.b;At?(p[0]=qt,p[1]=Qt,p[2]=Bt,p[3]=Ot,L.clearBufferuiv(L.COLOR,0,p)):(_[0]=qt,_[1]=Qt,_[2]=Bt,_[3]=Ot,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Et.dispose(),ne.dispose(),rt.dispose(),E.dispose(),B.dispose(),K.dispose(),Ce.dispose(),N.dispose(),Pt.dispose(),q.dispose(),q.removeEventListener("sessionstart",jh),q.removeEventListener("sessionend",Qh),Qi.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let A=st.autoReset,F=Dt.enabled,V=Dt.autoUpdate,G=Dt.needsUpdate,O=Dt.type;bt(),st.autoReset=A,Dt.enabled=F,Dt.autoUpdate=V,Dt.needsUpdate=G,Dt.type=O}function Tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function jt(A){let F=A.target;F.removeEventListener("dispose",jt),He(F)}function He(A){ln(A),rt.remove(A)}function ln(A){let F=rt.get(A).programs;F!==void 0&&(F.forEach(function(V){Pt.releaseProgram(V)}),A.isShaderMaterial&&Pt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,V,G,O,dt){F===null&&(F=le);let At=O.isMesh&&O.matrixWorld.determinant()<0,Ft=rp(A,F,V,G,O);mt.setMaterial(G,At);let Ot=V.index,qt=1;if(G.wireframe===!0){if(Ot=nt.getWireframeAttribute(V),Ot===void 0)return;qt=2}let Qt=V.drawRange,Bt=V.attributes.position,me=Qt.start*qt,Ie=(Qt.start+Qt.count)*qt;dt!==null&&(me=Math.max(me,dt.start*qt),Ie=Math.min(Ie,(dt.start+dt.count)*qt)),Ot!==null?(me=Math.max(me,0),Ie=Math.min(Ie,Ot.count)):Bt!=null&&(me=Math.max(me,0),Ie=Math.min(Ie,Bt.count));let De=Ie-me;if(De<0||De===1/0)return;Ce.setup(O,G,Ft,V,Ot);let _n,ye=Ut;if(Ot!==null&&(_n=Z.get(Ot),ye=he,ye.setIndex(_n)),O.isMesh)G.wireframe===!0?(mt.setLineWidth(G.wireframeLinewidth*at()),ye.setMode(L.LINES)):ye.setMode(L.TRIANGLES);else if(O.isLine){let Ht=G.linewidth;Ht===void 0&&(Ht=1),mt.setLineWidth(Ht*at()),O.isLineSegments?ye.setMode(L.LINES):O.isLineLoop?ye.setMode(L.LINE_LOOP):ye.setMode(L.LINE_STRIP)}else O.isPoints?ye.setMode(L.POINTS):O.isSprite&&ye.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ye.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ye.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ht=O._multiDrawStarts,di=O._multiDrawCounts,ve=O._multiDrawCount,Gn=Ot?Z.get(Ot).bytesPerElement:1,_s=rt.get(G).currentProgram.getUniforms();for(let Sn=0;Sn<ve;Sn++)_s.setValue(L,"_gl_DrawID",Sn),ye.render(Ht[Sn]/Gn,di[Sn])}else if(O.isInstancedMesh)ye.renderInstances(me,De,O.count);else if(V.isInstancedBufferGeometry){let Ht=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,di=Math.min(V.instanceCount,Ht);ye.renderInstances(me,De,di)}else ye.render(me,De)};function Me(A,F,V){A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,yo(A,F,V),A.side=si,A.needsUpdate=!0,yo(A,F,V),A.side=on):yo(A,F,V)}this.compile=function(A,F,V=null){V===null&&(V=A),m=ne.get(V),m.init(F),b.push(m),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),A!==V&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let G=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let dt=O.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){let Ft=dt[At];Me(Ft,V,O),G.add(Ft)}else Me(dt,V,O),G.add(dt)}),b.pop(),m=null,G},this.compileAsync=function(A,F,V=null){let G=this.compile(A,F,V);return new Promise(O=>{function dt(){if(G.forEach(function(At){rt.get(At).currentProgram.isReady()&&G.delete(At)}),G.size===0){O(A);return}setTimeout(dt,10)}ct.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Vn=null;function fi(A){Vn&&Vn(A)}function jh(){Qi.stop()}function Qh(){Qi.start()}let Qi=new rd;Qi.setAnimationLoop(fi),typeof self!="undefined"&&Qi.setContext(self),this.setAnimationLoop=function(A){Vn=A,q.setAnimationLoop(A),A===null?Qi.stop():Qi.start()},q.addEventListener("sessionstart",jh),q.addEventListener("sessionend",Qh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,F,T),m=ne.get(A,b.length),m.init(F),b.push(m),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(Mt),St=this.localClippingEnabled,ot=ht.init(this.clippingPlanes,St),g=Et.get(A,x.length),g.init(),x.push(g),q.enabled===!0&&q.isPresenting===!0){let dt=M.xr.getDepthSensingMesh();dt!==null&&ic(dt,F,-1/0,M.sortObjects)}ic(A,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(Y,j),tt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,tt&&Wt.addToRenderList(g,A),this.info.render.frame++,ot===!0&&ht.beginShadows();let V=m.state.shadowsArray;Dt.render(V,A,F),ot===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,O=g.transmissive;if(m.setupLights(),F.isArrayCamera){let dt=F.cameras;if(O.length>0)for(let At=0,Ft=dt.length;At<Ft;At++){let Ot=dt[At];eu(G,O,A,Ot)}tt&&Wt.render(A);for(let At=0,Ft=dt.length;At<Ft;At++){let Ot=dt[At];tu(g,A,Ot,Ot.viewport)}}else O.length>0&&eu(G,O,A,F),tt&&Wt.render(A),tu(g,A,F);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(M,A,F),Ce.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(m=b[b.length-1],ot===!0&&ht.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ic(A,F,V,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){G&&Vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);let At=K.update(A),Ft=A.material;Ft.visible&&g.push(A,At,Ft,V,Vt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){let At=K.update(A),Ft=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Vt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Vt.copy(At.boundingSphere.center)),Vt.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ft)){let Ot=At.groups;for(let qt=0,Qt=Ot.length;qt<Qt;qt++){let Bt=Ot[qt],me=Ft[Bt.materialIndex];me&&me.visible&&g.push(A,At,me,V,Vt.z,Bt)}}else Ft.visible&&g.push(A,At,Ft,V,Vt.z,null)}}let dt=A.children;for(let At=0,Ft=dt.length;At<Ft;At++)ic(dt[At],F,V,G)}function tu(A,F,V,G){let O=A.opaque,dt=A.transmissive,At=A.transparent;m.setupLightsView(V),ot===!0&&ht.setGlobalState(M.clippingPlanes,V),G&&mt.viewport(S.copy(G)),O.length>0&&xo(O,F,V),dt.length>0&&xo(dt,F,V),At.length>0&&xo(At,F,V),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function eu(A,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Rn(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?qi:Ei,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let dt=m.state.transmissionRenderTarget[G.id],At=G.viewport||S;dt.setSize(At.z,At.w);let Ft=M.getRenderTarget();M.setRenderTarget(dt),M.getClearColor(k),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),tt&&Wt.render(V);let Ot=M.toneMapping;M.toneMapping=Vi;let qt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),ot===!0&&ht.setGlobalState(M.clippingPlanes,G),xo(A,V,G),C.updateMultisampleRenderTarget(dt),C.updateRenderTargetMipmap(dt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,me=F.length;Bt<me;Bt++){let Ie=F[Bt],De=Ie.object,_n=Ie.geometry,ye=Ie.material,Ht=Ie.group;if(ye.side===on&&De.layers.test(G.layers)){let di=ye.side;ye.side=We,ye.needsUpdate=!0,nu(De,V,G,_n,ye,Ht),ye.side=di,ye.needsUpdate=!0,Qt=!0}}Qt===!0&&(C.updateMultisampleRenderTarget(dt),C.updateRenderTargetMipmap(dt))}M.setRenderTarget(Ft),M.setClearColor(k,X),qt!==void 0&&(G.viewport=qt),M.toneMapping=Ot}function xo(A,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,dt=A.length;O<dt;O++){let At=A[O],Ft=At.object,Ot=At.geometry,qt=G===null?At.material:G,Qt=At.group;Ft.layers.test(V.layers)&&nu(Ft,F,V,Ot,qt,Qt)}}function nu(A,F,V,G,O,dt){A.onBeforeRender(M,F,V,G,O,dt),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(M,F,V,G,A,dt),O.transparent===!0&&O.side===on&&O.forceSinglePass===!1?(O.side=We,O.needsUpdate=!0,M.renderBufferDirect(V,F,G,O,A,dt),O.side=si,O.needsUpdate=!0,M.renderBufferDirect(V,F,G,O,A,dt),O.side=on):M.renderBufferDirect(V,F,G,O,A,dt),A.onAfterRender(M,F,V,G,O,dt)}function yo(A,F,V){F.isScene!==!0&&(F=le);let G=rt.get(A),O=m.state.lights,dt=m.state.shadowsArray,At=O.state.version,Ft=Pt.getParameters(A,O.state,dt,F,V),Ot=Pt.getProgramCacheKey(Ft),qt=G.programs;G.environment=A.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(A.isMeshStandardMaterial?B:E).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",jt),qt=new Map,G.programs=qt);let Qt=qt.get(Ot);if(Qt!==void 0){if(G.currentProgram===Qt&&G.lightsStateVersion===At)return su(A,Ft),Qt}else Ft.uniforms=Pt.getUniforms(A),A.onBeforeCompile(Ft,M),Qt=Pt.acquireProgram(Ft,Ot),qt.set(Ot,Qt),G.uniforms=Ft.uniforms;let Bt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=ht.uniform),su(A,Ft),G.needsLights=ap(A),G.lightsStateVersion=At,G.needsLights&&(Bt.ambientLightColor.value=O.state.ambient,Bt.lightProbe.value=O.state.probe,Bt.directionalLights.value=O.state.directional,Bt.directionalLightShadows.value=O.state.directionalShadow,Bt.spotLights.value=O.state.spot,Bt.spotLightShadows.value=O.state.spotShadow,Bt.rectAreaLights.value=O.state.rectArea,Bt.ltc_1.value=O.state.rectAreaLTC1,Bt.ltc_2.value=O.state.rectAreaLTC2,Bt.pointLights.value=O.state.point,Bt.pointLightShadows.value=O.state.pointShadow,Bt.hemisphereLights.value=O.state.hemi,Bt.directionalShadowMap.value=O.state.directionalShadowMap,Bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Bt.spotShadowMap.value=O.state.spotShadowMap,Bt.spotLightMatrix.value=O.state.spotLightMatrix,Bt.spotLightMap.value=O.state.spotLightMap,Bt.pointShadowMap.value=O.state.pointShadowMap,Bt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Qt,G.uniformsList=null,Qt}function iu(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Zs.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function su(A,F){let V=rt.get(A);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function rp(A,F,V,G,O){F.isScene!==!0&&(F=le),C.resetTextureUnits();let dt=F.fog,At=G.isMeshStandardMaterial?F.environment:null,Ft=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ur,Ot=(G.isMeshStandardMaterial?B:E).get(G.envMap||At),qt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Qt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Bt=!!V.morphAttributes.position,me=!!V.morphAttributes.normal,Ie=!!V.morphAttributes.color,De=Vi;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(De=M.toneMapping);let _n=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=_n!==void 0?_n.length:0,Ht=rt.get(G),di=m.state.lights;if(ot===!0&&(St===!0||A!==v)){let Pn=A===v&&G.id===y;ht.setState(G,A,Pn)}let ve=!1;G.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==di.state.version||Ht.outputColorSpace!==Ft||O.isBatchedMesh&&Ht.batching===!1||!O.isBatchedMesh&&Ht.batching===!0||O.isBatchedMesh&&Ht.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ht.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ht.instancing===!1||!O.isInstancedMesh&&Ht.instancing===!0||O.isSkinnedMesh&&Ht.skinning===!1||!O.isSkinnedMesh&&Ht.skinning===!0||O.isInstancedMesh&&Ht.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ht.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ht.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ht.instancingMorph===!1&&O.morphTexture!==null||Ht.envMap!==Ot||G.fog===!0&&Ht.fog!==dt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ht.numPlanes||Ht.numIntersection!==ht.numIntersection)||Ht.vertexAlphas!==qt||Ht.vertexTangents!==Qt||Ht.morphTargets!==Bt||Ht.morphNormals!==me||Ht.morphColors!==Ie||Ht.toneMapping!==De||Ht.morphTargetsCount!==ye)&&(ve=!0):(ve=!0,Ht.__version=G.version);let Gn=Ht.currentProgram;ve===!0&&(Gn=yo(G,F,O));let _s=!1,Sn=!1,wr=!1,Ue=Gn.getUniforms(),ti=Ht.uniforms;if(mt.useProgram(Gn.program)&&(_s=!0,Sn=!0,wr=!0),G.id!==y&&(y=G.id,Sn=!0),_s||v!==A){mt.buffers.depth.getReversed()?(lt.copy(A.projectionMatrix),_0(lt),M0(lt),Ue.setValue(L,"projectionMatrix",lt)):Ue.setValue(L,"projectionMatrix",A.projectionMatrix),Ue.setValue(L,"viewMatrix",A.matrixWorldInverse);let Pi=Ue.map.cameraPosition;Pi!==void 0&&Pi.setValue(L,Gt.setFromMatrixPosition(A.matrixWorld)),Ct.logarithmicDepthBuffer&&Ue.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ue.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,Sn=!0,wr=!0)}if(O.isSkinnedMesh){Ue.setOptional(L,O,"bindMatrix"),Ue.setOptional(L,O,"bindMatrixInverse");let Pn=O.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ue.setValue(L,"boneTexture",Pn.boneTexture,C))}O.isBatchedMesh&&(Ue.setOptional(L,O,"batchingTexture"),Ue.setValue(L,"batchingTexture",O._matricesTexture,C),Ue.setOptional(L,O,"batchingIdTexture"),Ue.setValue(L,"batchingIdTexture",O._indirectTexture,C),Ue.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Ue.setValue(L,"batchingColorTexture",O._colorsTexture,C));let Er=V.morphAttributes;if((Er.position!==void 0||Er.normal!==void 0||Er.color!==void 0)&&Xt.update(O,V,Gn),(Sn||Ht.receiveShadow!==O.receiveShadow)&&(Ht.receiveShadow=O.receiveShadow,Ue.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ti.envMap.value=Ot,ti.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(ti.envMapIntensity.value=F.environmentIntensity),Sn&&(Ue.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&op(ti,wr),dt&&G.fog===!0&&vt.refreshFogUniforms(ti,dt),vt.refreshMaterialUniforms(ti,G,z,Q,m.state.transmissionRenderTarget[A.id]),Zs.upload(L,iu(Ht),ti,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Zs.upload(L,iu(Ht),ti,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ue.setValue(L,"center",O.center),Ue.setValue(L,"modelViewMatrix",O.modelViewMatrix),Ue.setValue(L,"normalMatrix",O.normalMatrix),Ue.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Pn=G.uniformsGroups;for(let Pi=0,Li=Pn.length;Pi<Li;Pi++){let ru=Pn[Pi];N.update(ru,Gn),N.bind(ru,Gn)}}return Gn}function op(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ap(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,F,V){rt.get(A.texture).__webglTexture=F,rt.get(A.depthTexture).__webglTexture=V;let G=rt.get(A);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){let V=rt.get(A);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,V=0){T=A,R=F,w=V;let G=!0,O=null,dt=!1,At=!1;if(A){let Ot=rt.get(A);if(Ot.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Ot.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Ot.__hasExternalTextures)C.rebindTextures(A,rt.get(A.texture).__webglTexture,rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Bt=A.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&rt.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}let qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(At=!0);let Qt=rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[F])?O=Qt[F][V]:O=Qt[F],dt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?O=rt.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?O=Qt[V]:O=Qt,S.copy(A.viewport),D.copy(A.scissor),U=A.scissorTest}else S.copy(pt).multiplyScalar(z).floor(),D.copy(Nt).multiplyScalar(z).floor(),U=$t;if(mt.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&mt.drawBuffers(A,O),mt.viewport(S),mt.scissor(D),mt.setScissorTest(U),dt){let Ot=rt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ot.__webglTexture,V)}else if(At){let Ot=rt.get(A.texture),qt=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,V||0,qt)}y=-1},this.readRenderTargetPixels=function(A,F,V,G,O,dt,At){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Ft=Ft[At]),Ft){mt.bindFramebuffer(L.FRAMEBUFFER,Ft);try{let Ot=A.texture,qt=Ot.format,Qt=Ot.type;if(!Ct.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&V>=0&&V<=A.height-O&&L.readPixels(F,V,G,O,ie.convert(qt),ie.convert(Qt),dt)}finally{let Ot=T!==null?rt.get(T).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,F,V,G,O,dt,At){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Ft=Ft[At]),Ft){let Ot=A.texture,qt=Ot.format,Qt=Ot.type;if(!Ct.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-G&&V>=0&&V<=A.height-O){mt.bindFramebuffer(L.FRAMEBUFFER,Ft);let Bt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Bt),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),L.readPixels(F,V,G,O,ie.convert(qt),ie.convert(Qt),0);let me=T!==null?rt.get(T).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,me);let Ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await v0(L,Ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Bt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer(Bt),L.deleteSync(Ie),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,V=0){A.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);let G=Math.pow(2,-V),O=Math.floor(A.image.width*G),dt=Math.floor(A.image.height*G),At=F!==null?F.x:0,Ft=F!==null?F.y:0;C.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,At,Ft,O,dt),mt.unbindTexture()},this.copyTextureToTexture=function(A,F,V=null,G=null,O=0){A.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1],F=arguments[2],O=arguments[3]||0,V=null);let dt,At,Ft,Ot,qt,Qt,Bt,me,Ie,De=A.isCompressedTexture?A.mipmaps[O]:A.image;V!==null?(dt=V.max.x-V.min.x,At=V.max.y-V.min.y,Ft=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,qt=V.min.y,Qt=V.isBox3?V.min.z:0):(dt=De.width,At=De.height,Ft=De.depth||1,Ot=0,qt=0,Qt=0),G!==null?(Bt=G.x,me=G.y,Ie=G.z):(Bt=0,me=0,Ie=0);let _n=ie.convert(F.format),ye=ie.convert(F.type),Ht;F.isData3DTexture?(C.setTexture3D(F,0),Ht=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Ht=L.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Ht=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let di=L.getParameter(L.UNPACK_ROW_LENGTH),ve=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gn=L.getParameter(L.UNPACK_SKIP_PIXELS),_s=L.getParameter(L.UNPACK_SKIP_ROWS),Sn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,De.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,De.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);let wr=A.isDataArrayTexture||A.isData3DTexture,Ue=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ti=rt.get(A),Er=rt.get(F),Pn=rt.get(ti.__renderTarget),Pi=rt.get(Er.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,Pn.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Li=0;Li<Ft;Li++)wr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.get(A).__webglTexture,O,Qt+Li),A.isDepthTexture?(Ue&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,O,Ie+Li),L.blitFramebuffer(Ot,qt,dt,At,Bt,me,dt,At,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ue?L.copyTexSubImage3D(Ht,O,Bt,me,Ie+Li,Ot,qt,dt,At):L.copyTexSubImage2D(Ht,O,Bt,me,Ie+Li,Ot,qt,dt,At);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ue?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ht,O,Bt,me,Ie,dt,At,Ft,_n,ye,De.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ht,O,Bt,me,Ie,dt,At,Ft,_n,De.data):L.texSubImage3D(Ht,O,Bt,me,Ie,dt,At,Ft,_n,ye,De):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Bt,me,dt,At,_n,ye,De.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Bt,me,De.width,De.height,_n,De.data):L.texSubImage2D(L.TEXTURE_2D,O,Bt,me,dt,At,_n,ye,De);L.pixelStorei(L.UNPACK_ROW_LENGTH,di),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,_s),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Sn),O===0&&F.generateMipmaps&&L.generateMipmap(Ht),mt.unbindTexture()},this.copyTextureToTexture3D=function(A,F,V=null,G=null,O=0){return A.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,A=arguments[2],F=arguments[3],O=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,V,G,O)},this.initRenderTarget=function(A){rt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){R=0,w=0,T=null,mt.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var ga=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nn=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ef=new P,Sf=new xe,Tf=new xe,mv=new P,Af=new Zt,qo=new P,qc=new ai,Rf=new Zt,Yc=new qr,xa=class extends it{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Su,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qc.copy(this.boundingSphere),qc.applyMatrix4(s),t.ray.intersectsSphere(qc)!==!1&&(Rf.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&Yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Sf.fromBufferAttribute(s.attributes.skinIndex,t),Tf.fromBufferAttribute(s.attributes.skinWeight,t),Ef.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Tf.getComponent(r);if(o!==0){let a=Sf.getComponent(r);Af.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(mv.copy(Ef).applyMatrix4(Af),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Zr=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kr=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=dn,h=dn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new Zt,gv=new Zt,ya=class i{constructor(t=[],e=[]){this.uuid=Yi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:gv;Cf.multiplyMatrices(a,e[r]),Cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Kr(e,t,t,kn,Yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zr),this.bones.push(o),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Jr=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new Zt,If=new Zt,Yo=[],Pf=new oi,xv=new Zt,kr=new it,Nr=new ai,qe=class extends it{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Pf.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Nr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),If.multiplyMatrices(n,Vs),kr.matrixWorld=If,kr.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){let c=Yo[o];c.instanceId=r,c.object=this,e.push(c)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,Pa,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var jr=class extends Xi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lf=new Zt,eh=new qr,Zo=new ai,Ko=new P,va=class extends an{constructor(t=new _e,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;Lf.copy(s).invert(),eh.copy(t.ray).applyMatrix4(Lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=l.getX(p);Ko.fromBufferAttribute(u,g),Df(Ko,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Ko.fromBufferAttribute(u,p),Df(Ko,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Df(i,t,e,n,s,r,o){let a=eh.distanceSqToPoint(i);if(a<e){let c=new P;eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zn=class extends bn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],o=[],a=new P,c=new Zt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nh=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Jo=new P,Zc=new Ph,Kc=new Ph,Jc=new Ph,ds=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Jo.subVectors(s[0],s[1]).add(s[0]),l=Jo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Zc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,_,g),Kc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,_,g),Jc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Kc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Jc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zc.calc(c),Kc.calc(c),Jc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function yv(i,t){let e=1-i;return e*e*t}function vv(i,t){return 2*(1-i)*i*t}function _v(i,t){return i*i*t}function Gr(i,t,e,n){return yv(i,t)+vv(i,e)+_v(i,n)}function Mv(i,t){let e=1-i;return e*e*e*t}function bv(i,t){let e=1-i;return 3*e*e*i*t}function wv(i,t){return 3*(1-i)*i*i*t}function Ev(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return Mv(i,t)+bv(i,e)+wv(i,n)+Ev(i,s)}var _a=class extends Fn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ih=class extends Fn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Fn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sh=class extends Fn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Fn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Fn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y),Gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Uf(a,c.x,l.x,h.x,u.x),Uf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:ds,CubicBezierCurve:_a,CubicBezierCurve3:ih,EllipseCurve:Qr,LineCurve:Ma,LineCurve3:sh,QuadraticBezierCurve:ba,QuadraticBezierCurve3:wa,SplineCurve:Ea}),rh=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sa[s.type]().fromJSON(s))}return this}},to=class extends rh{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ma(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ba(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _a(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Qr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oh=class i extends _e{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,d=new ft,f=new P,p=new P,_=new P,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=e;x++){let b=n+x*h*s,M=Math.sin(b),I=Math.cos(b);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*M,u.y=t[R].y,u.z=t[R].x*I,o.push(u.x,u.y,u.z),d.x=x/e,d.y=R/(t.length-1),a.push(d.x,d.y);let w=c[3*R+0]*M,T=c[3*R+1],y=c[3*R+0]*I;l.push(w,T,y)}}for(let x=0;x<e;x++)for(let b=0;b<t.length-1;b++){let M=b+x*t.length,I=M,R=M+t.length,w=M+t.length+1,T=M+1;r.push(I,R,T),r.push(w,T,R)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ci=class i extends oh{constructor(t=1,e=1,n=4,s=8){let r=new to;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},rr=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;x(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function x(){let M=new P,I=new P,R=0,w=(e-t)/n;for(let T=0;T<=r;T++){let y=[],v=T/r,S=v*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,k=U*c+a,X=Math.sin(k),H=Math.cos(k);I.x=S*X,I.y=-v*n+g,I.z=S*H,u.push(I.x,I.y,I.z),M.set(X,w,H).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-v),y.push(p++)}_.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let v=_[y][T],S=_[y+1][T],D=_[y+1][T+1],U=_[y][T+1];(t>0||y!==0)&&(h.push(v,S,U),R+=3),(e>0||y!==r-1)&&(h.push(S,D,U),R+=3)}l.addGroup(m,R,0),m+=R}function b(M){let I=p,R=new ft,w=new P,T=0,y=M===!0?t:e,v=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),p++;let S=p;for(let D=0;D<=s;D++){let k=D/s*c+a,X=Math.cos(k),H=Math.sin(k);w.x=y*H,w.y=g*v,w.z=y*X,u.push(w.x,w.y,w.z),d.push(0,v,0),R.x=X*.5+.5,R.y=H*.5*v+.5,f.push(R.x,R.y),p++}for(let D=0;D<s;D++){let U=I+D,k=S+D;M===!0?h.push(k,k+1,U):h.push(k+1,k,U),T+=3}l.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cn=class i extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eo=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new P,M=new P,I=new P;for(let R=0;R<e.length;R+=3)f(e[R+0],b),f(e[R+1],M),f(e[R+2],I),c(b,M,I,x)}function c(x,b,M,I){let R=I+1,w=[];for(let T=0;T<=R;T++){w[T]=[];let y=x.clone().lerp(M,T/R),v=b.clone().lerp(M,T/R),S=R-T;for(let D=0;D<=S;D++)D===0&&T===R?w[T][D]=y:w[T][D]=y.clone().lerp(v,D/S)}for(let T=0;T<R;T++)for(let y=0;y<2*(R-T)-1;y++){let v=Math.floor(y/2);y%2===0?(d(w[T][v+1]),d(w[T+1][v]),d(w[T][v])):(d(w[T][v+1]),d(w[T+1][v+1]),d(w[T+1][v]))}}function l(x){let b=new P;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let x=new P;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=g(x)/2/Math.PI+.5,I=m(x)/Math.PI+.5;o.push(M,1-I)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){let b=o[x+0],M=o[x+2],I=o[x+4],R=Math.max(b,M,I),w=Math.min(b,M,I);R>.9&&w<.1&&(b<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),I<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,b){let M=x*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let x=new P,b=new P,M=new P,I=new P,R=new ft,w=new ft,T=new ft;for(let y=0,v=0;y<r.length;y+=9,v+=6){x.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),R.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),T.set(o[v+4],o[v+5]),I.copy(x).add(b).add(M).divideScalar(3);let S=g(I);_(R,v+0,x,S),_(w,v+2,b,S),_(T,v+4,M,S)}}function _(x,b,M,I){I<0&&x.x===1&&(o[b]=x.x-1),M.x===0&&M.z===0&&(o[b]=I/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ta=class i extends eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Cn=class extends to{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new to().fromJSON(s))}return this}},Sv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=Iv(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let p=e;p<s;p+=e)u=i[p],d=i[p+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return no(r,o,e,a,c,f,0),o}};function hd(i,t,e,n,s){let r,o;if(s===zv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=kf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=kf(r,i[r],i[r+1],o);return o&&Ua(o,o.next)&&(so(o),o=o.next),o}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ua(e,e.next)||Be(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Av(i,n,s,r):Tv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),so(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Rv(ps(i),t,e),no(i,t,e,n,s,r,2)):o===2&&Cv(i,t,e,n,s,r):no(ps(i),t,e,n,s,r,1);break}}}function Tv(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Xs(s,a,r,c,o,l,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Av(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,p=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,m=ah(f,p,t,e,n),x=ah(_,g,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=x;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Xs(a,h,c,u,l,d,b.x,b.y)&&Be(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Xs(a,h,c,u,l,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Xs(a,h,c,u,l,d,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Xs(a,h,c,u,l,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Rv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ua(s,r)&&ud(s,n,n.next,r)&&io(s,r)&&io(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),so(n),so(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function Cv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ov(o,a)){let c=fd(o,a);o=ps(o,o.next),c=ps(c,c.next),no(o,t,e,n,s,r,0),no(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Iv(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=hd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Fv(l));for(s.sort(Pv),r=0;r<s.length;r++)e=Lv(s[r],e);return e}function Pv(i,t){return i.x-t.x}function Lv(i,t){let e=Dv(i,t);if(!e)return t;let n=fd(e,i);return ps(n,n.next),ps(e,e.next)}function Dv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Xs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),io(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Uv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Uv(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function kv(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nv(s)}function Nv(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Fv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ov(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bv(i,t)&&(io(i,t)&&io(t,i)&&Hv(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Ua(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ua(i,t){return i.x===t.x&&i.y===t.y}function ud(i,t,e,n){let s=Qo(Be(i,t,e)),r=Qo(Be(i,t,n)),o=Qo(Be(e,n,i)),a=Qo(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&jo(i,e,t)||r===0&&jo(i,n,t)||o===0&&jo(e,i,n)||a===0&&jo(e,t,n))}function jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qo(i){return i>0?1:i<0?-1:0}function Bv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function io(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Hv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fd(i,t){let e=new ch(i.i,i.x,i.y),n=new ch(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kf(i,t,e,n){let s=new ch(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ch(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nf(t),Ff(n,t);let o=t.length;e.forEach(Nf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ff(n,e[c]);let a=Sv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Nf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ff(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Si=class i extends _e{constructor(t=new Cn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Vv,b,M=!1,I,R,w,T;m&&(b=m.getSpacedPoints(h),M=!0,d=!1,I=m.computeFrenetFrames(h,!1),R=new P,w=new P,T=new P),d||(g=0,f=0,p=0,_=0);let y=a.extractPoints(l),v=y.shape,S=y.holes;if(!Gi.isClockWise(v)){v=v.reverse();for(let tt=0,at=S.length;tt<at;tt++){let L=S[tt];Gi.isClockWise(L)&&(S[tt]=L.reverse())}}let U=Gi.triangulateShape(v,S),k=v;for(let tt=0,at=S.length;tt<at;tt++){let L=S[tt];v=v.concat(L)}function X(tt,at,L){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(at,L)}let H=v.length,Q=U.length;function z(tt,at,L){let It,ct,Ct,mt=tt.x-at.x,st=tt.y-at.y,rt=L.x-tt.x,C=L.y-tt.y,E=mt*mt+st*st,B=mt*C-st*rt;if(Math.abs(B)>Number.EPSILON){let Z=Math.sqrt(E),nt=Math.sqrt(rt*rt+C*C),K=at.x-st/Z,Pt=at.y+mt/Z,vt=L.x-C/nt,Et=L.y+rt/nt,ne=((vt-K)*C-(Et-Pt)*rt)/(mt*C-st*rt);It=K+mt*ne-tt.x,ct=Pt+st*ne-tt.y;let ht=It*It+ct*ct;if(ht<=2)return new ft(It,ct);Ct=Math.sqrt(ht/2)}else{let Z=!1;mt>Number.EPSILON?rt>Number.EPSILON&&(Z=!0):mt<-Number.EPSILON?rt<-Number.EPSILON&&(Z=!0):Math.sign(st)===Math.sign(C)&&(Z=!0),Z?(It=-st,ct=mt,Ct=Math.sqrt(E)):(It=mt,ct=st,Ct=Math.sqrt(E/2))}return new ft(It/Ct,ct/Ct)}let Y=[];for(let tt=0,at=k.length,L=at-1,It=tt+1;tt<at;tt++,L++,It++)L===at&&(L=0),It===at&&(It=0),Y[tt]=z(k[tt],k[L],k[It]);let j=[],pt,Nt=Y.concat();for(let tt=0,at=S.length;tt<at;tt++){let L=S[tt];pt=[];for(let It=0,ct=L.length,Ct=ct-1,mt=It+1;It<ct;It++,Ct++,mt++)Ct===ct&&(Ct=0),mt===ct&&(mt=0),pt[It]=z(L[It],L[Ct],L[mt]);j.push(pt),Nt=Nt.concat(pt)}for(let tt=0;tt<g;tt++){let at=tt/g,L=f*Math.cos(at*Math.PI/2),It=p*Math.sin(at*Math.PI/2)+_;for(let ct=0,Ct=k.length;ct<Ct;ct++){let mt=X(k[ct],Y[ct],It);lt(mt.x,mt.y,-L)}for(let ct=0,Ct=S.length;ct<Ct;ct++){let mt=S[ct];pt=j[ct];for(let st=0,rt=mt.length;st<rt;st++){let C=X(mt[st],pt[st],It);lt(C.x,C.y,-L)}}}let $t=p+_;for(let tt=0;tt<H;tt++){let at=d?X(v[tt],Nt[tt],$t):v[tt];M?(w.copy(I.normals[0]).multiplyScalar(at.x),R.copy(I.binormals[0]).multiplyScalar(at.y),T.copy(b[0]).add(w).add(R),lt(T.x,T.y,T.z)):lt(at.x,at.y,0)}for(let tt=1;tt<=h;tt++)for(let at=0;at<H;at++){let L=d?X(v[at],Nt[at],$t):v[at];M?(w.copy(I.normals[tt]).multiplyScalar(L.x),R.copy(I.binormals[tt]).multiplyScalar(L.y),T.copy(b[tt]).add(w).add(R),lt(T.x,T.y,T.z)):lt(L.x,L.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){let at=tt/g,L=f*Math.cos(at*Math.PI/2),It=p*Math.sin(at*Math.PI/2)+_;for(let ct=0,Ct=k.length;ct<Ct;ct++){let mt=X(k[ct],Y[ct],It);lt(mt.x,mt.y,u+L)}for(let ct=0,Ct=S.length;ct<Ct;ct++){let mt=S[ct];pt=j[ct];for(let st=0,rt=mt.length;st<rt;st++){let C=X(mt[st],pt[st],It);M?lt(C.x,C.y+b[h-1].y,b[h-1].x+L):lt(C.x,C.y,u+L)}}}$(),ot();function $(){let tt=s.length/3;if(d){let at=0,L=H*at;for(let It=0;It<Q;It++){let ct=U[It];Mt(ct[2]+L,ct[1]+L,ct[0]+L)}at=h+g*2,L=H*at;for(let It=0;It<Q;It++){let ct=U[It];Mt(ct[0]+L,ct[1]+L,ct[2]+L)}}else{for(let at=0;at<Q;at++){let L=U[at];Mt(L[2],L[1],L[0])}for(let at=0;at<Q;at++){let L=U[at];Mt(L[0]+H*h,L[1]+H*h,L[2]+H*h)}}n.addGroup(tt,s.length/3-tt,0)}function ot(){let tt=s.length/3,at=0;St(k,at),at+=k.length;for(let L=0,It=S.length;L<It;L++){let ct=S[L];St(ct,at),at+=ct.length}n.addGroup(tt,s.length/3-tt,1)}function St(tt,at){let L=tt.length;for(;--L>=0;){let It=L,ct=L-1;ct<0&&(ct=tt.length-1);for(let Ct=0,mt=h+g*2;Ct<mt;Ct++){let st=H*Ct,rt=H*(Ct+1),C=at+It+st,E=at+ct+st,B=at+ct+rt,Z=at+It+rt;Gt(C,E,B,Z)}}}function lt(tt,at,L){c.push(tt),c.push(at),c.push(L)}function Mt(tt,at,L){Vt(tt),Vt(at),Vt(L);let It=s.length/3,ct=x.generateTopUV(n,s,It-3,It-2,It-1);le(ct[0]),le(ct[1]),le(ct[2])}function Gt(tt,at,L,It){Vt(tt),Vt(at),Vt(It),Vt(at),Vt(L),Vt(It);let ct=s.length/3,Ct=x.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);le(Ct[0]),le(Ct[1]),le(Ct[3]),le(Ct[1]),le(Ct[2]),le(Ct[3])}function Vt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function le(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sa[s.type]().fromJSON(s)),new i(n,t.options)}},Vv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-u),new ft(d,1-p),new ft(_,1-m)]:[new ft(a,1-c),new ft(h,1-u),new ft(f,1-p),new ft(g,1-m)]}};function Gv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var or=class i extends eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ro=class i extends eo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oo=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new P,p=new ft;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let x=m+g,b=x,M=x+n+1,I=x+n+2,R=x+1;a.push(b,M,R),a.push(M,I,R)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ms=class i extends _e{constructor(t=new Cn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;Gi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];Gi.isClockWise(x)===!0&&(p[g]=x.reverse())}let _=Gi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];f=f.concat(x)}for(let g=0,m=f.length;g<m;g++){let x=f[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=_.length;g<m;g++){let x=_[g],b=x[0]+u,M=x[1]+u,I=x[2]+u;n.push(b,M,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Wv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Re=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let x=[],b=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let R=I/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(R+M,1-b),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let b=h[m][x+1],M=h[m][x],I=h[m+1][x],R=h[m+1][x+1];(m!==0||o>0)&&f.push(b,M,R),(m!==n-1||c<Math.PI)&&f.push(M,I,R)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fe=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let _=p/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let _=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,x=(s+1)*f+p;o.push(_,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ar=class i extends _e{constructor(t=new wa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new ft,h=new P,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function _(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),x(),m()}function g(b){h=t.getPointAt(b/e,h);let M=o.normals[b],I=o.binormals[b];for(let R=0;R<=s;R++){let w=R/s*Math.PI*2,T=Math.sin(w),y=-Math.cos(w);c.x=y*M.x+T*I.x,c.y=y*M.y+T*I.y,c.z=y*M.z+T*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let I=(s+1)*(b-1)+(M-1),R=(s+1)*b+(M-1),w=(s+1)*b+M,T=(s+1)*(b-1)+M;p.push(I,R,T),p.push(R,w,T)}}function x(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)l.x=b/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vn=class extends Xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ta(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Au:r=t,a=2*e-n;break;case Ru:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Au:o=t,c=2*n-e;break;case Ru:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*_+.5*p,M=f*g-f*_;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+x*o[l+I]+b*o[c+I]+M*o[u+I];return r}},hh=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},uh=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case _c:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Xv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Ol;var gs=class extends Kn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=oa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends Kn{};fh.prototype.ValueTypeName="color";var dh=class extends Kn{};dh.prototype.ValueTypeName="number";var ph=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ve.slerpFlat(r,0,o,l-a,o,l,c);return r}},Aa=class extends Kn{InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Kn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=oa;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends Kn{};mh.prototype.ValueTypeName="vector";var gh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},$v=new gh,xh=class{constructor(t){this.manager=t!==void 0?t:$v,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},lr=class extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jc=new Zt,Of=new P,Bf=new P,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hf=new Zt,Fr=new P,Qc=new P,yh=class extends Ra{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fr),Qc.copy(n.position),Qc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qc),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf)}},Ca=class extends ao{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},vh=class extends Ra{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Lh="\\[\\]\\.:\\/",qv=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Yv="[^"+Lh.replace("\\.","")+"]",Zv=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Kv=/(WCOD+)?/.source.replace("WCOD",Yv),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Qv=new RegExp("^"+Zv+Kv+Jv+jv+"$"),t1=["material","materials","bones","map"],_h=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qv,"")}static parseTrackName(t){let e=Qv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=_h;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E1=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);function ka(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new _e,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=dd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=dd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function dd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new we(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var pd=new Zt,md=new Ve,gd=new Xe,xd=new P,yd=new P;function W(i,t,{p:e=[0,0,0],r:n=[0,0,0],s=[1,1,1]}={}){let r=i.index?i.toNonIndexed():i.clone();r.deleteAttribute("uv"),gd.set(n[0],n[1],n[2]),md.setFromEuler(gd),xd.set(s[0],s[1],s[2]),yd.set(e[0],e[1],e[2]),pd.compose(yd,md,xd),r.applyMatrix4(pd);let o=new ut(t),a=r.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c[l*3]=o.r,c[l*3+1]=o.g,c[l*3+2]=o.b;return r.setAttribute("color",new we(c,3)),r}function ge(i){let t=ka(i,!1);return t.computeBoundingSphere(),t}var Uh=7,li=()=>(Uh=Uh*16807%2147483647)/2147483647,Jt=(i,t=16,e=12)=>new Re(i,t,e),ee=(i,t,e,n=20)=>new Ae(i,t,e,n),Lt={};function vd(){Uh=7;{let t=[];t.push(W(ee(.42,.38,.16,24),"#e99a45",{p:[0,.08,0]})),t.push(W(ee(.47,.47,.05,10),"#62cf45",{p:[0,.18,0],r:[0,.3,0]})),t.push(W(ee(.45,.45,.13,24),"#6a3418",{p:[0,.26,0]})),t.push(W(new re(.72,.035,.72),"#ffcd2b",{p:[0,.34,0],r:[0,Math.PI/4,0]})),t.push(W(ee(.42,.42,.05,20),"#ff4b3a",{p:[0,.38,0]}));let e=new Re(.45,24,10,0,Math.PI*2,0,Math.PI/2);t.push(W(e,"#f3a64c",{p:[0,.4,0],s:[1,.72,1]}));for(let n=0;n<9;n++){let s=li()*Math.PI*2,r=.12+li()*.22,o=.4+Math.sqrt(Math.max(0,.45*.45-r*r))*.72;t.push(W(Jt(.028,6,4),"#fff4d8",{p:[Math.cos(s)*r,o,Math.sin(s)*r],s:[1,.6,1.6],r:[0,s,0]}))}Lt.burger=ge(t)}{let t=[];t.push(W(new Fe(.27,.14,12,28),"#e7a65a",{})),t.push(W(new Fe(.27,.142,12,28),"#ff7ac0",{p:[0,0,.045],s:[1.02,1.02,.62]}));let e=["#ffffff","#ffe14d","#59d8ff","#7cf07c","#b07cff"];for(let n=0;n<16;n++){let s=li()*Math.PI*2,r=.2+li()*.15;t.push(W(new re(.06,.016,.016),e[n%e.length],{p:[Math.cos(s)*r,Math.sin(s)*r,.135],r:[0,0,li()*3]}))}Lt.donut=ge(t)}{let t=[];t.push(W(ee(.5,.5,.07,3),"#ffd257",{p:[0,0,0],s:[.62,1,1],r:[0,Math.PI/2,0]})),t.push(W(new ci(.07,.48,4,8),"#d6863a",{p:[-.25,.02,0],r:[Math.PI/2,0,0]})),t.push(W(ee(.07,.07,.02,14),"#e2343a",{p:[0,.045,.06]})),t.push(W(ee(.06,.06,.02,14),"#e2343a",{p:[-.12,.045,-.12]})),t.push(W(ee(.055,.055,.02,14),"#e2343a",{p:[.12,.045,-.02]})),t.push(W(ee(.05,.05,.02,14),"#e2343a",{p:[-.1,.045,.16]})),t.push(W(Jt(.03,6,4),"#4fbf45",{p:[.05,.05,-.1]})),t.push(W(Jt(.03,6,4),"#4fbf45",{p:[-.05,.05,.12]})),Lt.pizza=ge(t)}{let t=[];for(let e=0;e<9;e++){let n=(li()-.5)*.26,s=(li()-.5)*.14;t.push(W(new re(.055,.42,.055),"#ffd84a",{p:[n,.36+li()*.08,s],r:[(li()-.5)*.4,0,(li()-.5)*.5]}))}t.push(W(ee(.24,.17,.38,4),"#ff3b48",{p:[0,.19,0],r:[0,Math.PI/4,0]})),t.push(W(new re(.16,.12,.02),"#ffd23f",{p:[0,.2,.152]})),Lt.fries=ge(t)}{let t=[];t.push(W(ee(.08,.12,.38,10),"#a6e86e",{p:[0,.19,0]})),t.push(W(ee(.04,.05,.2,8),"#a6e86e",{p:[.1,.36,0],r:[0,0,-.6]})),t.push(W(ee(.04,.05,.2,8),"#a6e86e",{p:[-.1,.36,0],r:[0,0,.6]})),[[0,.55,0,.22],[.17,.47,.05,.17],[-.17,.47,.05,.17],[.08,.5,-.13,.16],[-.09,.49,-.12,.16],[0,.45,.16,.15]].forEach(([n,s,r,o],a)=>t.push(W(Jt(o,12,9),a%2?"#2f9e4a":"#38b453",{p:[n,s,r]}))),Lt.broccoli=ge(t)}{let t=[];t.push(W(Jt(.3,20,14),"#ff3d5a",{p:[0,.3,0],s:[1,.92,1]})),t.push(W(Jt(.07,8,6),"#ff9aa8",{p:[.12,.42,.2],s:[1,.6,.4]})),t.push(W(ee(.02,.025,.14,6),"#6b3a1e",{p:[0,.6,0],r:[0,0,.2]})),t.push(W(Jt(.08,8,6),"#4fd05a",{p:[.08,.62,0],s:[1.3,.35,.7],r:[0,0,.4]})),Lt.apple=ge(t)}{let t=[];t.push(W(new cn(.13,.7,12),"#ff7a12",{p:[.05,.36,0],r:[Math.PI,0,.75]}));for(let e=0;e<3;e++)t.push(W(new Fe(.1-e*.025,.012,4,12),"#e0600a",{p:[.08-e*.12,.4+e*.12-.12,0],r:[Math.PI/2,.75,0]}));for(let e=0;e<4;e++)t.push(W(new cn(.04,.34,6),e%2?"#3db54a":"#55d062",{p:[-.2-e*.02,.66+e%2*.03,(e-1.5)*.04],r:[(e-1.5)*.3,0,.75+(e-1.5)*.25]}));Lt.carrot=ge(t)}{let t=[];t.push(W(new Ae(.42,.42,.12,16,1,!1,0,Math.PI),"#ff4f6a",{r:[0,Math.PI/2,Math.PI/2],p:[0,.05,0]})),t.push(W(new Ae(.47,.47,.1,16,1,!1,0,Math.PI),"#3fbf55",{r:[0,Math.PI/2,Math.PI/2],p:[0,.04,-.012]}));for(let e=0;e<5;e++){let n=.4+e*.55;t.push(W(Jt(.025,6,4),"#2a1740",{p:[Math.cos(n)*.25,.05+Math.sin(n)*.25,.065],s:[.7,1.2,.5]}))}Lt.melon=ge(t)}{let t=[];t.push(W(ee(.3,.3,.07,28),"#ffb72e",{r:[Math.PI/2,0,0]})),t.push(W(ee(.23,.23,.09,28),"#ffd84f",{r:[Math.PI/2,0,0]}));let e=new Cn;for(let s=0;s<10;s++){let r=s/10*Math.PI*2+Math.PI/2,o=s%2?.06:.14;s===0?e.moveTo(Math.cos(r)*o,Math.sin(r)*o):e.lineTo(Math.cos(r)*o,Math.sin(r)*o)}let n=new Si(e,{depth:.11,bevelEnabled:!1});n.translate(0,0,-.055),t.push(W(n,"#fff3b0",{})),Lt.coin=ge(t)}{let t=[];t.push(W(new Fe(.17,.055,10,24),"#ffc93c",{p:[0,.22,0]})),t.push(W(ee(.045,.045,.5,10),"#ffc93c",{p:[0,-.15,0]})),t.push(W(new re(.14,.06,.06),"#ffb72e",{p:[.07,-.32,0]})),t.push(W(new re(.1,.06,.06),"#ffb72e",{p:[.05,-.2,0]})),t.push(W(Jt(.07,10,8),"#ff5fa2",{p:[0,.22,0],s:[1,1,.6]})),Lt.key=ge(t)}Lt.gem=ge([W(new ro(.28,0),"#ff5fd2",{s:[1,1.3,1]})]);{let t=new Re(1,24,16).toNonIndexed();t.deleteAttribute("uv");let e=t.attributes.position,n=new Float32Array(e.count*3),s=new ut("#2f8cff"),r=new ut("#ffffff"),o=new ut("#ff4b6e"),a=new ut("#ffd23f");for(let c=0;c<e.count;c+=3){let l=(e.getX(c)+e.getX(c+1)+e.getX(c+2))/3,h=(e.getZ(c)+e.getZ(c+1)+e.getZ(c+2))/3,u=(e.getY(c)+e.getY(c+1)+e.getY(c+2))/3,d=Math.atan2(h,l),f=Math.floor((d+Math.PI)/(Math.PI*2)*6)%6,p=[s,r,o,r,a,r][f];Math.abs(u)>.9&&(p=r);for(let _=0;_<3;_++)p.toArray(n,(c+_)*3)}t.setAttribute("color",new we(n,3)),Lt.ball=t}{let t=[];t.push(W(new ci(.28,.9,6,12),"#ff5fb0",{r:[0,0,Math.PI/2],s:[.35,1,1]})),t.push(W(new ci(.2,.7,6,12),"#ffffff",{p:[0,.07,0],r:[0,0,Math.PI/2],s:[.2,1,1]})),t.push(W(ee(.16,.16,.14,14),"#2a1740",{p:[-.62,-.03,0],r:[Math.PI/2,0,0]})),t.push(W(ee(.16,.16,.14,14),"#2a1740",{p:[.62,-.03,0],r:[Math.PI/2,0,0]})),t.push(W(ee(.08,.08,.16,10),"#18f0ff",{p:[-.62,-.03,0],r:[Math.PI/2,0,0]})),t.push(W(ee(.08,.08,.16,10),"#18f0ff",{p:[.62,-.03,0],r:[Math.PI/2,0,0]})),Lt.board=ge(t)}{let t=[];t.push(W(new Fe(.28,.1,10,20,Math.PI),"#ff3b48",{r:[0,0,Math.PI]})),t.push(W(ee(.1,.1,.16,12),"#e9eef7",{p:[-.28,.08,0]})),t.push(W(ee(.1,.1,.16,12),"#e9eef7",{p:[.28,.08,0]})),Lt.magnet=ge(t)}{let t=[],e=["#ff8fc7","#fff1e0","#8fd8ff","#fff1e0","#ffd96b"];for(let n=0;n<5;n++)t.push(W(ee(.5,.5,.42,20),e[n],{p:[0,.21+n*.44,0]})),t.push(W(new Fe(.47,.05,6,20),"#ffffff",{p:[0,.43+n*.44,0],r:[Math.PI/2,0,0]}));t.push(W(Jt(.16,10,8),"#ff3b5c",{p:[0,2.35,0]})),Lt.pillar=ge(t)}{let t=[];t.push(W(ee(.55,.55,1.3,20),"#ff4b6e",{r:[0,0,Math.PI/2]})),t.push(W(ee(.58,.58,.16,20),"#ffd23f",{p:[.62,0,0],r:[0,0,Math.PI/2]})),t.push(W(ee(.58,.58,.16,20),"#ffd23f",{p:[-.62,0,0],r:[0,0,Math.PI/2]})),Lt.hammerHead=ge(t)}{let t=[];t.push(W(new Re(4,14,8,0,Math.PI*2,0,Math.PI/2),"#ffe1a1",{s:[1.3,.35,1]}));for(let e=0;e<6;e++)t.push(W(ee(.22-e*.02,.26-e*.02,.9,8),e%2?"#a5683a":"#8c5530",{p:[Math.sin(e*.25)*.3,1.6+e*.85,0],r:[0,0,-e*.06]}));for(let e=0;e<7;e++){let n=e/7*Math.PI*2;t.push(W(new cn(.5,3.2,4),e%2?"#38c15a":"#2ea84d",{p:[.8+Math.cos(n)*1.2,6.2,Math.sin(n)*1.2],r:[Math.sin(n)*1.25,0,-Math.cos(n)*1.25],s:[1,1,.25]}))}t.push(W(Jt(.35,8,6),"#6b3a1e",{p:[.9,6,.25]})),t.push(W(Jt(.35,8,6),"#6b3a1e",{p:[.6,6,-.3]})),Lt.island=ge(t)}{let t=[];t.push(W(ee(.9,1.1,1.2,14),"#ff4b6e",{p:[0,.4,0]})),t.push(W(ee(.95,.95,.35,14),"#ffffff",{p:[0,.6,0]})),t.push(W(ee(.12,.12,2.4,6),"#ffffff",{p:[0,2,0]})),t.push(W(Jt(.35,10,8),"#ffd23f",{p:[0,3.3,0]})),Lt.buoy=ge(t)}Lt.iceberg=ge([W(new or(3,0),"#f2fbff",{s:[1.4,1.1,1]}),W(new or(2,0),"#cfeeff",{p:[2.5,-.5,1],s:[1,1.3,1]}),W(new cn(1.2,3,5),"#ffffff",{p:[-1,2.8,0]})]),Lt.neon=ge([W(ee(.5,.7,10,6),"#241a5a",{p:[0,5,0]}),W(new Fe(1.1,.12,6,20),"#ff4fd8",{p:[0,7,0],r:[Math.PI/2,0,0]}),W(new Fe(.9,.12,6,20),"#18f0ff",{p:[0,4.5,0],r:[Math.PI/2,0,0]}),W(new ro(.9,0),"#ffe14d",{p:[0,11,0]})]),Lt.planet=ge([W(Jt(4,20,14),"#ff9fd6",{}),W(new Fe(6,.5,4,40),"#ffd36b",{r:[1.2,.3,0],s:[1,1,.2]}),W(Jt(1.2,10,8),"#ffb3e0",{p:[2,2.6,2.3]})]);{let t=[];[[0,0,0,2.2],[2.2,-.3,.3,1.7],[-2.2,-.4,.2,1.6],[1,1.1,-.2,1.5],[-1,.9,.4,1.4],[3.6,-.6,0,1],[-3.6,-.7,0,.95]].forEach(([n,s,r,o])=>t.push(W(Jt(o,12,9),"#ffffff",{p:[n,s,r],s:[1,.8,.8]}))),Lt.cloud=ge(t)}let i=(t,e,{p:n=[0,0,0],r:s=[0,0,0],s:r=[1,1,1]}={})=>{let o=W(t,"#ffffff",{p:n,r:s,s:r}),a=o.attributes.position,c=o.attributes.color,l=new ut;for(let h=0;h<a.count;h++)l.set(e(a.getX(h),a.getY(h),a.getZ(h))),c.setXYZ(h,l.r,l.g,l.b);return o};Lt.floatRing=ge([i(new Fe(2.2,.85,16,48),(t,e)=>Math.floor((Math.atan2(e,t)+Math.PI)/(Math.PI*2)*8)%2?"#ff7ab8":"#ffffff",{r:[-Math.PI/2,0,0]})]),Lt.duck=ge([W(Jt(1.6,24,16),"#ffd93b",{p:[0,.4,0],s:[1.35,.82,1]}),W(new cn(.7,1.3,14),"#ffd93b",{p:[-1.9,1.1,0],r:[0,0,.9]}),W(Jt(1,22,16),"#ffd93b",{p:[1.25,1.85,0]}),W(Jt(.6,16,10),"#ff9a1f",{p:[2.15,1.65,0],s:[1.15,.38,.95]}),W(Jt(.17,10,8),"#1d1420",{p:[1.92,2.15,.5]}),W(Jt(.17,10,8),"#1d1420",{p:[1.92,2.15,-.5]}),W(Jt(.06,8,6),"#ffffff",{p:[2.05,2.24,.56]}),W(Jt(.06,8,6),"#ffffff",{p:[2.05,2.24,-.56]}),W(Jt(.9,16,10),"#ffcc1f",{p:[-.2,.75,1.3],s:[1.2,.55,.3],r:[0,0,-.25]}),W(Jt(.9,16,10),"#ffcc1f",{p:[-.2,.75,-1.3],s:[1.2,.55,.3],r:[0,0,-.25]})]);{let t=i(new Re(1,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),(s,r)=>r>-.35?"#2f7cf6":"#ffffff",{s:[3.2,1.2,1.25]}),e=new Cn;e.moveTo(0,0),e.lineTo(0,5.2),e.lineTo(2.6,.2),e.closePath();let n=new Cn;n.moveTo(0,0),n.lineTo(0,4.2),n.lineTo(-1.8,.2),n.closePath(),Lt.sailboat=ge([t,W(new re(5.6,.25,2.1),"#f5e6c8",{p:[0,.05,0]}),W(ee(.09,.11,6.4,8),"#8c5530",{p:[.3,3.2,0]}),W(new ms(e),"#ffffff",{p:[.45,.6,.02]}),W(new ms(e),"#ffffff",{p:[.45,.6,-.02],r:[0,Math.PI,0],s:[-1,1,1]}),W(new ms(n),"#ff4d6d",{p:[.2,.8,.02]}),W(new ms(n),"#ff4d6d",{p:[.2,.8,-.02],r:[0,Math.PI,0],s:[-1,1,1]}),W(new re(.7,.4,.02),"#ffd23f",{p:[.65,6.3,0]})])}{let t=[W(new Ta(3.2,0),"#c9a27a",{p:[0,-.8,0],s:[1.4,.7,1.4]})];for(let e=0;e<6;e++)t.push(W(ee(1.45-(e+1)*.12,1.45-e*.12,1.5,20),e%2?"#ffffff":"#ff4d6d",{p:[0,1.4+e*1.5,0]}));t.push(W(ee(1,1,.25,20),"#2a1740",{p:[0,10.2,0]})),t.push(W(new Fe(1,.08,6,24),"#2a1740",{p:[0,10.9,0],r:[Math.PI/2,0,0]})),t.push(W(ee(.6,.6,1.2,16),"#fff3a8",{p:[0,10.9,0]})),t.push(W(new cn(.95,1.2,16),"#ff4d6d",{p:[0,12.1,0]})),t.push(W(Jt(.22,8,6),"#ffd23f",{p:[0,12.8,0]})),Lt.lighthouse=ge(t)}{let t=[],e=[[5.2,2.4,"#f6c48c"],[3.9,2.1,"#ffb3cf"],[2.6,1.8,"#f6c48c"]],n=-1.2;e.forEach(([s,r,o],a)=>{t.push(W(ee(s,s,r,40),o,{p:[0,n+r/2,0]})),t.push(W(ee(s+.08,s+.08,.35,40),a===1?"#ffffff":"#ff8fbf",{p:[0,n+r-.1,0]}));let c=Math.round(s*3.2);for(let l=0;l<c;l++){let h=l/c*Math.PI*2+a,u=.35+l*7%5*.12;t.push(W(new ci(.16,u,3,8),a===1?"#ffffff":"#ff8fbf",{p:[Math.cos(h)*(s+.05),n+r-.2-u/2,Math.sin(h)*(s+.05)]}))}for(let l=0;l<10-a*3;l++){let h=l/(10-a*3)*Math.PI*2;t.push(W(Jt(.32,10,8),"#ff3b5c",{p:[Math.cos(h)*(s-.45),n+r+.22,Math.sin(h)*(s-.45)],s:[1,1.2,1]}))}n+=r}),t.push(W(Jt(.75,16,12),"#e8173f",{p:[0,n+.7,0]})),t.push(W(ee(.05,.07,1.2,6),"#3f7a2a",{p:[.25,n+1.6,0],r:[0,0,-.4]})),t.push(W(Jt(.18,8,6),"#ffffff",{p:[-.25,n+1.05,.55]})),Lt.cakeIsland=ge(t)}return Lt.iceCream=ge([i(new cn(2.2,7,24,8),(t,e,n)=>(Math.floor((Math.atan2(n,t)+Math.PI)*4)+Math.floor(e*1.6))%2?"#e8b46a":"#d4964a",{p:[0,1.5,0],r:[Math.PI,0,0]}),W(Jt(2.4,24,16),"#ffb3cf",{p:[0,5.4,0]}),W(Jt(2,20,14),"#fff6e8",{p:[.4,7.4,.2]}),W(Jt(1.6,20,14),"#9ff0c8",{p:[-.2,9,-.1]}),W(Jt(.5,12,8),"#e8173f",{p:[0,10.6,0]})]),Lt.balloon=ge([i(new Re(3,24,16),(t,e,n)=>Math.floor((Math.atan2(n,t)+Math.PI)/(Math.PI*2)*12)%2?"#ffffff":"#c8c0d8",{p:[0,4,0],s:[1,1.15,1]}),W(new cn(2.1,2.2,24,1,!0),"#c8c0d8",{p:[0,.6,0],r:[Math.PI,0,0]}),W(new re(1,.8,1),"#9a6233",{p:[0,-1.3,0]}),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([t,e])=>W(ee(.03,.03,1.6,4),"#6b4a2a",{p:[t*.6,-.3,e*.6],r:[e*.25,0,-t*.25]}))]),Lt.dolphin=ge([i(Jt(1,20,14),(t,e)=>e<-.15?"#eaf6ff":"#5f9fe0",{s:[1.7,.55,.55]}),W(Jt(.35,10,8),"#5f9fe0",{p:[1.75,-.08,0],s:[1.1,.5,.6]}),W(new cn(.35,.7,8),"#4d8ad0",{p:[-.1,.65,0],r:[0,0,-.5],s:[1,1,.3]}),W(Jt(.5,10,8),"#4d8ad0",{p:[-1.9,.05,.35],s:[.7,.12,.8],r:[0,.5,0]}),W(Jt(.5,10,8),"#4d8ad0",{p:[-1.9,.05,-.35],s:[.7,.12,.8],r:[0,-.5,0]}),W(Jt(.09,8,6),"#1d1420",{p:[1.35,.1,.38]}),W(Jt(.09,8,6),"#1d1420",{p:[1.35,.1,-.38]})]),Lt.gull=ge([W(Jt(.3,10,8),"#ffffff",{s:[1.6,.8,.8]}),W(new re(.7,.04,1.5),"#ffffff",{p:[0,.25,.7],r:[.45,0,0]}),W(new re(.7,.04,1.5),"#ffffff",{p:[0,.25,-.7],r:[-.45,0,0]}),W(new re(.5,.05,.4),"#3a3a48",{p:[0,.58,1.4],r:[.45,0,0]}),W(new re(.5,.05,.4),"#3a3a48",{p:[0,.58,-1.4],r:[-.45,0,0]}),W(new cn(.08,.3,6),"#ffb21f",{p:[.55,0,0],r:[0,0,-Math.PI/2]})]),Lt.cube=new re(1,1,1),Lt.puff=new or(1,1),Lt.star=(()=>{let t=new Cn;for(let e=0;e<10;e++){let n=e/10*Math.PI*2+Math.PI/2,s=e%2?.45:1;e===0?t.moveTo(Math.cos(n)*s,Math.sin(n)*s):t.lineTo(Math.cos(n)*s,Math.sin(n)*s)}return new Si(t,{depth:.3,bevelEnabled:!1})})(),Lt}var ho=["burger","donut","pizza","fries"],_d=["broccoli","apple","carrot","melon"],kh={burger:["#f3a64c","#6a3418","#62cf45","#ffcd2b"],donut:["#ff7ac0","#e7a65a","#59d8ff","#ffffff"],pizza:["#ffd257","#e2343a","#d6863a"],fries:["#ffd84a","#ff3b48"],broccoli:["#38b453","#2f9e4a","#a6e86e"],apple:["#ff3d5a","#4fd05a","#ff9aa8"],carrot:["#ff8a1f","#45c24f"],melon:["#ff4f6a","#3fbf55"]};function Nh(i,t){let e=`chest_${i}${t?"_open":""}`;if(Lt[e])return Lt[e];let n={wood:["#c07a3a","#8a5128","#ffd23f"],silver:["#b9c6e0","#7f8db0","#5ac8fa"],gold:["#ffc93c","#e0a21c","#ff5fa2"],key:["#9b5cff","#6b3ccf","#ffd23f"]}[i]||["#c07a3a","#8a5128","#ffd23f"],s=[];s.push(W(new re(1.2,.62,.8),n[0],{p:[0,.31,0]}));for(let c of[-.42,.42])s.push(W(new re(.12,.64,.84),n[2],{p:[c,.31,0]}));s.push(W(new re(1.24,.08,.84),n[1],{p:[0,.62,0]}));let r=[];r.push(W(new Ae(.4,.4,1.2,20,1,!1,0,Math.PI),n[0],{r:[0,0,Math.PI/2],s:[1,1,1]}));for(let c of[-.42,.42])r.push(W(new Ae(.42,.42,.12,20,1,!1,0,Math.PI),n[2],{p:[c,0,0],r:[0,0,Math.PI/2]}));let o=ge(r);if(t?(o.translate(0,0,.4),o.rotateX(-1.9),o.translate(0,.66,-.4)):o.translate(0,.66,0),s.push(o),s.push(W(new re(.2,.26,.08),n[2],{p:[0,t?.5:.62,.42]})),s.push(W(Jt(.05,8,6),"#2a1740",{p:[0,t?.48:.6,.47]})),t){s.push(W(Jt(.5,16,10),"#ffe680",{p:[0,.6,0],s:[1,.35,.65]}));for(let c=0;c<7;c++)s.push(W(ee(.12,.12,.04,14),"#ffc93c",{p:[-.36+c*.12,.75+c%2*.05,-.05+c%3*.08],r:[Math.PI/2-.4,0,(c-3)*.2]}))}let a=ge(s);return Lt[e]=a,a}function Md(i){return .5*(1-Math.cos(i*Math.PI*2))}function bd(i,t,e=140){let n=Math.ceil((i+e- -30)/.5)+2,s=new Float32Array(n),r=new Float32Array(n);for(let o=0;o<n;o++){let a=-30+o*.5;for(let c of t){if(a<=c.d||a>=c.d+c.len)continue;let l=(a-c.d)/c.len;c.kind==="hill"?r[o]+=c.amp*Md(l):c.kind==="curve"?s[o]+=c.amp*Md(l):c.kind==="wiggle"&&(s[o]+=c.amp*Math.sin(l*Math.PI*2)*Math.sin(l*Math.PI))}}return{xo:s,h:r,n,features:t}}var hi={x:0,y:0,dx:0,dy:0};function dr(i,t){if(!i)return hi.x=hi.y=hi.dx=hi.dy=0,hi;let e=(t- -30)/.5,n=Math.floor(e);n<0&&(n=0),n>i.n-2&&(n=i.n-2);let s=Math.max(0,Math.min(1,e-n));return hi.x=i.xo[n]+(i.xo[n+1]-i.xo[n])*s,hi.y=i.h[n]+(i.h[n+1]-i.h[n])*s,hi.dx=(i.xo[n+1]-i.xo[n])/.5,hi.dy=(i.h[n+1]-i.h[n])/.5,hi}function Na(i,t,e,n,s){let r=dr(i,e),o=Math.sqrt(1+r.dx*r.dx);return s.x=r.x+t/o,s.y=r.y+n,s.z=-e+t*r.dx/o,s}function Zi(i,t){return-Math.atan(dr(i,t).dx)}function wd(i,t){return Math.atan(dr(i,t).dy)}function uo(i,t){return dr(i,t).y}function Ed(i,t,e){let n=[],r=t-34;if(r<=74)return n;let o=Math.min(1,(i-1)/12),a=34+e()*15,c=e()<.5?-1:1;for(;a<r-50;){let l=55+e()*45;if(a+l>r)break;let h=e()<.35+.2*o,u=(h?2.6+e()*1.6:3.2+e()*2.6)*(.95+.35*o)*c;n.push({kind:h?"wiggle":"curve",d:a,len:l,amp:u}),c=-c,a+=l+8+e()*30}for(a=44+e()*25;a<r-40;){let l=38+e()*34;if(a+l>r)break;let u=i>=2&&e()<.33?-(.9+e()*.6):(1.8+e()*1.6)*(1+.45*o);n.push({kind:"hill",d:a,len:l,amp:u}),a+=l+6+e()*30}return n}function Fa(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fh(i){if(i%5===0)return"boss";if(i===1)return"smash";if(i===2)return"squeeze";if(i===3)return"scale";let t=["smash","squeeze","smash","scale","squeeze","scale","smash","squeeze"];return t[(i*7+3)%t.length]}function Oh(i){let t=Math.floor(i/5);return Math.min(260,105+t*14)}var Ki=be.TRACK_W/2;function Sd(i){let t=Fa(i*7919+13),e=y=>y[Math.floor(t()*y.length)],n=(y,v)=>y+t()*(v-y),s=(y,v)=>Math.floor(n(y,v+1)),r=Fh(i),o=330+Math.min(260,i*9),a=12.5+Math.min(5.5,(i-1)*.14),c={level:i,length:o,speed:a,theme:Tr(i),goal:{type:r,target:0},items:[],coins:[],gates:[],walls:[],balls:[],hammers:[],gaps:[],pads:[],ramps:[],powers:[],keys:[]};r==="scale"&&(c.goal.target=5*s(16,Math.min(40,20+i))),r==="boss"&&(c.goal.target=Oh(i));let l=y=>i>=y,h=r==="squeeze"?-1:1,u=(y,v,S,D=0)=>c.items.push({k:y,x:v,d:S,y:D}),d=()=>e(ho),f=()=>e(_d),p=(y,v,S=.9)=>c.coins.push({x:y,d:v,y:S}),_={line(y){let v=e([-2.6,-1.3,0,1.3,2.6]),S=t()<.5,D=s(5,8),U=S?d():f();for(let k=0;k<D;k++)u(U,v,y+k*2.3);return D*2.3+6},split(y){let v=s(5,8),S=t()<.5,D=d(),U=f();for(let k=0;k<v;k++)u(D,S?-2.2:2.2,y+k*2.3),u(U,S?2.2:-2.2,y+k*2.3);return v*2.3+6},zigzag(y){let v=s(8,12),S=t()<.5?d():f(),D=t()*6;for(let U=0;U<v;U++)u(S,Math.sin(U*.55+D)*2.8,y+U*2);return v*2+6},row(y){let v=t()<.55,S=d(),D=f(),U=s(1,3);for(let k=0;k<U;k++)for(let X=0;X<5;X++){let H=v?(X+k)%2===0?S:D:k%2===0?S:D;u(H,-3.2+X*1.6,y+k*3.2)}return U*3.2+7},pyramid(y){let v=e([-2.2,0,2.2]),S=t()<.6?d():f();u(S,v-.55,y),u(S,v+.55,y),u(S,v,y,.75);let D=S==="burger"||ho.includes(S)?f():d(),U=v===0?e([-2.6,2.6]):-v;return u(D,U-.55,y+1),u(D,U+.55,y+1),u(D,U,y+1,.75),9},coins(y){let v=e([-2.6,-1.3,0,1.3,2.6]),S=s(6,10);for(let D=0;D<S;D++)p(v,y+D*1.7);return S*1.7+4},gate(y){return c.gates.push({d:y+2,opts:g(),mystery:!1}),16},gate2(y){c.gates.push({d:y+2,opts:g(),mystery:!1}),c.gates.push({d:y+15,opts:g(),mystery:!1});for(let v=0;v<4;v++)p(e([-2.6,0,2.6]),y+6+v*1.6);return 29},gate1(y){let v=e([[{op:"+",v:10},{op:"+",v:25}],[{op:"+",v:15},{op:"x",v:2}],[{op:"x",v:2},{op:"+",v:5}],[{op:"+",v:30},{op:"+",v:10}]]).map(S=>({...S}));return c.gates.push({d:y+2,opts:v,mystery:!1}),16},wall(y){let v=t()<.5,D=Math.round(((r==="squeeze"?45:60)+Math.min(140,i*4)+s(-10,30))/5)*5;c.walls.push({d:y+3,x0:v?-Ki+2.6:-Ki,x1:v?Ki:Ki-2.6,req:D});let U=v?1.2:-1.2;for(let k=0;k<5;k++)p(U,y+6+k*1.6);return 16},balls(y){let v=i>14&&t()<.5?2:1;for(let S=0;S<v;S++)c.balls.push({d:y+4+S*9,x:0,amp:n(2.2,3),freq:n(1.1,1.8),phase:t()*6});for(let S=0;S<4;S++)p(e([-2.6,2.6]),y+2+S*3);return 10+v*9},hammer(y){c.hammers.push({d:y+4,phase:t()*6,speed:n(1.6,2.3)});for(let v=0;v<4;v++)u(t()<.5?d():f(),e([-2.8,2.8]),y+1+v*2.2);return 14},gap(y){let v=e([-1.6,0,1.6]),S=n(1.15,1.7);return c.gaps.push({d:y+4,x:v,w:S}),13},pads(y){let v=s(14,22),S=t()<.5;return c.pads.push({d:y,len:v,x0:S?-Ki:.15,x1:S?-.15:Ki,kind:"gym"}),c.pads.push({d:y,len:v,x0:S?.15:-Ki,x1:S?Ki:-.15,kind:"buffet"}),v+7},ramp(y){let v=e([-2.2,0,2.2]);c.ramps.push({d:y+2,x:v});for(let S=0;S<9;S++){let D=S/8;p(v,y+6+S*2.2,1.2+Math.sin(D*Math.PI)*4.2)}return 30},power(y){c.powers.push({d:y+2,x:e([-2.2,0,2.2]),kind:t()<.6?"board":"magnet"});for(let v=0;v<8;v++)p(e([-2.8,-1.4,0,1.4,2.8]),y+8+v*2.2);return 24}};function g(){let y=Math.min(1.8,1+i*.03),v=U=>Math.round(U*y/5)*5,S=[[{op:"+",v:v(20)},{op:"-",v:v(15)}],[{op:"+",v:v(30)},{op:"-",v:v(25)}],[{op:"x",v:2},{op:"\xF7",v:2}],[{op:"+",v:v(15)},{op:"x",v:2}],[{op:"-",v:v(15)},{op:"\xF7",v:2}],[{op:"+",v:v(40)},{op:"-",v:v(10)}],[{op:"-",v:v(35)},{op:"+",v:v(10)}]];l(9)&&i!==10&&S.push([{op:"x",v:3},{op:"-",v:v(30)}],[{op:"\xF7",v:3},{op:"+",v:v(25)}]);let D=e(S).map(U=>({...U}));return t()<.5&&D.reverse(),i>=10&&t()<.3&&D.splice(1,0,h>0?{op:"+",v:v(10)}:{op:"-",v:v(10)}),l(13)&&t()<.25&&(D[Math.floor(t()*D.length)]={op:"?",v:0}),D}let m=[],x=(y,v)=>{for(let S=0;S<v;S++)m.push(y)};r==="smash"||r==="boss"?(x("line",3),x("row",3),x("pyramid",2),x("zigzag",2),x("split",2)):r==="squeeze"?(x("line",3),x("row",3),x("pyramid",2),x("zigzag",2),x("split",3)):(x("line",2),x("row",2),x("split",4),x("zigzag",2),x("pyramid",1)),x("coins",2),l(2)&&x("gate",6),l(4)&&x("gate2",2),l(3)&&x("wall",r==="smash"||r==="boss"?3:2),l(4)&&x("balls",2),l(7)&&x("pads",2),l(8)&&x("power",1),l(9)&&x("ramp",2),l(11)&&x("hammer",2),l(12)&&x("gap",r==="squeeze"?3:1);let b=22,M="",I=0;if(i===1){let y=["row","gate1","line","coins","pyramid","gate1","zigzag","row","gate1","pyramid","coins","split","row","gate1","line","row"],v=0;for(;b<o-20;){let S=y[v++%y.length];b+=_[S](b)}}else for(;b<o-22;){let y=e(m),v=0;for(;y===M&&v++<5||(y==="gate"||y==="gate2")&&I<22&&v++<8;)y=e(m);l(2)&&I>48&&(y="gate");let S=_[y](b);y==="gate"||y==="gate2"?I=0:I+=S,M=y,b+=S}l(2)?c.gates.push({d:o-12,opts:g()}):_.gate1(o-14);let R=Fa(i*31337+7);c.path=bd(o,Ed(i,o,R));let w=i%4===2?2:1;for(let y=0;y<w;y++)for(let v=0;v<20;v++){let S=o*(.3+t()*.55),D=e([-2.4,0,2.4]);if(!(c.walls.some(k=>Math.abs(S-k.d)<3)||c.gates.some(k=>Math.abs(S-k.d)<3)||c.gaps.some(k=>Math.abs(S-k.d)<3)||c.keys.some(k=>Math.abs(S-k.d)<25))){c.keys.push({d:S,x:D});break}}let T=(y,v)=>c.walls.some(S=>Math.abs(v-S.d)<1.6&&y>S.x0-.5&&y<S.x1+.5)||c.gaps.some(S=>Math.abs(v-S.d)<1.8)||c.gates.some(S=>Math.abs(v-S.d)<1.4)||c.ramps.some(S=>v>S.d-1.5&&v<S.d+2.5&&Math.abs(y-S.x)<1.6)||c.pads.some(S=>v>S.d-1&&v<S.d+S.len+1)||c.keys.some(S=>Math.abs(v-S.d)<1.2&&Math.abs(y-S.x)<1.2);return c.items=c.items.filter(y=>y.d<o-4&&!T(y.x,y.d)),c.coins=c.coins.filter(y=>y.d<o-4&&(y.y>2||!T(y.x,y.d))),c.items.sort((y,v)=>y.d-v.d),c.coins.sort((y,v)=>y.d-v.d),c.gates.sort((y,v)=>y.d-v.d),c}function Bh(i,t){switch(t.op){case"+":return i+t.v;case"-":return i-t.v;case"x":return i*t.v;case"\xF7":return i/t.v;default:return i}}function Td(i=Math.random){let t=[{op:"+",v:40},{op:"-",v:30},{op:"x",v:2},{op:"\xF7",v:2},{op:"+",v:60},{op:"-",v:50}];return t[Math.floor(i()*t.length)]}var Ti=0,ji=1,pr=2,Ga=3;var oe=(i,t,e)=>i+(t-i)*e,Va=i=>Math.max(0,Math.min(1,i)),Le=(i,t,e)=>{let n=Va((e-i)/(t-i));return n*n*(3-2*n)},Hh=.86,zh=.85,Oa=.24;function Pd(i){if(i<=zh)return i*Hh;let t=(i-zh)/Oa,e=t<1?Oa*(t*t*t-t*t*t*t/2):Oa*.5+(i-zh-Oa);return i*Hh+(1-Hh)*e}function e1(i){for(let t=1;t<i.length;t+=3)i[t]=Pd(i[t]);return i}function n1(i){let t=i==="boy",e=t?.205:.185,n={pelvis:[0,1.02,0],spine:[0,1.2,0],chest:[0,1.4,0],neck:[0,1.585,-.005],head:[0,1.68,0],headC:[0,1.785,.012]};for(let s of[1,-1]){let r=s>0?"L":"R";n["shoulder"+r]=[s*e,1.522,-.01],n["elbow"+r]=[s*(e+.185),1.315,-.02],n["wrist"+r]=[s*(e+.345),1.125,0],n["hand"+r]=[s*(e+.405),1.05,.012],n["hip"+r]=[s*(t?.09:.095),.965,0],n["knee"+r]=[s*.11,.54,.015],n["ankle"+r]=[s*.115,.095,-.02],n["toe"+r]=[s*.12,.025,.12]}return n}var fo=["root","hips","spine","chest","neck","head","upperArmL","forearmL","handL","upperArmR","forearmR","handR","thighL","shinL","footL","thighR","shinR","footR"],i1={hips:"root",spine:"hips",chest:"spine",neck:"chest",head:"neck",upperArmL:"chest",forearmL:"upperArmL",handL:"forearmL",upperArmR:"chest",forearmR:"upperArmR",handR:"forearmR",thighL:"hips",shinL:"thighL",footL:"shinL",thighR:"hips",shinR:"thighR",footR:"shinR"},s1=Object.fromEntries(fo.map((i,t)=>[i,t]));function r1(i){return{root:[0,0,0],hips:i.pelvis,spine:i.spine,chest:i.chest,neck:i.neck,head:i.head,upperArmL:i.shoulderL,forearmL:i.elbowL,handL:i.wristL,upperArmR:i.shoulderR,forearmR:i.elbowR,handR:i.wristR,thighL:i.hipL,shinL:i.kneeL,footL:i.ankleL,thighR:i.hipR,shinR:i.kneeR,footR:i.ankleR}}function Ld(i){let t=r1(i),e={};for(let n of fo){let s=new Zr;s.name=n,e[n]=s}for(let n of fo){if(n==="root")continue;let s=i1[n],r=t[n],o=t[s];e[n].position.set(r[0]-o[0],r[1]-o[1],r[2]-o[2]),e[s].add(e[n])}return{bones:e,list:fo.map(n=>e[n]),skeleton:new ya(fo.map(n=>e[n]))}}var Wh=class{constructor(){this.parts=[]}add(t,e=!1){let n=(c,l,h)=>{let u=t(c,l,h);return e1(u.pos),u},s=n(0,0,0),r=n(1,0,0),o=n(0,1,0),a=n(0,0,1);this.parts.push({base:s,fat:r,thin:o,jig:a,cloth:e})}build(){let t=0,e=0;for(let M of this.parts)t+=M.base.pos.length/3,e+=M.base.idx.length;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t*3),c=new Float32Array(t*3),l=new Uint16Array(t*4),h=new Float32Array(t*4),u=new Uint8Array(t),d=new Float32Array(t),f=t>65535?new Uint32Array(e):new Uint16Array(e),p=0,_=0,g=-1;for(let M of this.parts){let I=M.base;M.cloth&&g<0&&(g=_);let R=I.pos.length/3;for(let w=0;w<R*3;w++)n[p*3+w]=I.pos[w],a[p*3+w]=M.fat.pos[w],c[p*3+w]=M.thin.pos[w],s[p*3+w]=M.fat.pos[w]-I.pos[w],r[p*3+w]=M.thin.pos[w]-I.pos[w],o[p*3+w]=M.jig.pos[w]-I.pos[w];for(let w=0;w<R;w++){let T=I.w[w],y=0;for(let[,v]of T)y+=v;for(let v=0;v<4;v++)v<T.length&&(l[(p+w)*4+v]=s1[T[v][0]],h[(p+w)*4+v]=T[v][1]/y);u[p+w]=typeof I.region=="function"?I.region(w):I.region,d[p+w]=I.cheek?I.cheek[w]:0}for(let w=0;w<I.idx.length;w++)f[_+w]=I.idx[w]+p;p+=R,_+=I.idx.length}let m=new _e;m.setAttribute("position",new we(n,3)),m.setIndex(new we(f,1)),m.computeVertexNormals();let x=m.attributes.normal.array,b=M=>{let I=new _e;I.setAttribute("position",new we(M,3)),I.setIndex(new we(f,1)),I.computeVertexNormals();let R=I.attributes.normal.array,w=new Float32Array(R.length);for(let T=0;T<R.length;T++)w[T]=R[T]-x[T];return w};return m.setAttribute("skinIndex",new er(l,4)),m.setAttribute("skinWeight",new zt(h,4)),m.morphAttributes.position=[new zt(s,3),new zt(r,3),new zt(o,3)],m.morphAttributes.normal=[new zt(b(a),3),new zt(b(c),3),new zt(new Float32Array(t*3),3)],m.morphTargetsRelative=!0,g<0&&(g=e),m.addGroup(0,g,0),m.addGroup(g,e-g,1),m.computeBoundingSphere(),m.boundingSphere.radius+=1.2,{geo:m,region:u,cheek:d,n:t}}};function Dd(i,t,e,n,s=0){let r=[];for(let o=0;o<i-1;o++)for(let a=0;a<t;a++){let c=s+o*t+a,l=s+o*t+(a+1)%t,h=s+(o+1)*t+a,u=s+(o+1)*t+(a+1)%t;r.push(c,h,l,l,h,u)}return r}function Ud(i,t){let e=[],n=i.length;for(let s=0;s<n-1;s++){let r=i[Math.max(0,s-1)],o=i[s],a=i[s+1],c=i[Math.min(n-1,s+2)];for(let l=0;l<t;l++){let h=l/t,u=h*h,d=u*h;e.push(o.map((f,p)=>.5*(2*o[p]+(-r[p]+a[p])*h+(2*r[p]-5*o[p]+4*a[p]-c[p])*u+(-r[p]+3*o[p]-3*a[p]+c[p])*d)))}}return e.push(i[n-1].slice()),e}var kd=[[1.625,.045,.045,.045,-.005,1.9,2,1.9],[1.595,.07,.055,.055,-.008,2.1,2.2,2],[1.565,.135,.068,.066,-.012,2.3,2.2,2.1],[1.53,.172,.08,.074,-.012,2.35,2.3,2.3],[1.47,.164,.098,.082,-.006,2.6,2.8,2.6],[1.4,.152,.104,.088,0,2.6,3,2.8],[1.33,.133,.092,.084,0,3.1,4,3.1],[1.24,.113,.08,.075,0,3.6,5.6,3.5],[1.14,.126,.083,.08,0,3.8,6.3,3.7],[1.05,.158,.088,.098,-.004,3.3,5,3.9],[.97,.158,.082,.1,-.01,3,3.6,4],[.91,.13,.07,.08,-.01,2.6,2.8,3.2],[.875,.075,.045,.05,-.01,2.2,2.2,2.4],[.858,.01,.008,.008,-.01,1,1,1]],o1=[[1.625,.055,.055,.055,-.005,1.8,1.9,1.8],[1.595,.085,.06,.06,-.008,2,2,1.9],[1.565,.16,.075,.072,-.012,2.2,2.1,2],[1.53,.196,.088,.08,-.012,2.25,2.2,2.2],[1.47,.182,.1,.088,-.006,2.1,2.5,2.3],[1.4,.168,.1,.09,0,2.4,3,2.6],[1.33,.152,.092,.086,0,2.8,4.2,3],[1.24,.135,.088,.08,0,3.2,5.6,3.3],[1.14,.135,.09,.082,0,3.4,6.2,3.4],[1.05,.145,.088,.092,-.004,3.1,4.8,3.6],[.97,.142,.08,.092,-.01,2.8,3.4,3.6],[.91,.122,.068,.076,-.01,2.5,2.7,3],[.875,.075,.045,.05,-.01,2.2,2.2,2.4],[.858,.01,.008,.008,-.01,1,1,1]],pn=56;function po(i,t,e,n,s,r,o){let[a,c,l,h,u,d,f,p]=i,_=1-.2*n*(a<1.5&&a>.9?1:.3),g=c*oe(1,d,e)*_,m=l*oe(1,f,e)*_,x=h*oe(1,p,e)*_,b=Math.sin(t),M=Math.cos(t),I=oe(x,m,Le(-.35,.35,M)),R=g*b,w=u+I*M,T=a;if(s){let y=1+e*1.6,v=.032*(1+e*1.3);for(let S of[1,-1]){let D=Math.exp(-(((R-S*.066*y)/(.05*y))**2)-((a-1.405)/(.05+e*.03))**2)*Math.max(0,M)**1.4;w+=v*D}}if(o){let y=Math.exp(-(((a-1.15)/.13)**2))*Math.max(0,M);w+=.06*y,T-=.04*y}if(r){let y=b/Math.max(g,1e-4),v=M/Math.max(I,1e-4),S=Math.hypot(y,v)||1;R+=y/S*r,w+=v/S*r}return[R,T,w]}function Xh(i){return i>1.6?[["neck",Le(1.6,1.64,i)],["chest",1-Le(1.6,1.64,i)]]:i>1.32?[["chest",1]]:i>1.2?[["chest",Le(1.2,1.32,i)],["spine",1-Le(1.2,1.32,i)]]:i>1.06?[["spine",Le(1.06,1.2,i)],["hips",1-Le(1.06,1.2,i)]]:[["hips",1]]}function Ba(i,{yTop:t=9,yBot:e=-9,margin:n=0,region:s=Ti,roll:r=!1,skirtTo:o=null,flare:a=.26}={}){let c=i!=="boy",h=Ud(c?kd:o1,5).filter(u=>u[0]<=t+1e-6&&u[0]>=e-1e-6);return(u,d,f)=>{let p=[],_=[],g=[],m=[],x=h.slice(),b=null;if(o!=null){x=h.filter(y=>y[0]>=.94);let w=x[x.length-1],T=16;for(let y=1;y<=T;y++){let v=y/T,S=oe(w[0],o,v);x.push([S,w[1],w[2],w[3],w[4],w[5],w[6],w[7],v])}b={w:0,f:0,b:0}}let M=[];if(b){for(let w of x){let T=1-.2*d,y=w[1]*oe(1,w[5],u)*T,v=w[2]*oe(1,w[6],u)*T,S=w[3]*oe(1,w[7],u)*T;w[0]<1.36&&(y=Math.max(y,b.w),v=Math.max(v,b.f),S=Math.max(S,b.b));let D=Le(1.13,1,w[0]);y=Math.max(y,(.205+.33*u)*D),v=Math.max(v,.1*D),S=Math.max(S,.115*D),w[0]<1.36&&(b.w=y,b.f=v,b.b=S),M.push([y,v,S])}for(let w=0;w<4;w++){let T=M.map(y=>y.slice());for(let y=1;y<M.length-1;y++)if(!(x[y][0]>=1.36))for(let v=0;v<3;v++)M[y][v]=Math.max(T[y][v],.25*T[y-1][v]+.5*T[y][v]+.25*T[y+1][v])}}for(let w=0;w<x.length;w++){let T=x[w],y=T;if(b){let v=Math.pow(Va((1.08-y[0])/(1.08-o)),1.7),S=1+v*a*1.25,[D,U,k]=M[w];y=[y[0],D*S,U*(1+v*a),k*S,y[4],1,1,1]}m.push(y[0]);for(let v=0;v<pn;v++){let S=v/pn*Math.PI*2,D;if(!b||T[0]>=1.36)D=po(T,S,u,d,c,n,f);else if(D=po(y,S,0,0,!1,n,0),T[8]===void 0){let k=po(T,S,u,d,c,n,f),X=Math.hypot(D[0],D[2]-y[4]);Math.hypot(k[0],k[2]-y[4])>X&&(D=k)}p.push(...D);let U=Xh(y[0]);if(o!=null&&y[0]<1){let k=Va((1-y[0])/(1-o)),X=Math.max(0,Math.cos(S)),H=k*(.25+.45*X)*(.55+.45*Math.abs(Math.sin(S))),Q=Math.sin(S),z=Va(.5+Q*1.5);U=[["hips",1-H],["thighL",H*z],["thighR",H*(1-z)]]}_.push(U),g.push(0)}}let I=x.length;if(r)for(let w of[0,I-1]){let T=x[w],y=w===0?-1:1;for(let v=0;v<pn;v++){let S=v/pn*Math.PI*2,D=po(T,S,u,d,c,n-.012,f);D[1]+=y*.012,p.push(...D),_.push(_[w*pn+v]),g.push(-1)}}let R=Dd(I,pn,!1,!1);if(r){let w=I*pn,T=w+pn;for(let y=0;y<pn;y++){let v=(y+1)%pn;R.push(w+y,y,w+v,w+v,y,v);let S=(I-1)*pn;R.push(S+y,T+y,S+v,S+v,T+y,T+v)}}else if(t>=1.62){let w=p.length/3,T=x[0];p.push(0,T[0]+.005,T[4]),_.push(Xh(T[0])),g.push(0);for(let y=0;y<pn;y++)R.push(w,y,(y+1)%pn)}if(e<=.86&&o==null){let w=p.length/3,T=x[I-1];p.push(0,T[0]-.004,T[4]),_.push([["hips",1]]),g.push(0);let y=(I-1)*pn;for(let v=0;v<pn;v++)R.push(y+v,w,y+(v+1)%pn)}return{pos:new Float32Array(p),idx:R,w:_,region:s,cheek:Float32Array.from(g)}}}function a1(i){let t=[0,0,1];Math.abs(i[2])>.9&&(t=[1,0,0]);let e=[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],n=Math.hypot(...e);e=e.map(r=>r/n);let s=[e[1]*i[2]-e[2]*i[1],e[2]*i[0]-e[0]*i[2],e[0]*i[1]-e[1]*i[0]];return n=Math.hypot(...s),s=s.map(r=>r/n),s[2]<0&&(s=s.map(r=>-r)),e=[s[1]*i[2]-s[2]*i[1],s[2]*i[0]-s[0]*i[2],s[0]*i[1]-s[1]*i[0]],[e,s]}function Ji(i,t,e,{rings:n=34,segs:s=26,region:r=Ti,margin:o=0,t0:a=0,t1:c=1,capStart:l=!1,capEnd:h=!0,startIn:u=0}={}){let d=i.map(g=>g.slice());if(u){let g=[d[0][0]-d[1][0],d[0][1]-d[1][1],d[0][2]-d[1][2]],m=Math.hypot(...g);d[0]=[d[0][0]+g[0]/m*u,d[0][1]+g[1]/m*u,d[0][2]+g[2]/m*u]}let f=[0];for(let g=1;g<d.length;g++)f.push(f[g-1]+Math.hypot(d[g][0]-d[g-1][0],d[g][1]-d[g-1][1],d[g][2]-d[g-1][2]));let p=f[f.length-1],_=g=>{let m=g*p,x=1;for(;x<f.length-1&&f[x]<m;)x++;let b=(m-f[x-1])/Math.max(1e-6,f[x]-f[x-1]),M=d[x-1],I=d[x],R=[I[0]-M[0],I[1]-M[1],I[2]-M[2]],w=Math.hypot(...R);return[[M[0]+(I[0]-M[0])*b,M[1]+(I[1]-M[1])*b,M[2]+(I[2]-M[2])*b],R.map(T=>T/w)]};return(g,m)=>{let x=[],b=[],M=[];for(let T=0;T<n;T++)M.push(oe(a,c,T/(n-1)));let I=0,R=(T,y=1,v=0)=>{let[S,D]=_(T),[U,k]=a1(D),[X,H,Q=0]=t(T,g,m);for(let z=0;z<s;z++){let Y=z/s*Math.PI*2,j=Math.cos(Y),pt=Math.sin(Y),Nt=j<0?-j*Q:0,$t=(X+o)*y,$=(H+o+Nt)*y;x.push(S[0]+U[0]*pt*$t+k[0]*j*$+D[0]*v,S[1]+U[1]*pt*$t+k[1]*j*$+D[1]*v,S[2]+U[2]*pt*$t+k[2]*j*$+D[2]*v),b.push(e(T))}I++};for(let T of M)R(T);if(h){let[T]=t(c,g,m);for(let y of[.92,.72,.4])R(c,y,Math.sqrt(1-y*y)*(T+o))}let w=Dd(I,s,!1,!1);if(h){let[T,y]=_(c),[v]=t(c,g,m),S=x.length/3;x.push(T[0]+y[0]*(v+o),T[1]+y[1]*(v+o),T[2]+y[2]*(v+o)),b.push(e(c));let D=(I-1)*s;for(let U=0;U<s;U++)w.push(D+U,S,D+(U+1)%s)}if(l){let[T]=_(a),y=x.length/3;x.push(T[0],T[1],T[2]),b.push(e(a));for(let v=0;v<s;v++)w.push(y,v,(v+1)%s)}return{pos:new Float32Array(x),idx:w,w:b,region:r}}}function c1(i){let t=i==="boy",e=new Re(1,48,34),n=e.attributes.position.array.slice(),s=Array.from(e.index.array);e.dispose();let r=[.102,.128,.118],o=[0,1.785,.012];return a=>{let c=new Float32Array(n.length),l=new Float32Array(n.length/3);for(let u=0;u<n.length;u+=3){let d=n[u],f=n[u+1],p=n[u+2],_=Le(.05,-.95,f);if(d*=1-(t?.16:.24)*_+a*.45*_,p*=1-.06*_+a*.3*_,p>0&&(p+=.08*Math.exp(-((d/.35)**2)-((f+.72)/.25)**2)),p>0&&(p+=.15*Math.exp(-((d/.11)**2)-((f+.05)/.2)**2)*p),f<-.55){let g=Le(-.55,-.95,f);f-=a*.25*g,p+=a*.2*g*Math.max(0,p+.3)}c[u]=o[0]+d*r[0],c[u+1]=o[1]+f*r[1],c[u+2]=o[2]+p*r[2];for(let g of[1,-1]){let m=(n[u]-g*.56)/.26,x=(n[u+1]+.3)/.2;n[u+2]>.3&&(l[u/3]=Math.max(l[u/3],Math.exp(-(m*m+x*x))))}}let h=Array.from({length:n.length/3},(u,d)=>{let f=Le(1.6,1.745,c[d*3+1]);return f>=.999?[["head",1]]:[["neck",1-f],["head",f]]});return{pos:c,idx:s,w:h,region:Ti,cheek:l}}}function Ha(i,t,e,n,{seg:s=20,fatScale:r=1.25,rot:o=null}={}){let a=new Re(1,s,Math.max(8,Math.round(s*.7)));o&&a.rotateX(o[0]).rotateY(o[1]).rotateZ(o[2]);let c=a.attributes.position.array.slice(),l=Array.from(a.index.array);return a.dispose(),h=>{let u=oe(1,r,h),d=new Float32Array(c.length);for(let f=0;f<c.length;f+=3)d[f]=i[0]+c[f]*t[0]*u,d[f+1]=i[1]+c[f+1]*t[1]*(.5+.5*u),d[f+2]=i[2]+c[f+2]*t[2]*u;return{pos:d,idx:l,w:Array.from({length:c.length/3},()=>[[e,1]]),region:n}}}function Ad(i){return(t,e,n)=>{let s=oe(i?.092:.09,i?.06:.056,Le(0,.46,t)),r=.016*Math.exp(-(((t-.66)/.1)**2)),o=oe(.052,.031,Le(.52,1,t))+r*.6,a=t<.5?s:oe(s,o,Le(.44,.56,t)),c=t<.5?oe(3,2.2,t/.5):oe(2.2,1.5,(t-.5)/.5);return a*=oe(1,c,e)*(1-.18*n),[a,a*.97,r*oe(1,2,e)]}}function Rd(i){return i<.08?[["hips",1-Le(0,.08,i)],["thigh",Le(0,.08,i)]]:i<.45?[["thigh",1]]:i<.56?[["thigh",1-Le(.45,.56,i)],["shin",Le(.45,.56,i)]]:i<.96?[["shin",1]]:[["shin",.6],["foot",.4]]}function Cd(i){let t=i?1.12:1;return(e,n,s)=>{let r=oe(.05,.036,Le(.05,.5,e))*t,o=(oe(.036,.024,Le(.55,1,e))+.006*Math.exp(-(((e-.66)/.1)**2)))*t,a=e<.53?r:oe(r,o,Le(.48,.58,e)),c=e<.53?oe(2.7,2.2,e/.53):oe(2.1,1.45,(e-.53)/.47);return a*=oe(1,c,n)*(1-.15*s),[a,a*.95,0]}}function Id(i){return i<.1?[["chest",1-Le(-.05,.1,i)],["upperArm",Le(-.05,.1,i)]]:i<.47?[["upperArm",1]]:i<.58?[["upperArm",1-Le(.47,.58,i)],["forearm",Le(.47,.58,i)]]:i<.95?[["forearm",1]]:[["forearm",.5],["hand",.5]]}var za=(i,t)=>e=>i(e).map(([n,s])=>[n==="thigh"||n==="shin"||n==="foot"||n==="upperArm"||n==="forearm"||n==="hand"?n+t:n,s]),Vh=new Map;function Nd(i){if(Vh.has(i))return Vh.get(i);let t=i==="boy",e=n1(i),n=new Wh;n.add(Ba(i,{region:Ti})),n.add(Ji([e.neck,[0,1.73,.005]],(a,c,l)=>[oe(t?.055:.046,t?.05:.042,a)*oe(1,2.4-a*.6,c)*(1-.1*l),oe(t?.055:.046,t?.05:.042,a)*oe(1,2.4-a*.6,c),0],a=>{let c=Le(1.6,1.745,oe(e.neck[1],1.73,a));return[["neck",1-c],["head",c]]},{rings:10,segs:28,capEnd:!1})),n.add(c1(i));for(let a of[1,-1]){let c=a>0?"L":"R";n.add(Ha([a*.1,1.777,0],[.015,.03,.022],"head",Ti,{seg:14,fatScale:1.2})),n.add(Ji([e["hip"+c].map((f,p)=>p===1?f+.03:f),e["knee"+c],e["ankle"+c]],Ad(t),za(Rd,c),{rings:42,segs:28,capEnd:!0})),n.add(Ji([e["shoulder"+c],e["elbow"+c],e["wrist"+c]],Cd(t),za(Id,c),{rings:34,segs:24,capEnd:!1,startIn:.022}));{let f=e["shoulder"+c];n.add(Ha([f[0]-a*.016,f[1]-.004,f[2]],[.058,.046,.053].map(p=>p*(t?1.12:1)),"upperArm"+c,Ti,{seg:24,fatScale:2.5}))}let l=e["wrist"+c],h=e["hand"+c];n.add(Ji([l,h],(f,p)=>[oe(.028,.03,Math.sin(f*Math.PI))*(t?1.12:1)*oe(1,1.4,p),.016*(t?1.12:1)*oe(1,1.4,p),0],()=>[["hand"+c,1]],{rings:10,segs:16,capEnd:!0,startIn:.015})),n.add(Ha([l[0]+a*.014,1.1,.03],[.011,.022,.011],"hand"+c,Ti,{seg:10,fatScale:1.4,rot:[.3,0,a*.5]}));let u=e["ankle"+c],d=e["toe"+c];n.add(Ji([[u[0],.075,-.045],[d[0],.03,d[2]]],(f,p)=>[oe(t?.045:.034,t?.04:.026,f)*oe(1,1.35,p),oe(t?.04:.03,.02,f)*oe(1,1.2,p),0],()=>[["foot"+c,1]],{rings:12,segs:18,region:Ga,capEnd:!0,capStart:!0})),t||n.add(Ji([[a*.115,.07,-.05],[a*.115,0,-.06]],()=>[.011,.011,0],()=>[["foot"+c,1]],{rings:4,segs:10,region:Ga,capEnd:!0}))}if(i==="dress"){n.add(Ba(i,{yTop:1.47,margin:.007,region:ji,skirtTo:.62,flare:.3}),!0);for(let a of[1,-1])n.add((c,l,h)=>{let d=Ud(kd,5),f=b=>d.reduce((M,I)=>Math.abs(I[0]-b)<Math.abs(M[0]-b)?I:M),p=[],_=[],g=16,m=.012;for(let b=0;b<=g;b++){let M=b/g,I=1.465+Math.sin(M*Math.PI)*.1,R=oe(.45,Math.PI-.5,M)*(a>0?1:-1),w=f(I).slice();for(let T of[-1,1]){let y=R+T*m/Math.max(.05,w[1]*oe(1,w[5],c)),v=po(w,y,c,l,!0,.008,h);p.push(...v),_.push(Xh(I))}}let x=[];for(let b=0;b<g;b++){let M=b*2;x.push(M,M+2,M+1,M+1,M+2,M+3),x.push(M,M+1,M+2,M+1,M+3,M+2)}return{pos:new Float32Array(p),idx:x,w:_,region:ji}},!0)}else{n.add(Ba(i,{yTop:t?1.585:1.56,yBot:1.05,margin:.013,region:ji}),!0),n.add(Ba(i,{yTop:1.14,margin:.008,region:pr,yBot:.858}),!0);for(let a of[1,-1]){let c=a>0?"L":"R",l=e["shoulder"+c];n.add(Ha([l[0]-a*.016,l[1]-.004,l[2]],[.058,.046,.053].map(h=>h*(t?1.12:1)+.011),"upperArm"+c,ji,{seg:24,fatScale:2.5}),!0),n.add(Ji([e["shoulder"+c],e["elbow"+c],e["wrist"+c]],Cd(t),za(Id,c),{rings:10,segs:24,region:ji,margin:.009,t0:0,t1:t?.33:.26,capEnd:!1,startIn:.03}),!0),n.add(Ji([e["hip"+c].map((h,u)=>u===1?h+.03:h),e["knee"+c],e["ankle"+c]],Ad(t),za(Rd,c),{rings:12,segs:28,region:pr,margin:.01,t0:0,t1:t?.34:.24,capEnd:!1}),!0)}}let s=n.build(),r={};for(let a of Object.keys(e))r[a]=[e[a][0],Pd(e[a][1]),e[a][2]];let o={...s,J:e,JR:r};return Vh.set(i,o),o}var Gh=new Map;function Fd(i){if(Gh.has(i))return Gh.get(i);let t=[0,1.785,.012],e=[],n=l=>{l.deleteAttribute("uv"),e.push((l.index,l))},s=(l=.5,h=-.55,u=.013,d=.008)=>{let f=new Re(1,48,24,0,Math.PI*2,0,Math.PI*l);f.scale(.102+u,.128+u,.118+u),f.rotateX(h),f.translate(t[0],t[1]+d,t[2]-.01),n(f);let p=new Re(1,32,20);p.scale(.104,.112,.1),p.translate(0,1.772,-.04),n(p)},r=(l,h,u=[0,0,0],d=28)=>{let f=new Re(1,d,Math.round(d*.7));f.scale(h[0],h[1],h[2]),f.rotateX(u[0]).rotateY(u[1]).rotateZ(u[2]),f.translate(l[0],l[1],l[2]),n(f)},o=(l,h,u,d,f=18)=>{let p=new P(h[0]-l[0],h[1]-l[1],h[2]-l[2]),_=new Ae(d,u,p.length(),f,1,!1);_.translate(0,p.length()/2,0);let g=new Ve().setFromUnitVectors(new P(0,1,0),p.clone().normalize());_.applyQuaternion(g),_.translate(l[0],l[1],l[2]),n(_),r(h,[d,d,d],[0,0,0],14)},a=(l=1)=>r([.025*l,1.872,.09],[.085,.024,.034],[.2,0,-.22*l]);if(i==="afro")r([0,1.872,-.048],[.165,.15,.15],[0,0,0],40);else if(i==="short"||i==="spiky"||i==="topknot")s(.47,-.6,.01,.01),r([.02,1.875,.085],[.075,.022,.03],[.15,0,-.15]);else if(i==="bob"){s(.5,-.5,.014,.008);let l=new Re(1,40,24,Math.PI*.58,Math.PI*1.84,Math.PI*.3,Math.PI*.42);l.scale(.132,.12,.128),l.translate(0,1.79,-.008),n(l),a(1)}else s(.5,-.55,.013,.008),a(i==="ponytail"?-1:1);if(i==="bun"){r([0,1.93,-.05],[.068,.064,.068],[0,0,0],32);let l=new Fe(.05,.012,10,28);l.rotateX(Math.PI/2-.5),l.translate(0,1.895,-.035),n(l)}if(i==="ponytail"&&(r([0,1.85,-.118],[.032,.032,.032]),o([0,1.85,-.13],[0,1.62,-.17],.045,.02)),i==="long"){r([0,1.66,-.08],[.12,.2,.06],[.08,0,0],36);for(let l of[1,-1])o([l*.095,1.8,.02],[l*.11,1.57,0],.03,.022)}if(i==="braids")for(let l of[1,-1])for(let h=0;h<6;h++)r([l*(.08+h*.005),1.74-h*.05,-.085+h*.006],[.028-h*.002,.03-h*.002,.028-h*.002],[0,0,0],16);if(i==="spiky")for(let l=0;l<9;l++){let h=l/9*Math.PI*2,u=[Math.cos(h)*.05,1.895,-.012+Math.sin(h)*.05],d=new cn(.03,.08,10);d.translate(0,.04,0),d.rotateX(-.35+Math.sin(h)*.5),d.rotateZ(-Math.cos(h)*.6),d.translate(u[0],u[1],u[2]),n(d)}i==="topknot"&&r([0,1.94,-.02],[.04,.045,.04]);let c=ka(e,!1);return e.forEach(l=>l.dispose()),Gh.set(i,c),c}function mr(i,t=.32,e="#ffffff",n=0){return i.userData.rim={value:new ut(e).multiplyScalar(t)},i.userData.lift={value:n},i.onBeforeCompile=s=>{s.uniforms.uRim=i.userData.rim,s.uniforms.uLift=i.userData.lift,s.fragmentShader=s.fragmentShader.replace("void main() {",`uniform vec3 uRim;
uniform float uLift;
void main() {`).replace("#include <opaque_fragment>",`{
          float rimF = 1.0 - max(dot(normalize(vViewPosition), normal), 0.0);
          outgoingLight += uRim * smoothstep(0.55, 0.92, rimF);
          outgoingLight += diffuseColor.rgb * uLift;
        }
        #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"rim2",i}var $h=new Map;function Kt(i,{rim:t=.28,emissive:e=null,vertexColors:n=!1,transparent:s=!1,opacity:r=1,side:o=si,roughness:a=.55,metalness:c=0,lift:l=.04}={}){let h=`${i}|${t}|${e}|${n}|${s}|${r}|${o}|${a}|${c}|${l}`;if($h.has(h))return $h.get(h);let u=new vn({color:i,vertexColors:n,transparent:s,opacity:r,side:o,roughness:a,metalness:c});return e&&(u.emissive=new ut(e),u.emissiveIntensity=1),(t>0||l>0)&&mr(u,t,"#ffffff",l),$h.set(h,u),u}function Jn(i,t={}){let{rimStrength:e=.28,lift:n=.04,roughness:s=.55,metalness:r=0,...o}=t,a=new vn({color:i,roughness:s,metalness:r,...o});return(e>0||n>0)&&mr(a,e,"#ffffff",n),a}function ys(i,{w:t=512,h:e=256,bg:n=null,fg:s="#ffffff",stroke:r="#2a1740",strokeW:o=14,font:a="Lilita One",size:c=150,radius:l=40,border:h=null,sub:u=null,subSize:d=60}={}){let f=document.createElement("canvas");f.width=t,f.height=e;let p=f.getContext("2d");n&&(p.fillStyle=n,mo(p,6,6,t-12,e-12,l),p.fill(),h&&(p.lineWidth=12,p.strokeStyle=h,p.stroke())),p.textAlign="center",p.textBaseline="middle",p.lineJoin="round";let _=Array.isArray(i)?i:[i],g=u?e*.42:e*.53;_.forEach((x,b)=>{p.font=`${c}px "${a}", sans-serif`;let M=g+(b-(_.length-1)/2)*c*.95;r&&(p.lineWidth=o,p.strokeStyle=r,p.strokeText(x,t/2,M)),p.fillStyle=s,p.fillText(x,t/2,M)}),u&&(p.font=`${d}px "${a}", sans-serif`,p.lineWidth=o*.6,p.strokeStyle=r,p.strokeText(u,t/2,e*.8),p.fillStyle=s,p.fillText(u,t/2,e*.8));let m=new Zn(f);return m.colorSpace=Ne,m.anisotropy=4,m}function mo(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function Od(i,t,e=2,n=64){let s=document.createElement("canvas");s.width=8,s.height=n*e;let r=s.getContext("2d");for(let a=0;a<e;a++)r.fillStyle=a%2===0?i:t,r.fillRect(0,a*n,8,n);let o=new Zn(s);return o.colorSpace=Ne,o.wrapS=o.wrapT=ri,o.magFilter=dn,o}function Bd(i="#ffffff",t="#2a1740",e=8){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=128/e;for(let a=0;a<e;a++)for(let c=0;c<e;c++)s.fillStyle=(c+a)%2?i:t,s.fillRect(c*r,a*r,r,r);let o=new Zn(n);return o.colorSpace=Ne,o.wrapS=o.wrapT=ri,o.magFilter=dn,o}var l1=.7,qh=1.36,Wa=null;function Hd(){return Wa||(Wa={sphere:new Re(1,20,14),sphereLo:new Re(1,10,8),box:new re(1,1,1),cyl:new Ae(1,1,1,18),cone:new cn(1,1,12),torus:new Fe(1,.12,8,28),ring:new Fe(1,.22,10,32),star:(()=>{let i=new Cn;for(let t=0;t<10;t++){let e=t/10*Math.PI*2+Math.PI/2,n=t%2?.45:1;t===0?i.moveTo(Math.cos(e)*n,Math.sin(e)*n):i.lineTo(Math.cos(e)*n,Math.sin(e)*n)}return new Si(i,{depth:.3,bevelEnabled:!1})})(),hairCap:new Re(1,24,12,0,Math.PI*2,0,Math.PI*.42)},Wa)}function h1(i){return i.gender==="boy"?"boy":i.dress?"dress":"girl"}var Ai=class{constructor(t,{shadows:e=!0}={}){this.shadows=e,this.root=new ce,this.weight=50,this.f=Ln(50),this.fv=0,this.t=Sr(50),this.phase=0,this.time=Math.random()*10,this.mode="idle",this.modeTime=0,this.gulp=0,this.mouthOpen=0,this.blink=0,this.nextBlink=2,this.jig={x:0,v:0},this.jig2={x:0,v:0},this.steer=0,this.speed01=1,this.push=0,this.build(t)}stdMat(t,e={}){let n=new vn({color:t,roughness:.62,metalness:0,...e});return mr(n,.16),this.mats.push(n),n}part(t,e,n,{p:s=[0,0,0],s:r=[1,1,1],r:o=[0,0,0],shadow:a=!1}={}){let c=new it(t,e);return c.position.set(s[0],s[1],s[2]),c.scale.set(r[0],r[1],r[2]),c.rotation.set(o[0],o[1],o[2]),c.castShadow=a&&this.shadows,n.add(c),c}dispose(){this.mats.forEach(t=>t.dispose()),this.geo&&this.geo.dispose(),this.root.clear()}build(t){this.halo=null,this.shades=!1,this.body&&(this.root.remove(this.body),this.mats.forEach(st=>st.dispose()),this.geo&&this.geo.dispose()),this.ownGeo&&this.ownGeo.forEach(st=>st.dispose()),this.ownGeo=[],this.skin=t,this.mats=[];let e=h1(t),n=Nd(e),s=Hd(),r=new _e,o=n.geo;for(let st of["position","normal","skinIndex","skinWeight"])r.setAttribute(st,o.attributes[st]);r.setIndex(o.index),r.morphAttributes=o.morphAttributes,r.morphTargetsRelative=!0,r.boundingSphere=o.boundingSphere;let a=new Float32Array(n.n*3),c=new ut(t.skin),l=new ut(t.acc.includes("mawashi")?t.skin:t.top),h=new ut(t.acc.includes("mawashi")?t.accColor||"#5b3ccf":t.bottom),u=new ut(t.shoes),d=new ut("#ff7f8e"),f=new ut("#2a1f2a"),p=t.acc.includes("stripes"),_=o.attributes.position.array,g=new ut;for(let st=0;st<n.n;st++){let rt=n.region[st],C=rt===ji?l:rt===pr?h:rt===Ga?u:c;p&&(rt===ji||rt===pr)&&Math.floor(_[st*3+1]/.085)%2===0&&(C=f),g.copy(C),rt===Ti&&n.cheek[st]>.01&&g.lerp(d,n.cheek[st]*.55),n.cheek[st]<0&&g.multiplyScalar(.62),rt===pr&&g.multiplyScalar(.92+.08*Math.min(1,(_[st*3+1]-.6)/.5)),g.toArray(a,st*3)}r.setAttribute("color",new we(a,3)),this.geo=r;let m=t.shiny,x=new vn({vertexColors:!0,roughness:m?.3:.58,metalness:m?.25:0});mr(x,m?.45:.22,"#fff4ea",.07),this.mats.push(x);let{bones:b,list:M,skeleton:I}=Ld(n.JR);this.bones=b;let R=new vn({vertexColors:!0,roughness:m?.3:.5,metalness:m?.25:0,side:on});mr(R,m?.45:.2,"#ffffff",.08),this.mats.push(R);for(let st of o.groups)r.addGroup(st.start,st.count,st.materialIndex);let w=new xa(r,[x,R]);w.castShadow=this.shadows,w.frustumCulled=!1,w.add(b.root),w.bind(I),b.head.scale.setScalar(qh);for(let st of["L","R"])b["hand"+st].scale.setScalar(1.3),b["foot"+st].scale.setScalar(1.2);w.morphTargetInfluences=[0,0,0],this.mesh=w;let T=this.body=new ce;T.add(w),this.root.add(T),this.J=n.J,this.rest={};for(let st of Object.keys(b))this.rest[st]=b[st].position.clone();let y=b.head,v=n.J.head,S=(st,rt,C)=>[st-v[0],rt-v[1],C-v[2]],D=[0,1.785,.012],U=[.102,.128,.118],k=new P(0,0,1),X=(st,rt)=>{let C=Math.sqrt(Math.max(0,1-st*st-rt*rt)),E=S(D[0]+st*U[0],D[1]+rt*U[1],D[2]+C*U[2]),B=new P(st/U[0],rt/U[1],C/U[2]).normalize();return{p:E,n:B}},H=(st,rt)=>(st.position.set(rt.p[0],rt.p[1],rt.p[2]),st.quaternion.setFromUnitVectors(k,rt.n),y.add(st),st),Q=t.gender!=="boy",z=this.stdMat("#ffffff",{roughness:.22}),Y=this.stdMat(t.eyes||(Q?"#3b7fd9":"#5a3418"),{roughness:.2}),j=this.stdMat("#120a14",{roughness:.15}),pt=this.stdMat("#24141c",{roughness:.5}),Nt=["#ffef9a","#f5d36b","#ffd34d","#ffd23f"].includes(t.hair),$t=this.stdMat(Nt?"#b07a34":t.hair==="#ff8c3a"?"#c4561c":"#2b1a14",{roughness:.8}),$=this.stdMat(Q?"#d9435c":"#7a2a35",{roughness:.35}),ot=this.stdMat("#5b1526",{roughness:.7}),St=this.stdMat("#ff7a8f",{roughness:.5}),lt=new pe({color:"#ffffff"});this.mats.push(lt);let Mt=(st,rt,C,E=0)=>{let B=new Fe(st,rt,6,22,C);return B.rotateZ(Math.PI/2-C/2+E),this.ownGeo.push(B),B};this.ownGeo=this.ownGeo||[];let Gt=Mt(.0255,Q?.0042:.0032,Math.PI*.86),Vt=Mt(.02,.0045,Math.PI*.9),le=Mt(.03,Q?.0036:.0048,Math.PI*.42),tt=Mt(.021,Q?.0052:.0042,Math.PI*.78,Math.PI);this.eyes=[],this.face={eyes:[],brows:[]};for(let st of[1,-1]){let rt=H(new ce,X(st*.41,.07)),C=new ce;rt.add(C),this.part(s.sphere,z,C,{s:[.0245,.029,.0068]});let E=new ce;C.add(E),this.part(s.sphere,Y,E,{p:[0,-.0018,.0036],s:[.0158,.0188,.0038]});let B=this.part(s.sphereLo,j,E,{p:[0,-.0018,.0058],s:[.0084,.0102,.003]}),Z=new it(s.sphereLo,lt);Z.position.set(.0058,.0068,.0088),Z.scale.setScalar(.0044),E.add(Z);let nt=new it(s.sphereLo,lt);nt.position.set(-.0048,-.0082,.0078),nt.scale.setScalar(.0021),E.add(nt);let K=new it(Gt,pt);if(K.position.set(0,8e-4,.0036),K.scale.set(1,1.12,.7),C.add(K),Q)for(let ne of[0,1]){let ht=this.part(s.sphereLo,pt,C,{p:[st*(.024+ne*.004),.0135-ne*.006,.003],s:[.0085,.0026,.0026],r:[0,0,st*(.6-ne*.45)]});ht.userData.lash=!0}let Pt=new it(Vt,pt);Pt.position.set(0,-.004,.003),Pt.scale.set(1.1,.9,.7),Pt.visible=!1,rt.add(Pt),this.eyes.push(C),this.face.eyes.push({E:rt,open:C,look:E,pup:B,happy:Pt,s:st});let vt=H(new ce,X(st*.39,.44)),Et=new it(le,$t);Et.position.z=.002,Et.scale.set(1,.8,.6),vt.add(Et),this.face.brows.push({g:vt,m:Et,s:st,y0:vt.position.y})}let at=new ce;at.position.set(...S(0,1.7335,.1185)),at.quaternion.setFromUnitVectors(k,new P(0,-.28,1).normalize()),y.add(at),this.mouthG=at,this.mouthZ0=at.position.z;let L=new it(tt,Q?$:pt);L.position.set(0,.006,.002),L.scale.set(1,.75,.6),at.add(L);let It=new ce;at.add(It),this.part(s.sphere,ot,It,{s:[.0205,.0165,.0055]}),this.part(s.sphere,St,It,{p:[0,-.0085,.0032],s:[.0128,.0068,.0036]}),this.part(s.sphere,z,It,{p:[0,.0105,.0028],s:[.0145,.0042,.003]}),Q&&this.part(s.torus,$,It,{s:[.0205,.0165,.02],p:[0,0,.0012]});let ct=this.part(s.sphere,ot,at,{s:[.0085,.0105,.0048]});It.visible=!1,ct.visible=!1,this.face.smile=L,this.face.open=It,this.face.oh=ct,this.lips=L,this.mouth=It,this.expr="",this.exprT=0,this.chompT=0,this.lookX=0;let Ct=this.stdMat(t.hair,{roughness:.42});this.hair=new it(Fd(t.hairStyle),Ct),this.hair.position.set(-v[0],-v[1],-v[2]),this.hair.castShadow=this.shadows,y.add(this.hair),this.anchor=new ce,this.anchor.position.set(...S(0,1.785,.012)),this.anchor.scale.set(.41,.45,.41),y.add(this.anchor),this.buildAcc(t),this.stars=new ce,this.stars.position.set(0,.32,0),y.add(this.stars);let mt=this.stdMat("#ffc93c",{emissive:new ut("#5a3a00"),roughness:.3});for(let st=0;st<4;st++){let rt=new it(s.star,mt);rt.scale.setScalar(.045),rt.userData.a=st/4*Math.PI*2,this.stars.add(rt)}this.stars.visible=!1,w.scale.setScalar(1.06),this.applyShape()}buildAcc(t){let e=Hd(),n=t.acc,s=this.anchor,r=this.stdMat(t.accColor||"#ffd23f"),o=t.hatColor?this.stdMat(t.hatColor):r,a=this.stdMat("#ffc93c",{metalness:.4,roughness:.3});if(n.includes("headband")&&this.part(e.torus,o,s,{p:[0,.14,-.02],r:[Math.PI/2-.25,0,0],s:[.33,.33,.55]}),n.includes("chefhat")){let h=this.stdMat("#ffffff");this.part(e.cyl,h,s,{p:[0,.36,-.02],s:[.22,.2,.22]}),this.part(e.sphere,h,s,{p:[0,.56,-.02],s:[.3,.2,.3]})}if(n.includes("crown")){let h=new ce;h.position.set(0,.36,-.02),h.rotation.x=-.15,s.add(h),this.part(e.cyl,a,h,{s:[.17,.08,.17]});for(let u=0;u<5;u++){let d=u/5*Math.PI*2;this.part(e.cone,a,h,{p:[Math.sin(d)*.15,.1,Math.cos(d)*.15],s:[.045,.13,.045]}),this.part(e.sphereLo,this.stdMat(u%2?"#ff3366":"#4fd0ff",{roughness:.2}),h,{p:[Math.sin(d)*.172,0,Math.cos(d)*.172],s:[.026,.026,.026]})}}if(n.includes("shades")){let h=this.stdMat("#141018",{roughness:.15,metalness:.3});for(let u of[1,-1])this.part(e.sphere,h,s,{p:[u*.095,.01,.27],s:[.075,.05,.025]});this.part(e.box,h,s,{p:[0,.025,.285],s:[.07,.014,.014]}),this.shades=!0}if(n.includes("mask")&&this.part(e.sphere,r,s,{p:[0,.03,.01],s:[.3,.065,.3]}),n.includes("vikinghelm")){let h=this.stdMat("#c9d3e8",{metalness:.5,roughness:.35});this.part(e.hairCap,h,s,{p:[0,.07,-.02],s:[.34,.32,.34],r:[-.15,0,0]});for(let u of[1,-1])this.part(e.cone,this.stdMat("#fff4dc"),s,{p:[.3*u,.26,-.02],s:[.06,.24,.06],r:[0,0,-.8*u]})}if(n.includes("astrohelm")){let h=new vn({color:"#bfe9ff",transparent:!0,opacity:.28,roughness:.05,depthWrite:!1});this.mats.push(h);let u=new it(e.sphere,h);u.scale.setScalar(.5),u.position.y=.04,u.renderOrder=2,s.add(u),this.part(e.ring,this.stdMat("#9aa6c8",{metalness:.4}),s,{p:[0,-.36,0],r:[Math.PI/2,0,0],s:[.32,.32,.5]})}if(n.includes("antennae")){let h=this.stdMat("#1c1216");for(let u of[1,-1])this.part(e.cyl,h,s,{p:[.1*u,.42,0],s:[.012,.22,.012],r:[0,0,-.3*u]}),this.part(e.sphere,h,s,{p:[.14*u,.53,0],s:[.045,.045,.045]})}if(n.includes("cap")&&(this.part(e.hairCap,o,s,{p:[0,.1,-.01],s:[.33,.32,.34],r:[-.12,0,0]}),this.part(e.cyl,o,s,{p:[0,.16,.3],s:[.2,.02,.16],r:[.18,0,0]}),this.part(e.sphereLo,this.stdMat("#ffffff"),s,{p:[0,.43,-.04],s:[.04,.03,.04]})),n.includes("partyhat")){this.part(e.cone,o,s,{p:[.06,.55,-.02],s:[.16,.42,.16],r:[0,0,-.25]}),this.part(e.sphere,this.stdMat("#ffd23f"),s,{p:[.13,.76,-.02],s:[.06,.06,.06]});for(let h=0;h<3;h++)this.part(e.torus,this.stdMat(["#ff5fa2","#3ddc97","#ffffff"][h]),s,{p:[.02+h*.03,.4+h*.12,-.02],s:[.13-h*.035,.13-h*.035,.4],r:[Math.PI/2,.25,0]})}if(n.includes("bunny")){for(let h of[1,-1])this.part(e.sphere,o,s,{p:[h*.12,.6,-.04],s:[.065,.24,.04],r:[0,0,-h*.2]}),this.part(e.sphere,this.stdMat("#ffb3c8"),s,{p:[h*.12,.6,-.015],s:[.035,.18,.02],r:[0,0,-h*.2]});this.part(e.torus,o,s,{p:[0,.2,-.02],r:[Math.PI/2-.3,0,0],s:[.33,.33,.4]})}if(n.includes("flower")){let h=new ce;h.position.set(.25,.18,.12),h.rotation.set(.2,.9,.2),s.add(h);for(let u=0;u<5;u++){let d=u/5*Math.PI*2;this.part(e.sphere,o,h,{p:[Math.cos(d)*.07,Math.sin(d)*.07,0],s:[.065,.045,.02],r:[0,0,d]})}this.part(e.sphere,this.stdMat("#ffd23f"),h,{p:[0,0,.015],s:[.035,.035,.025]})}if(n.includes("halo")){let h=this.stdMat("#ffe680",{emissive:new ut("#ffcf3a"),emissiveIntensity:.9,roughness:.3});this.halo=this.part(e.torus,h,s,{p:[0,.62,-.02],r:[Math.PI/2,0,0],s:[.22,.22,.5]})}let c=this.bones.chest,l=this.J.chest;if(n.includes("bowtie"))for(let h of[1,-1])this.part(e.cone,r,c,{p:[h*.03,1.555-l[1],.07],s:[.025,.04,.02],r:[0,0,Math.PI/2*h]});this.cape=null,n.includes("cape")&&(this.cape=new ce,this.cape.position.set(0,1.53-l[1],-.1),c.add(this.cape),this.capeMesh=this.part(e.box,r,this.cape,{p:[0,-.4,0],s:[.42,.8,.02],shadow:!0}))}setSkin(t){this.build(t)}setWeight(t,e=!1){this.weight=t,e&&(this.f=Ln(t),this.t=Sr(t),this.fv=0,this.applyShape())}setMode(t){this.mode!==t&&(this.mode=t,this.modeTime=0)}eat(t){this.gulp=1,this.mouthOpen=.22,this.chompT=.34,t==="junk"?this.setExpr("yum",.55):t==="veg"&&this.setExpr("crunch",.45)}setExpr(t,e=.8){this.expr=t,this.exprT=e}applyShape(){let t=Math.max(0,Math.min(1.4,this.f)),e=this.t,n=this.mesh.morphTargetInfluences;n[0]=t,n[1]=e;let s=this.rest,r=this.bones;r.upperArmL.position.x=s.upperArmL.x+.2*t,r.upperArmR.position.x=s.upperArmR.x-.2*t,r.upperArmL.position.z=r.upperArmR.position.z=s.upperArmL.z-.03*t,r.upperArmL.position.y=r.upperArmR.position.y=s.upperArmL.y-.02*t,r.thighL.position.x=s.thighL.x+.13*t,r.thighR.position.x=s.thighR.x-.13*t,r.neck.position.y=s.neck.y-.015*t,this.cape&&(this.cape.position.z=-.1-.2*t)}arm(t,e,n,s,r=0){let o=t==="L"?1:-1;this.bones["upperArm"+t].rotation.set(e,r*o,o*(n-l1)),this.bones["forearm"+t].rotation.set(s,0,0)}leg(t,e,n,s=0,r=0){let o=t==="L"?1:-1;this.bones["thigh"+t].rotation.set(e,0,o*s),this.bones["shin"+t].rotation.set(n,0,0),this.bones["foot"+t].rotation.set(r,0,0)}update(t){var R;this.time+=t,this.modeTime+=t;let e=Ln(this.weight);this.fv+=((e-this.f)*110-this.fv*11)*t,this.f+=this.fv*t,this.t+=(Sr(this.weight)-this.t)*Math.min(1,t*8),this.applyShape();let n=Math.max(0,this.f),s=this.bones,r=this.body;r.position.set(0,0,0),r.rotation.set(0,0,0);let o=1,a=1;s.head.rotation.set(0,0,0),s.neck.rotation.set(0,0,0),s.spine.rotation.set(0,0,0),s.chest.rotation.set(0,0,0),s.hips.rotation.set(0,0,0),s.handL.rotation.set(0,0,0),s.handR.rotation.set(0,0,0),this.stars.visible=!1;let c=1,l=this.mouthOpen>0,h=this.mode;if(h==="run"||h==="smash"||h==="hover"||h==="stuck"){let w=h==="stuck"?22:(9.8-3.4*n)*(.6+.5*this.speed01)*(h==="smash"?1.25:1),T=this.phase;this.phase+=t*w,Math.floor(T/Math.PI)!==Math.floor(this.phase/Math.PI)&&(this.jig.v-=2.4*(.2+n),this.jig2.v-=1.8*(.2+n),this.onStep&&h==="run"&&this.onStep(n));let y=Math.sin(this.phase),v=Math.cos(this.phase),S=h==="hover"?0:.95-.38*n,D=1.35*(1-.3*n);h==="hover"?(this.leg("L",-.22,.42,.08+.05*n),this.leg("R",-.22,.42,.08+.05*n)):(this.leg("L",-y*S,.2+Math.max(0,v)*D,.02+.05*n,Math.max(0,-y)*.35),this.leg("R",y*S,.2+Math.max(0,-v)*D,.02+.05*n,Math.max(0,y)*.35));let U=.1+.68*n;if(h==="smash")this.arm("L",.55,U+.3,-.7),this.arm("R",.55,U+.3,-.7);else if(h==="hover")this.arm("L",0,1.15+Math.sin(this.time*3)*.15,-.25),this.arm("R",0,1.15+Math.sin(this.time*3+1)*.15,-.25);else if(h==="stuck")this.arm("L",-1.35+y*.2,.6,-.35),this.arm("R",-1.35-y*.2,.6,-.35),o=.88+Math.sin(this.time*30)*.03,s.head.rotation.z=Math.sin(this.time*20)*.12,c=.25,l=!0;else{let X=.85-.35*n;this.arm("L",y*X,U,-1+.4*n),this.arm("R",-y*X,U,-1+.4*n)}let k=Math.abs(v)*(.05+.04*n);r.position.y=h==="hover"?.38+Math.sin(this.time*4)*.04:k,r.rotation.z=(h==="hover"?0:y*(.02+.12*n))-this.steer*.12,r.rotation.x=h==="smash"?.34:.06+.06*this.speed01,h!=="hover"&&(s.hips.rotation.y=-y*.12,s.chest.rotation.y=y*.16,s.spine.rotation.x=.05),this.cape&&(this.cape.rotation.x=-.5-Math.sin(this.time*14)*.12)}else if(h==="idle"||h==="wave"){let w=Math.sin(this.time*2.2);this.leg("L",0,.03,.03+.06*n),this.leg("R",0,.03,.03+.06*n);let T=(this.skin.dress?.3:.2)+.62*n;this.arm("L",.05,T+w*.03,-.2);let y=this.time%6/6;if(h==="wave"||y<.28){let v=h==="wave"?1:Math.sin(y/.28*Math.PI);this.arm("R",-.15*v,T+2.4*v,-.2-.5*v),s.forearmR.rotation.z=Math.sin(this.time*12)*.45*v,s.handR.rotation.z=-.3*v}else this.arm("R",.05,T+w*.03,-.2);a=1+w*.01,s.head.rotation.y=Math.sin(this.time*.7)*.25,s.head.rotation.z=Math.sin(this.time*1.1)*.05,s.hips.rotation.z=Math.sin(this.time*.9)*.03,s.chest.rotation.z=-Math.sin(this.time*.9)*.03,this.cape&&(this.cape.rotation.x=-.1+w*.03)}else if(h==="dance"){let w=this.modeTime,T=Math.abs(Math.sin(w*7));r.position.y=T*.3,a=1+(T-.5)*.08,this.leg("L",-.35*T,.7*T,.12),this.leg("R",-.35*T,.7*T,.12),this.arm("L",0,2.5+Math.sin(w*14)*.3,-.3),this.arm("R",0,2.5+Math.sin(w*14+1)*.3,-.3),r.rotation.z=Math.sin(w*7)*.12,s.hips.rotation.y=Math.sin(w*7)*.25,l=!0,c=.4,this.cape&&(this.cape.rotation.x=-.4)}else if(h==="air")this.leg("L",-.75,1.3,.12),this.leg("R",-.5,1,.12),this.arm("L",-.3,2.3+Math.sin(this.time*18)*.3,-.4),this.arm("R",-.3,2.3+Math.sin(this.time*18)*.3,-.4),l=!0,this.cape&&(this.cape.rotation.x=-1.1);else if(h==="stumble"||h==="fall"){let w=this.modeTime;r.rotation.x=h==="fall"?w*6:-.32+Math.sin(w*10)*.08,h==="fall"&&(r.rotation.z=w*3),this.leg("L",-.5+Math.sin(w*18)*.5,.6,.2),this.leg("R",-.5-Math.sin(w*18)*.5,.6,.2),this.arm("L",-.5,2+Math.sin(w*22)*.6,-.4),this.arm("R",-.5,2+Math.sin(w*22)*.6,-.4),this.stars.visible=h==="stumble",this.stars.rotation.y=w*6,this.stars.children.forEach(T=>{let y=T.userData.a;T.position.set(Math.cos(y)*.15,Math.sin(w*8+y)*.02,Math.sin(y)*.15),T.rotation.y=w*4}),c=.15,l=!0}else if(h==="sumo"){let w=this.push;this.leg("L",-.55,1.05,.5),this.leg("R",-.55,1.05,.5),r.position.y=-.17,r.rotation.x=.35+w*.15;let T=Math.sin(this.time*30)*.08*w;this.arm("L",-1.45-w*.25+T,.4,-.2+w*.2),this.arm("R",-1.45-w*.25-T,.4,-.2+w*.2),c=.35,l=w>.3,s.head.rotation.x=-.3}let u=(w,T,y)=>{w.v+=(-T*w.x-y*w.v)*t,w.x+=w.v*t};u(this.jig,240,8),u(this.jig2,190,7);let d=Math.max(-.4,Math.min(.4,this.jig.x));if(this.mesh.morphTargetInfluences[2]=d*(.35+n)*2.2,this.gulp>0){this.gulp=Math.max(0,this.gulp-t*5);let w=Math.sin(this.gulp*Math.PI);o*=1+w*.07,a*=1-w*.05,s.head.scale.setScalar(qh*(1+w*.08))}else s.head.scale.setScalar(qh);r.scale.set(o,a,o),this.mouthOpen=Math.max(0,this.mouthOpen-t),this.chompT=Math.max(0,this.chompT-t),this.exprT-=t;let f=this.exprT>0?this.expr:"";f||(h==="dance"||h==="hover"?f="joy":h==="air"?f="wow":h==="stumble"||h==="fall"?f="shock":h==="stuck"||h==="sumo"||h==="smash"?f="strain":f="smile"),this.nextBlink-=t,this.nextBlink<0&&(this.blink=.12,this.nextBlink=2+Math.random()*3);let p=(R={smile:1,yum:1,crunch:.7,joy:1,wow:1.12,shock:1.15,strain:.5,sad:.75}[f])!=null?R:1;p=Math.min(p,c<1?Math.max(c,.45):2);let _=f==="joy"||f==="yum";this.blink>0&&(this.blink-=t,p=.08);let g=f==="shock"?.7:f==="wow"?.85:1;this.lookX+=(-this.steer*.006-this.lookX)*Math.min(1,t*8);for(let w of this.face.eyes)w.open.visible=!_&&!this.shades,w.happy.visible=_&&!this.shades,w.open.scale.set(p>1?p:1,p,1),w.look.position.x=this.lookX,w.pup.scale.set(.0084*g,.0102*g,.003);let[m,x]={smile:[0,0],yum:[.003,-.1],crunch:[-.001,.2],joy:[.005,-.12],wow:[.007,-.1],shock:[.008,-.38],strain:[-.003,.42],sad:[.002,-.45]}[f]||[0,0];for(let w of this.face.brows)w.m.position.y+=(m-w.m.position.y)*Math.min(1,t*14),w.m.rotation.z+=(w.s*x-w.m.rotation.z)*Math.min(1,t*14);let b=0,M=!1;this.chompT>0?b=.25+.75*Math.abs(Math.sin(this.chompT*Math.PI*3)):l?b=.9:f==="joy"?b=.85:f==="shock"?b=.7:f==="strain"?b=.38:f==="wow"&&(M=!0);let I=this.face;I.open.visible=b>.05&&!M,I.open.scale.set(1,Math.max(.3,b),1),I.oh.visible=M,I.smile.visible=!I.open.visible&&!M,I.smile.rotation.z=f==="sad"?Math.PI:0,I.smile.position.y=f==="sad"?-.006:.006,this.mouthG.position.z=this.mouthZ0+.0135*Math.max(0,Math.min(1.4,this.f)),this.halo&&(this.halo.position.y=.62+Math.sin(this.time*3)*.03)}get width(){return .72+2.1*Math.max(0,this.f)-.2*this.t}};var zd=`
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
  }`,Yh=new P(-7,15,9),Xa=class{constructor(t,e,n=null){this.scene=t,this.quality=e,this.renderer=n,this.pmrem=n?new $i(n):null,this.envRT=null,this.time=0,this.group=new ce,t.add(this.group),this.hemi=new lr("#ffffff","#b9a6ff",.7),t.add(this.hemi),this.sun=new hr("#fff3df",2.6),this.sun.position.copy(Yh),this.sun.castShadow=e.shadows,this.sun.shadow.mapSize.set(e.shadowSize,e.shadowSize);let s=this.sun.shadow.camera;s.left=-13,s.right=13,s.top=16,s.bottom=-16,s.near=1,s.far=60,this.sun.shadow.bias=-.0012,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=3,this.sun.shadow.intensity=.78,t.add(this.sun),t.add(this.sun.target),this.skyU={uTop:{value:new ut},uHorizon:{value:new ut},uSun:{value:new ut},uSunDir:{value:new P(.45,.32,-1).normalize()},uNight:{value:0},uTime:{value:0}},this.sky=new it(new Re(420,32,16),new en({uniforms:this.skyU,side:We,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`
          uniform vec3 uTop, uHorizon, uSun, uSunDir; uniform float uNight, uTime; varying vec3 vDir;
          ${zd}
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
          }`})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.waterU={uTime:{value:0},uColor:{value:new ut},uDeep:{value:new ut},uFoam:{value:new ut},uFog:{value:new ut},uFogNear:{value:70},uFogFar:{value:260}};let r=new $e(900,900,1,1);r.rotateX(-Math.PI/2),this.water=new it(r,new en({uniforms:this.waterU,vertexShader:`varying vec3 vW; varying float vFog;
          void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vFog = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
          uniform float uTime, uFogNear, uFogFar; uniform vec3 uColor, uDeep, uFoam, uFog; varying vec3 vW; varying float vFog;
          ${zd}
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
            float fog = smoothstep(uFogNear, uFogFar, vFog);
            gl_FragColor = vec4(mix(col, uFog, fog), 1.0);
            #include <colorspace_fragment>
          }`})),this.water.position.y=-2.4,this.water.receiveShadow=!1,t.add(this.water);let o=Kt("#ffffff",{vertexColors:!0,rim:.2});this.clouds=new qe(Lt.cloud,o,14),this.clouds.frustumCulled=!1,this.cloudData=[];for(let a=0;a<14;a++)this.cloudData.push({x:(Math.random()<.5?-1:1)*(40+Math.random()*110),y:18+Math.random()*40,z:-Math.random()*400,s:2+Math.random()*3.5,v:.5+Math.random()});t.add(this.clouds),this.layers=[],this.pathX=()=>0,this.onSplash=null,this.dolphins=null,this.gulls=null,this.snow=null,this._m=new Zt,this._q=new Ve,this._v=new P,this._s=new P}makeEnv(t){if(!this.pmrem)return;let e=new Nn,n=Yh.clone().normalize(),s=new en({side:We,depthWrite:!1,uniforms:{uTop:{value:new ut(t.skyTop)},uHor:{value:new ut(t.skyHorizon)},uGround:{value:new ut(t.pier).lerp(new ut(t.water),.4)},uSun:{value:new ut(t.sun).multiplyScalar(t.night?2.5:5)},uDir:{value:n}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uTop, uHor, uGround, uSun, uDir; varying vec3 vD;
        void main(){
          float y = vD.y;
          vec3 c = y > 0.0 ? mix(uHor, uTop, pow(y, 0.6)) : mix(uHor, uGround * 0.8, smoothstep(0.0, -0.35, y));
          float sd = max(dot(vD, uDir), 0.0);
          c += uSun * (pow(sd, 60.0) + pow(sd, 6.0) * 0.06);
          gl_FragColor = vec4(c, 1.0);
        }`});e.add(new it(new Re(10,32,16),s));let r=this.pmrem.fromScene(e,.03);s.dispose(),e.children[0].geometry.dispose(),this.envRT&&this.envRT.dispose(),this.envRT=r,this.scene.environment=r.texture,this.scene.environmentIntensity=t.night?.7:.62}hideAll(t){this._m.makeScale(0,0,0);for(let e=0;e<t.count;e++)t.setMatrixAt(e,this._m);t.instanceMatrix.needsUpdate=!0}updateLife(t,e){let n=this.dolphins,s=this._m,r=this._q,o=this._v,a=this._s;if(!n)return;if(n.on){if(n.next-=t,n.next<0){let l=n.list.find(h=>h.dur===void 0);if(l){let h=e.position.z-26-Math.random()*40,u=Math.random()<.5?-1:1;Object.assign(l,{t:0,dur:1.5+Math.random()*.4,x:this.pathX(h)+u*(10+Math.random()*6),z:h,dir:Math.random()<.5?-1:1,h:2.6+Math.random()*1.4,len:7+Math.random()*3,splashed:0}),this.onSplash&&this.onSplash(new P(l.x,-2.4,l.z-l.dir*l.len/2));let d=n.list.find(f=>f.dur===void 0&&f!==l);d&&Math.random()<.5&&Object.assign(d,{...l,t:-.35,x:l.x+u*2,splashed:0})}n.next=2.5+Math.random()*4}n.list.forEach((l,h)=>{if(l.t===-1||l.dur===void 0){s.makeScale(0,0,0),n.mesh.setMatrixAt(h,s);return}l.t+=t;let u=l.t/l.dur;if(u<0)s.makeScale(0,0,0);else if(u>1)this.onSplash&&l.splashed<2&&this.onSplash(new P(l.x,-2.4,l.z+l.dir*l.len/2)),l.splashed=2,l.t=-1,l.dur=void 0,s.makeScale(0,0,0);else{let d=-2.6+Math.sin(u*Math.PI)*l.h,f=(u-.5)*l.len*l.dir,p=Math.atan2(Math.cos(u*Math.PI)*Math.PI*l.h,l.len);o.set(l.x,d,l.z+f),this._e=this._e||new Xe,r.setFromEuler(this._e.set(0,l.dir>0?-Math.PI/2:Math.PI/2,p,"YZX")),s.compose(o,r,a.setScalar(.9))}n.mesh.setMatrixAt(h,s)}),n.mesh.instanceMatrix.needsUpdate=!0}let c=this.gulls;if(c.on)if(c.t<0){if(c.next-=t,c.next<0){let l=Math.random()<.5?-1:1,h=e.position.z-40-Math.random()*40;c.t=0,c.dur=14,c.from=new P(this.pathX(h)+l*70,11+Math.random()*7,h),c.vel=new P(-l*10,0,-2+Math.random()*2)}}else if(c.t+=t,c.t>c.dur)c.t=-1,c.next=8+Math.random()*8,this.hideAll(c.mesh);else{let l=Math.atan2(-c.vel.z,c.vel.x);for(let h=0;h<7;h++){let u=Math.ceil(h/2),d=h%2?1:-1;o.copy(c.from).addScaledVector(c.vel,c.t),o.x-=Math.sign(c.vel.x)*u*1.6,o.z+=d*u*1.4,o.y+=Math.sin(c.t*1.3+h)*.4,this._e=this._e||new Xe,r.setFromEuler(this._e.set(0,l,0));let f=Math.cos(c.t*9+h*.7);s.compose(o,r,a.set(1,f,1)),c.mesh.setMatrixAt(h,s)}c.mesh.instanceMatrix.needsUpdate=!0}}setTheme(t){this.theme=t,this.makeEnv(t);let e=u=>new ut(u);this.skyU.uTop.value.set(t.skyTop),this.skyU.uHorizon.value.set(t.skyHorizon),this.skyU.uSun.value.set(t.sun),this.skyU.uNight.value=t.night?1:0,this.waterU.uColor.value.set(t.water),this.waterU.uDeep.value.set(t.waterDeep),this.waterU.uFoam.value.set(t.foam),this.waterU.uFog.value.set(t.fog),this.scene.fog=new ga(t.fog,70,250),this.hemi.color=e(t.night?"#b9a8ff":"#ffffff"),this.hemi.groundColor=e(t.night?"#3a2a7a":t.pier),this.hemi.intensity=t.night?.7:.45,this.sun.color=e(t.night?"#ffd0f8":"#fff0d8"),this.sun.intensity=t.night?1.7:3,this.clouds.visible=!t.night,this.layers.forEach(u=>{this.scene.remove(u.mesh),u.mesh.dispose()}),this.layers=[];let n={islands:[["island",6,28,75],["cakeIsland",2,45,85,.9,1.1],["floatRing",5,13,26,.8,1.1],["duck",3,15,32,.9,1.2],["sailboat",3,32,75],["lighthouse",1,70,100]],buoys:[["buoy",6,12,30,.9,1.3],["sailboat",4,28,70],["floatRing",4,14,26],["lighthouse",2,55,95],["island",3,40,80],["duck",2,16,30]],icebergs:[["iceberg",7,24,70,.8,1.6],["iceCream",4,35,80,.9,1.3],["duck",2,15,30],["sailboat",2,35,70]],neon:[["neon",12,22,70,.8,1.6],["floatRing",4,14,26],["cakeIsland",2,50,90]],planets:[["planet",6,70,130,1,2.2],["floatRing",5,14,30],["duck",2,18,34],["cakeIsland",2,50,90]]},s=n[t.deco]||n.islands,r=!!t.night,o=r?new pe({vertexColors:!0,fog:!0}):Kt("#ffffff",{vertexColors:!0,rim:.25,roughness:.45}),a=440,c=(u,d,f,p,_=.8,g=1.2,m={})=>{var R,w;let x=m.mat||o,b=new qe(Lt[u],x,d);b.frustumCulled=!1;let M=[];for(let T=0;T<d;T++){let y=(T+this.layers.length)%2?1:-1;M.push({side:y,dist:f+Math.random()*(p-f),z:-((T+Math.random()*.8)/d)*a,y:m.y?m.y[0]+Math.random()*(m.y[1]-m.y[0]):u==="planet"?12+Math.random()*30:u==="neon"?-3:u==="floatRing"?-2.25:u==="duck"?-2.2:-2.6,s:_+Math.random()*(g-_),r:Math.random()*Math.PI*2,bob:Math.random()*6})}if(m.tints)for(let T=0;T<d;T++)b.setColorAt(T,new ut(m.tints[T%m.tints.length]));let I={key:u,mesh:b,data:M,span:a,spin:(R=m.spin)!=null?R:u==="planet"?.1:u==="neon"?.4:u==="floatRing"?.15:0,bobAmp:(w=m.bobAmp)!=null?w:u==="buoy"?.35:u==="floatRing"||u==="duck"?.22:u==="balloon"?1.2:.08,face:u==="duck"||u==="sailboat"};return this.layers.push(I),this.scene.add(b),I};s.forEach(([u,d,f,p,_,g])=>c(u,d,f,p,_,g)),r||c("balloon",6,30,95,.9,1.4,{y:[16,38],tints:["#ff7ab8","#ffd23f","#5ac8fa","#7cf0a8","#b69cff","#ff8c42"],spin:.05}),this.dolphins&&(this.scene.remove(this.dolphins.mesh),this.dolphins.mesh.dispose(),this.scene.remove(this.gulls.mesh),this.gulls.mesh.dispose());let l=new qe(Lt.dolphin,o,3);l.frustumCulled=!1,this.dolphins={mesh:l,list:[0,1,2].map(()=>({t:-1})),next:2+Math.random()*3,on:!r};let h=new qe(Lt.gull,r?o:Kt("#ffffff",{vertexColors:!0,rim:.2,side:on}),7);if(h.frustumCulled=!1,this.gulls={mesh:h,t:-1,next:3+Math.random()*4,on:!r},this.scene.add(l),this.scene.add(h),this.hideAll(l),this.hideAll(h),this.snow&&(this.scene.remove(this.snow),this.snow.geometry.dispose(),this.snow=null),t.snow||t.night){let d=new _e,f=new Float32Array(500*3);for(let p=0;p<500;p++)f[p*3]=(Math.random()-.5)*80,f[p*3+1]=Math.random()*30,f[p*3+2]=-Math.random()*120;d.setAttribute("position",new we(f,3)),this.snow=new va(d,new jr({color:t.snow?"#ffffff":t.foam,size:t.snow?.35:.22,transparent:!0,opacity:.9,depthWrite:!1})),this.snow.userData.night=!t.snow,this.snow.frustumCulled=!1,this.scene.add(this.snow)}}update(t,e,n,s=0,r=0){this.time+=t,this.skyU.uTime.value=this.time,this.waterU.uTime.value=this.time,this.sky.position.copy(e.position),this.water.position.x=e.position.x,this.water.position.z=e.position.z-200,this.sun.target.position.set(s,r,n-4),this.sun.position.copy(this.sun.target.position).add(Yh);let o=this._m,a=this._q,c=this._v,l=this._s;this.cloudData.forEach((d,f)=>{d.x+=d.v*t*.6,d.z>e.position.z+40&&(d.z-=420),d.z<e.position.z-420&&(d.z+=420),c.set(d.x,d.y,d.z),a.identity(),l.set(d.s,d.s*.8,d.s),o.compose(c,a,l),this.clouds.setMatrixAt(f,o)}),this.clouds.instanceMatrix.needsUpdate=!0;let h=this._yAxis||(this._yAxis=new P(0,1,0)),u=e.position.z;for(let d of this.layers)d.data.forEach((f,p)=>{f.z>u+40&&(f.z-=d.span),f.z<u-d.span+40&&(f.z+=d.span),f.r+=t*d.spin;let _=this.pathX(f.z)+f.side*f.dist;if(c.set(_,f.y+Math.sin(this.time*.8+f.bob)*d.bobAmp,f.z),d.face?a.setFromAxisAngle(h,f.side>0?Math.PI*.75+Math.sin(f.bob)*.4:Math.PI*.25+Math.sin(f.bob)*.4):a.setFromAxisAngle(h,f.r),d.key==="floatRing"||d.key==="duck"){this._e=this._e||new Xe;let g=this._q2||(this._q2=new Ve);g.setFromEuler(this._e.set(Math.sin(this.time*1.1+f.bob)*.06,0,Math.cos(this.time*.9+f.bob)*.06)),a.premultiply(g)}l.setScalar(f.s),o.compose(c,a,l),d.mesh.setMatrixAt(p,o)}),d.mesh.instanceMatrix.needsUpdate=!0;if(this.updateLife(t,e),this.snow){let d=this.snow.geometry.attributes.position,f=this.snow.userData.night;for(let p=0;p<d.count;p++){let _=d.getY(p)-t*(f?.4:3.5),g=d.getZ(p);_<-2&&(_+=30),g>e.position.z+5&&(g-=120),g<e.position.z-120&&(g+=120),d.setY(p,_),d.setZ(p,g),d.setX(p,d.getX(p)+Math.sin(this.time+p)*t*.5)}d.needsUpdate=!0,this.snow.position.x=e.position.x}}};var nn=new Map,qa=1,mn=()=>(qa=qa*16807%2147483647)/2147483647;function xr(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function yr(i,{repeat:t=!0,aniso:e=8}={}){let n=new Zn(i);return n.colorSpace=Ne,t&&(n.wrapS=n.wrapT=ri),n.anisotropy=e,n}var $a=(i,t)=>{let e=new ut(i),n={};return e.getHSL(n),e.setHSL(n.h,Math.min(1,n.s*(t<1?1.08:.95)),Math.max(0,Math.min(1,n.l*t))),"#"+e.getHexString()},gr=["#ff5fa2","#ffd23f","#3ddc97","#5ac8fa","#b69cff","#ff8c42","#ffffff"];function Vd(i){let t="deck:"+i.name;if(nn.has(t))return nn.get(t);qa=11;let e=512,n=512,[s,r]=xr(e,n),o=5,a=e/o,c=n/4;for(let h=0;h<4;h++){let u=h<2?i.stripeA:i.stripeB;r.fillStyle=$a(u,.9),r.fillRect(0,h*c,e,c);for(let d=0;d<o;d++){let f=d*a+5,p=h*c+5,_=a-10,g=c-10,m=16,x=r.createLinearGradient(f,p,f+_,p+g);x.addColorStop(0,$a(u,1.07)),x.addColorStop(.5,u),x.addColorStop(1,$a(u,.94)),r.fillStyle=x,mo(r,f,p,_,g,m),r.fill(),r.strokeStyle="rgba(255,255,255,0.55)",r.lineWidth=3,mo(r,f+4,p+4,_-8,g-8,m-4),r.stroke();let b=1+Math.floor(mn()*3);for(let M=0;M<b;M++){let I=f+14+mn()*(_-28),R=p+14+mn()*(g-28),w=mn()*Math.PI;r.save(),r.translate(I,R),r.rotate(w),r.globalAlpha=.7,r.fillStyle=gr[Math.floor(mn()*(gr.length-1))],mo(r,-5,-2,10,4,2),r.fill(),r.restore()}}}for(let h=0;h<900;h++)r.fillStyle=`rgba(${mn()<.5?"255,255,255":"120,90,140"},${.05+mn()*.05})`,r.fillRect(mn()*e,mn()*n,2,2);let l=yr(s);return l.wrapS=Mi,nn.set(t,l),l}function Gd(i){let t="side:"+i.name;if(nn.has(t))return nn.get(t);qa=23;let e=512,n=256,[s,r]=xr(e,n),o=i.icing||"#fff6fb",a=i.sponge||"#f3c48a",c=i.jam||"#ff6f9c",l=i.cream||"#fffaf0",h=(d,f,p)=>{r.fillStyle=p,r.fillRect(0,d,e,f-d)};h(0,n,a),h(n*.5,n*.56,c),h(n*.56,n*.62,l),h(n*.8,n,$a(a,.86));for(let d=0;d<1400;d++){let f=n*.25+mn()*n*.75;f>n*.5&&f<n*.62||(r.fillStyle=`rgba(110,60,20,${.08+mn()*.12})`,r.beginPath(),r.arc(mn()*e,f,1+mn()*2.2,0,Math.PI*2),r.fill())}r.fillStyle=o,r.fillRect(0,0,e,n*.2);for(let d=0;d<14;d++){let f=d/14*e+mn()*20,p=n*(.06+mn()*.28),_=9+mn()*9;for(let g of[-e,0,e])r.beginPath(),r.moveTo(g+f-_,n*.18),r.lineTo(g+f-_,n*.2+p),r.arc(g+f,n*.2+p,_,Math.PI,0,!0),r.lineTo(g+f+_,n*.18),r.fill()}r.fillStyle="rgba(255,255,255,0.55)",r.fillRect(0,n*.035,e,4);for(let d=0;d<e;d+=32)r.beginPath(),r.arc(d+16,n*.2,16,0,Math.PI),r.fillStyle=o,r.fill();let u=yr(s);return nn.set(t,u),u}function Ya(i="#ffffff",t="#ff4d6d"){let e="cane:"+i+t;if(nn.has(e))return nn.get(e);let n=128,[s,r]=xr(n,n);r.fillStyle=i,r.fillRect(0,0,n,n),r.fillStyle=t;for(let c=-2;c<4;c++)r.beginPath(),r.moveTo(c*64,0),r.lineTo(c*64+32,0),r.lineTo(c*64+32+n,n),r.lineTo(c*64+n,n),r.closePath(),r.fill();let o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.45,"rgba(255,255,255,0.18)"),o.addColorStop(.55,"rgba(255,255,255,0.18)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,n,n);let a=yr(s,{aniso:4});return nn.set(e,a),a}function Zh(i="#ff5fa2",t="#ffffff"){let e="swirl:"+i+t;if(nn.has(e))return nn.get(e);let n=256,[s,r]=xr(n,n);r.translate(n/2,n/2),r.fillStyle=t,r.beginPath(),r.arc(0,0,n/2,0,Math.PI*2),r.fill(),r.fillStyle=i;for(let a=0;a<3;a++){r.beginPath();for(let c=0;c<=60;c++){let l=c/60,h=a*(Math.PI*2/3)+l*Math.PI*3.2,u=l*(n/2);r.lineTo(Math.cos(h)*u,Math.sin(h)*u)}for(let c=60;c>=0;c--){let l=c/60,h=a*(Math.PI*2/3)+l*Math.PI*3.2+.55,u=l*(n/2);r.lineTo(Math.cos(h)*u,Math.sin(h)*u)}r.closePath(),r.fill()}let o=yr(s,{repeat:!1,aniso:4});return nn.set(e,o),o}function Kh(i,t,e,{beads:n=1.6,depth:s=.25,radial:r=10}={}){let o=new ar(i,t,e,r,!1),a=o.attributes.position,c=i.getLength(),l=new P,h=new P;for(let u=0;u<=t;u++){let d=u/t;i.getPointAt(d,l);let f=d*c,p=1-s+s*Math.abs(Math.sin(f/n*Math.PI));for(let _=0;_<=r;_++){let g=u*(r+1)+_;h.fromBufferAttribute(a,g).sub(l).multiplyScalar(p).add(l),a.setXYZ(g,h.x,h.y,h.z)}}return o.computeVertexNormals(),o}function Wd(){let i="field";if(nn.has(i))return nn.get(i);let[t,e]=xr(128,256),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"rgba(255,255,255,0.85)"),n.addColorStop(.55,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0.2)"),e.fillStyle=n,e.fillRect(0,0,128,256),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,0.18)";for(let r=-4;r<8;r++)e.beginPath(),e.moveTo(r*40,256),e.lineTo(r*40+14,256),e.lineTo(r*40+14+128,0),e.lineTo(r*40+128,0),e.closePath(),e.fill();e.globalCompositeOperation="source-over",e.fillStyle="rgba(255,255,255,0.9)",e.fillRect(0,0,128,6);let s=yr(t,{repeat:!1,aniso:4});return nn.set(i,s),s}function Xd(){let i="glow";if(nn.has(i))return nn.get(i);let[t,e]=xr(128,128),n=e.createRadialGradient(64,64,4,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.5,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=yr(t,{repeat:!1,aniso:1});return nn.set(i,s),s}var sn=be.TRACK_W/2,vr=9,u1=i=>14+i*3.2,f1=[125,100,80,64,52,42,33,25,16];function d1(i){return{smash:10+vr*6+18,squeeze:10+vr*5+18,scale:34,boss:34}[i]}var ze=new Zt,Ye=new Ve,Ri=new Xe,Ee=new P,In=new P;function $d(i,t){let e=new ut;return e.setHSL(i/t*.85,.85,.66),e}var Za=class{constructor(t,e,n){this.scene=t,this.spec=e,this.quality=n,this.root=new ce,t.add(this.root),this.disposables=[],this.time=0;let s=e.theme;this.total=e.length+d1(e.goal.type),this.buildTrack(s),this.buildFood(),this.buildGates(),this.buildWalls(),this.buildObstacles(s),this.buildKeys(),this.buildFinish(s)}own(t){return this.disposables.push(t),t}W(t,e,n=0,s=new P){return Na(this.spec.path,t,e,n,s)}place(t,e,n,s=0,r=!1){return this.W(e,n,s,t.position),t.rotation.order="YXZ",t.rotation.y=Zi(this.spec.path,n),r&&(t.rotation.x=wd(this.spec.path,n)),t}ribbon(t,e,n,s,r,o,{step:a=1,vScale:c=5,sides:l=!0}={}){let h=[],u=[],d=[],f=Math.max(2,Math.ceil((s-n)/a)+1),p=new P,_=(m,x,b,M,I,R)=>{let w=h.length/3;for(let T=0;T<f;T++){let y=n+(s-n)*T/(f-1);this.W(m,y,x,p),h.push(p.x,p.y,p.z),u.push(I,y/c),this.W(b,y,M,p),h.push(p.x,p.y,p.z),u.push(R,y/c)}for(let T=0;T<f-1;T++){let y=w+T*2;d.push(y,y+1,y+2,y+1,y+3,y+2)}};_(t,r,e,r,0,1),l&&o!=null&&(_(t,o,t,r,0,.05),_(e,r,e,o,0,.05));let g=new _e;return g.setAttribute("position",new zt(h,3)),g.setAttribute("uv",new zt(u,2)),g.setIndex(d),g.computeVertexNormals(),this.own(g)}dispose(){this.scene.remove(this.root),this.root.traverse(t=>{t.isInstancedMesh&&t.dispose()}),this.disposables.forEach(t=>t.dispose&&t.dispose())}buildTrack(t){let e=this.total+30,n=-18,s=sn+1,r=1.5,o=!!t.night,a=this.quality.shadows,c=this.own(Jn("#ffffff",{map:Vd(t),rimStrength:0,roughness:.7,lift:.03})),l=new it(this.ribbon(-s,s,n,n+e,0,null,{sides:!1,vScale:8}),c);l.receiveShadow=a,this.root.add(l);let h=this.own(Gd(t).clone());h.needsUpdate=!0;let u=this.own(Jn("#ffffff",{map:h,rimStrength:.15,roughness:.75,lift:o?.25:.06}));for(let Y of[-1,1]){let j=[],pt=[],Nt=[],$=Math.ceil(e/1)+1,ot=new P;for(let lt=0;lt<$;lt++){let Mt=n+e*lt/($-1);for(let[Gt,Vt]of[[.02,1],[-r,0]])this.W(Y*s,Mt,Gt,ot),j.push(ot.x,ot.y,ot.z),pt.push(Mt/5,Vt)}for(let lt=0;lt<$-1;lt++){let Mt=lt*2;Y>0?Nt.push(Mt,Mt+1,Mt+2,Mt+1,Mt+3,Mt+2):Nt.push(Mt,Mt+2,Mt+1,Mt+1,Mt+2,Mt+3)}let St=new _e;St.setAttribute("position",new zt(j,3)),St.setAttribute("uv",new zt(pt,2)),St.setIndex(Nt),St.computeVertexNormals(),this.root.add(new it(this.own(St),u))}let d=o?this.own(new pe({color:t.icing})):Kt(t.icing,{rim:.3,roughness:.32,lift:.08});for(let Y of[-1,1]){let j=[];for(let Nt=n;Nt<=n+e;Nt+=2)j.push(this.W(Y*(s-.1),Nt,.02));let pt=new ds(j);this.root.add(new it(this.own(Kh(pt,Math.ceil(e/.22),.15,{beads:.5,depth:.35,radial:8})),d))}let f=this.own(Ya(t.caneA,t.caneB).clone());f.needsUpdate=!0,f.repeat.set(e/1.4,1);let p=this.own(o?new pe({map:f}):Jn("#ffffff",{map:f,rimStrength:.35,roughness:.3,lift:.05}));[-1,1].forEach(Y=>{let j=[];for(let $t=n;$t<=n+e;$t+=2)j.push(this.W(Y*(sn+.35),$t,.2));let pt=new ds(j),Nt=new it(this.own(new ar(pt,Math.ceil(e/1.2),.2,12,!1)),p);Nt.castShadow=!1,this.root.add(Nt)});let _=Math.ceil(e/14)*2,g=this.own(Ya(t.caneA,t.caneB).clone());g.needsUpdate=!0,g.repeat.set(2,3);let m=new qe(this.own(new Ae(.5,.5,1,14,1,!0)),this.own(Jn("#ffffff",{map:g,rimStrength:.2,roughness:.35})),_),x=new qe(this.own(new oo(.55,1.15,24,1)),this.own(new pe({color:t.foam,transparent:!0,opacity:.75,depthWrite:!1})),_);this.foam=x,this.foamData=[];for(let Y=0;Y<_;Y++){let j=Y%2?1:-1,pt=n+Math.floor(Y/2)*14,Nt=uo(this.spec.path,pt)-r+.05,$t=-6,$=Math.max(.5,Nt-$t);this.W(j*(sn-.2),pt,0,Ee);let ot=Ee.x,St=Ee.z;Ee.y=$t+$/2,ze.compose(Ee,Ye.identity(),In.set(1,$,1)),m.setMatrixAt(Y,ze),this.foamData.push({x:ot,z:St,ph:Math.random()*6})}this.root.add(m),x.frustumCulled=!1,this.root.add(x);let b=[];for(let Y=14,j=0;Y<this.total+6;Y+=15,j++)b.push({d:Y,sd:j%2?1:-1,ph:Math.random()*6});this.lollies=b;let M=new qe(this.own(new Ae(.06,.06,1.7,8)),Kt("#ffffff",{rim:.2,roughness:.4}),Math.max(1,b.length)),I=this.own(new Ae(.62,.62,.16,32));I.rotateX(Math.PI/2);let R=Zh(t.jam,"#ffffff"),w=Zh(t.caneB,"#ffffff"),T=[R,w].map(Y=>this.own(o?new pe({map:Y}):Jn("#ffffff",{map:Y,rimStrength:.3,roughness:.22,lift:.06})));this.lollyDiscs=T.map(Y=>{let j=new qe(I,Y,Math.max(1,Math.ceil(b.length/2)));return j.castShadow=a,j.frustumCulled=!1,this.root.add(j),j}),b.forEach((Y,j)=>{this.W(Y.sd*(sn+.7),Y.d,.85,Ee),Ye.setFromEuler(Ri.set(0,Zi(this.spec.path,Y.d),0)),ze.compose(Ee,Ye,In.set(1,1,1)),M.setMatrixAt(j,ze),this.W(Y.sd*(sn+.7),Y.d,1.95,Ee),Y.pos=Ee.clone(),Y.yaw=Zi(this.spec.path,Y.d),Y.mesh=this.lollyDiscs[j%2],Y.slot=Math.floor(j/2)}),M.castShadow=a,M.frustumCulled=!1,this.root.add(M),this.updateLollies(0);let y=[];for(let Y=4;Y<this.total+10;Y+=3.75)for(let j of[-1,1])y.push({d:Y+(j>0?1.8:0),sd:j});let v=new qe(this.own(new Re(.2,14,8,0,Math.PI*2,0,Math.PI/2)),Kt("#ffffff",{rim:.35,roughness:.25,lift:.1}),y.length),S=new ut;y.forEach((Y,j)=>{this.W(Y.sd*(sn+.7),Y.d,.02,Ee),ze.compose(Ee,Ye.identity(),In.set(1,1.1,1)),v.setMatrixAt(j,ze),v.setColorAt(j,S.set(gr[j%6]))}),v.frustumCulled=!1,this.root.add(v);let D=new it(this.own(new Ae(2.25,2.25,.08,48)),Kt(t.caneB,{rim:0,roughness:.4}));D.position.set(0,.04,0),D.receiveShadow=a,this.root.add(D);let U=new it(this.own(new Ae(1.85,1.85,.1,48)),Kt("#ffffff",{rim:0,roughness:.45}));U.position.set(0,.05,0),U.receiveShadow=a,this.root.add(U);let k=new ds(Array.from({length:48},(Y,j)=>new P(Math.cos(j/48*Math.PI*2)*2.2,.1,Math.sin(j/48*Math.PI*2)*2.2)),!0),X=new it(this.own(Kh(k,160,.11,{beads:.35,depth:.4})),d);this.root.add(X);let H=this.spec.length;this.buildDonutGate(H,t);let Q=this.own(Bd("#ffffff","#2a1740",8));Q.repeat.set(8,1);let z=new it(this.own(new $e(be.TRACK_W+.6,1.2)),this.own(Jn("#ffffff",{map:Q,rimStrength:0})));z.rotation.x=-Math.PI/2,z.position.set(0,.012,-H),this.root.add(z)}buildDonutGate(t,e){let n=sn+1.35,s=.85,r=96,o=28,a=this.own(new Fe(n,s,o,r)),c=a.attributes.position,l=new Float32Array(c.count*3),h=new ut("#e2a35a"),u=new ut("#c27a38"),d=new ut(e.jam==="#18f0ff"?"#ff5fe0":"#ff7ab8"),f=new ut,p=(y,v)=>Math.abs(Math.sin(v))>.32-.22*Math.sin(y*9)*Math.cos(y*4);for(let y=0;y<=o;y++)for(let v=0;v<=r;v++){let S=y*(r+1)+v,D=v/r*Math.PI*2,U=y/o*Math.PI*2;if(p(D,U)?f.copy(d):f.copy(h).lerp(u,Math.max(0,-Math.cos(U))*.6),f.toArray(l,S*3),p(D,U)){let k=c.getX(S),X=c.getY(S),H=c.getZ(S),Q=Math.cos(D)*n,z=Math.sin(D)*n;c.setXYZ(S,Q+(k-Q)*1.04,z+(X-z)*1.04,H*1.04)}}a.setAttribute("color",new we(l,3)),a.computeVertexNormals();let _=new ce;this.place(_,0,t,.9);let g=new it(a,Kt("#ffffff",{vertexColors:!0,rim:.3,roughness:.35,lift:.05}));g.castShadow=this.quality.shadows,_.add(g);let m=170,x=new qe(this.own(new ci(.045,.16,2,6)),Kt("#ffffff",{rim:.2,roughness:.3}),m),b=new P,M=new P,I=new P(0,1,0),R=new Ve,w=0,T=0;for(;w<m&&T++<4e3;){let y=Math.random()*Math.PI*2,v=Math.random()*Math.PI*2;if(!p(y,v)||Math.abs(Math.sin(v))<.45)continue;let S=Math.cos(y)*n,D=Math.sin(y)*n;M.set(Math.cos(v)*Math.cos(y),Math.cos(v)*Math.sin(y),Math.sin(v)),b.set(S,D,0).addScaledVector(M,s*1.05),Ye.setFromUnitVectors(I,M),R.setFromAxisAngle(M,Math.random()*Math.PI),Ye.premultiply(R);let U=new P().crossVectors(M,I).normalize();U.lengthSq()<.01&&U.set(1,0,0);let k=new Ve().setFromAxisAngle(U,Math.PI/2);Ye.premultiply(k),ze.compose(b,Ye,In.set(1,1,1)),x.setMatrixAt(w,ze),x.setColorAt(w,new ut(gr[w%gr.length])),w++}x.count=w,_.add(x),this.root.add(_),this.donutGate=_}updateLollies(t){if(this.lollies){for(let e of this.lollies)Ye.setFromEuler(Ri.set(0,e.yaw,Math.sin(t*.8+e.ph)*.25+t*.6*e.sd)),ze.compose(e.pos,Ye,In.set(1,1,1)),e.mesh.setMatrixAt(e.slot,ze);this.lollyDiscs.forEach(e=>e.instanceMatrix.needsUpdate=!0)}}buildFood(){let t=this.spec;this.foodMeshes={};let e=Kt("#ffffff",{vertexColors:!0,rim:.3,roughness:.36}),n={};t.items.forEach((r,o)=>{(n[r.k]=n[r.k]||[]).push(o)}),Object.keys(n).forEach(r=>{let o=n[r],a=new qe(Lt[r],e,o.length);a.castShadow=this.quality.shadows,a.frustumCulled=!1,o.forEach((c,l)=>{let h=t.items[c];h.mesh=a,h.slot=l,h.alive=!0,h.junk=ho.includes(h.k),h.anim=0,h.phase=Math.random()*6}),this.foodMeshes[r]=a,this.root.add(a)});let s=Kt("#ffffff",{vertexColors:!0,rim:.45,roughness:.26,metalness:.55});this.coinMesh=new qe(Lt.coin,s,Math.max(1,t.coins.length)),this.coinMesh.frustumCulled=!1,this.coinMesh.castShadow=this.quality.shadows,t.coins.forEach((r,o)=>{r.slot=o,r.alive=!0,r.anim=0}),t.coins.length||(this.coinMesh.count=0),this.root.add(this.coinMesh)}buildGates(){let t=this.spec.theme,e=this.own(new Ae(.16,.16,2.9,14)),n=this.own(new Re(.26,16,12)),s=this.own(Ya("#ffffff",t.caneB).clone());s.needsUpdate=!0,s.repeat.set(1,3);let r=this.own(Jn("#ffffff",{map:s,rimStrength:.3,roughness:.3})),o=Kt("#ffd23f",{rim:.4,roughness:.2,metalness:.35}),a=Wd(),c=Xd();this.spec.gates.forEach(l=>{let h=new ce;this.place(h,0,l.d);let u=l.opts.length,d=be.TRACK_W/u;l.panels=[];for(let f=0;f<=u;f++){let p=new it(e,r);p.position.set(-sn+f*d,1.45,0),p.castShadow=this.quality.shadows,h.add(p);let _=new it(n,o);_.position.set(-sn+f*d,3,0),h.add(_)}l.opts.forEach((f,p)=>{let _=-sn+d*(p+.5),g=this.own(new pe({color:"#3ddc97",map:a,transparent:!0,opacity:.9,depthWrite:!1,side:on})),m=new it(this.own(new $e(d-.3,2.7)),g);m.position.set(_,1.4,0),h.add(m);let x=this.own(Jn("#3ddc97",{rimStrength:.35,roughness:.22,lift:.08})),b=new it(this.own(new ci(.17,d-.6,4,12)),x);b.rotation.z=Math.PI/2,b.position.set(_,2.8,0),b.castShadow=this.quality.shadows,h.add(b);let M=this.own(new pe({color:"#3ddc97",map:c,transparent:!0,opacity:.55,depthWrite:!1})),I=new it(this.own(new $e(d-.2,3.2)),M);I.rotation.x=-Math.PI/2,I.position.set(_,.03,.6),h.add(I);let R=f.op==="?"?"?":`${f.op}${f.v}`,w=this.own(ys(R,{w:512,h:256,size:170,strokeW:22})),T=new it(this.own(new $e(Math.min(d-.4,3.2),Math.min(d-.4,3.2)/2)),this.own(new pe({map:w,transparent:!0,depthWrite:!1,toneMapped:!1})));T.position.set(_,1.65,.05),T.renderOrder=3,h.add(T),l.panels.push({x0:-sn+d*p,x1:-sn+d*(p+1),cx:_,mat:g,frameMat:x,glowMat:M,panel:m,lab:T,opt:f})}),l.group=h,l.used=!1,this.root.add(h)})}setGateColors(t,e){t.panels.forEach((n,s)=>{n.mat.color.set(e[s]),n.frameMat.color.set(e[s]),n.glowMat&&n.glowMat.color.set(e[s])})}makeBlockWall(t,e,n,s,r,o,a=.9){let c=new ce;this.place(c,0,n),this.root.add(c);let l=0,h=e-t,u=Math.max(1,Math.round(h/.95)),d=h/u,f=.62,p=u*s,_=this.own(new re(d*.96,f*.94,a)),g=new qe(_,Kt("#ffffff",{rim:.2}),p);g.castShadow=this.quality.shadows,g.frustumCulled=!1;let m=[],x=new ut(r),b=new ut(o),M=0;for(let R=0;R<s;R++)for(let w=0;w<u;w++){let T=R%2?d*.25:-d*.25,v={x:t+d*(w+.5)+(w===0||w===u-1?0:T*0),y:f*(R+.5),z:l,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,wx:0,wy:0,wz:0,live:!0,s:1};m.push(v),g.setColorAt(M,(R+w)%2?x:b),M++}let I={im:g,blocks:m,broken:!1,x0:t,x1:e,z:l,rows:s,holder:c};return this.updateWall(I,0),c.add(g),I}updateWall(t,e){let n=!1;return t.blocks.forEach((s,r)=>{t.broken&&s.live&&(s.vy-=22*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.rx+=s.wx*e,s.ry+=s.wy*e,s.rz+=s.wz*e,s.y<-6&&(s.live=!1,s.s=0),n=!0),Ri.set(s.rx,s.ry,s.rz),Ye.setFromEuler(Ri),Ee.set(s.x,s.y,s.z),In.setScalar(s.s),ze.compose(Ee,Ye,In),t.im.setMatrixAt(r,ze)}),t.im.instanceMatrix.needsUpdate=!0,n}breakWall(t,e,n=1){t.broken=!0,t.blocks.forEach(s=>{let r=s.x-e;s.vx=r*(1.5+Math.random()*2)*n+(Math.random()-.5)*3,s.vy=(4+Math.random()*7)*n,s.vz=-(6+Math.random()*10)*n,s.wx=(Math.random()-.5)*14,s.wy=(Math.random()-.5)*14,s.wz=(Math.random()-.5)*14})}buildWalls(){this.spec.walls.forEach((t,e)=>{let n=this.makeBlockWall(t.x0,t.x1,t.d,4,"#ffb3d1","#ff8fc0");t.view=n;let s=this.own(ys(`${t.req}`,{w:384,h:192,bg:"#2a1740",fg:"#ffd23f",size:120,strokeW:0,stroke:null,radius:60,sub:null})),r=new it(this.own(new $e(1.8,.9)),this.own(new pe({map:s,transparent:!0})));this.place(r,(t.x0+t.x1)/2,t.d-.46,3.05),this.root.add(r),t.sign=r,t.hit=!1})}buildObstacles(t){let e=this.spec,n=Kt("#ffffff",{vertexColors:!0,rim:.35});e.balls.forEach(f=>{let p=new it(Lt.ball,n);p.castShadow=this.quality.shadows,p.scale.setScalar(1),this.root.add(p),f.mesh=p,f.pos=new P,f.hit=!1});let s=Kt("#ffffff",{rim:.3}),r=this.own(new Ae(.12,.12,4.4,10));r.translate(0,-2.2,0);let o=Kt("#ffffff",{vertexColors:!0,rim:.3});e.hammers.forEach(f=>{let p=new ce;this.place(p,0,f.d),[-1,1].forEach(b=>{let M=new it(this.own(new Ae(.22,.22,6.3,10)),s);M.position.set(b*(sn+.5),3.15,0),M.castShadow=this.quality.shadows,p.add(M)});let _=new it(this.own(new re(be.TRACK_W+1.4,.4,.4)),Kt(t.rail,{rim:.3}));_.position.y=6.3,p.add(_);let g=new ce;g.position.y=6.1,p.add(g);let m=new it(r,s);g.add(m);let x=new it(Lt.hammerHead,o);x.position.y=-4.6,x.rotation.y=Math.PI/2,x.castShadow=this.quality.shadows,g.add(x),f.group=p,f.pivot=g,f.headPos=new P,f.hit=!1,this.root.add(p)});let a=Kt("#ffffff",{vertexColors:!0,rim:.25});e.gaps.forEach(f=>{let p=[];for(let x=f.x-f.w/2-.5;x>-sn-.2;x-=1)p.push(x);for(let x=f.x+f.w/2+.5;x<sn+.2;x+=1)p.push(x);let _=new qe(Lt.pillar,a,p.length);_.castShadow=this.quality.shadows,_.frustumCulled=!1,p.forEach((x,b)=>{this.W(x,f.d,0,Ee),Ye.setFromAxisAngle(new P(0,1,0),Zi(this.spec.path,f.d)),ze.compose(Ee,Ye,In.set(1,1,1)),_.setMatrixAt(b,ze)}),this.root.add(_),f.im=_,f.done=!1;let g=this.own(ys("\u25C0 \u25B6",{w:256,h:128,size:90,fg:"#ffffff",strokeW:14})),m=new it(this.own(new $e(f.w,f.w/2)),this.own(new pe({map:g,transparent:!0,depthWrite:!1})));this.place(m,f.x,f.d,2.9),this.root.add(m)}),e.pads.forEach(f=>{let p=this.own(this.padTexture(f.kind));p.repeat.set(1,f.len/4);let _=this.own(new pe({map:p,transparent:!0,opacity:.95}));p.repeat.set(1,1);let g=new it(this.ribbon(f.x0,f.x1,f.d,f.d+f.len,.02,null,{step:.5,vScale:4,sides:!1}),_);this.root.add(g),f.tex=p;let m=this.own(ys(f.kind==="gym"?"GYM":"BUFFET",{w:512,h:160,bg:f.kind==="gym"?"#2f8cff":"#ff8c42",size:110,radius:50,border:"#2a1740"})),x=new it(this.own(new $e(2.2,.69)),this.own(new pe({map:m,transparent:!0})));this.place(x,(f.x0+f.x1)/2,f.d,2.7),this.root.add(x)});let c=new Cn;c.moveTo(0,0),c.lineTo(4.2,0),c.lineTo(4.2,1.35),c.lineTo(0,0);let l=this.own(new Si(c,{depth:2.6,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2}));l.translate(0,0,-1.3),l.rotateY(Math.PI/2),this.own(Od("#ff5fa2","#ffd23f",2,32)).repeat.set(1,3),e.ramps.forEach(f=>{let p=new it(l,Kt("#ff7ab8",{rim:.3}));this.place(p,f.x,f.d,0,!0),p.castShadow=this.quality.shadows,p.receiveShadow=this.quality.shadows,this.root.add(p),f.used=!1});let u=this.own(new pe({color:"#ffffff",transparent:!0,opacity:.25,depthWrite:!1})),d=Kt("#ffffff",{vertexColors:!0,rim:.5});e.powers.forEach(f=>{let p=new ce;this.place(p,f.x,f.d,1.2),f.baseY=p.position.y-1.2;let _=new it(f.kind==="board"?Lt.board:Lt.magnet,d);f.kind==="board"&&_.scale.setScalar(.8),p.add(_);let g=new it(this.own(new Re(.95,20,14)),u);p.add(g),this.root.add(p),f.group=p,f.model=_,f.taken=!1})}buildKeys(){let t=Kt("#ffffff",{vertexColors:!0,rim:.6}),e=this.own(new pe({color:"#fff3b0",transparent:!0,opacity:.45,depthWrite:!1,side:on})),n=this.own(new oo(.55,.75,32));this.spec.keys.forEach(s=>{let r=new ce;this.place(r,s.x,s.d,1.3),s.baseY=r.position.y-1.3;let o=new it(Lt.key,t);o.scale.setScalar(1.6),o.castShadow=this.quality.shadows,r.add(o);let a=new it(n,e);r.add(a),this.root.add(r),s.group=r,s.model=o,s.ring=a,s.taken=!1})}padTexture(t){let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle=t==="gym"?"#2f8cff":"#ff8c42",n.fillRect(0,0,128,128),n.strokeStyle=t==="gym"?"#9fd0ff":"#ffd23f",n.lineWidth=14,n.lineCap="round",n.lineJoin="round";for(let r=0;r<2;r++){let o=40+r*64;n.beginPath(),t==="gym"?(n.moveTo(24,o),n.lineTo(64,o-28),n.lineTo(104,o)):(n.moveTo(24,o-28),n.lineTo(64,o),n.lineTo(104,o-28)),n.stroke()}let s=new Zn(e);return s.colorSpace=Ne,s.wrapS=s.wrapT=ri,s}buildFinish(t){let e=this.spec.length,n=this.spec.goal.type;if(this.finish={type:n},n==="smash"){this.finish.walls=[];for(let s=0;s<vr;s++){let r=e+10+s*6,o=$d(s,vr),a=o.clone().offsetHSL(0,0,-.08),c=4+Math.floor(s/3),l=this.makeBlockWall(-sn,sn,r,c,"#"+o.getHexString(),"#"+a.getHexString(),1),h=this.own(ys(`x${s+2}`,{w:256,h:128,size:110,fg:"#ffffff",strokeW:18})),u=new it(this.own(new $e(2,1)),this.own(new pe({map:h,transparent:!0,depthWrite:!1})));u.position.set(0,c*.62+.75,-r+.52),u.renderOrder=3,this.root.add(u);let d=new it(this.own(new $e(be.TRACK_W,6)),Kt("#"+o.getHexString(),{rim:0}));d.rotation.x=-Math.PI/2,d.position.set(0,.01,-(r+3)),d.receiveShadow=this.quality.shadows,this.root.add(d),this.finish.walls.push({d:r,view:l,sign:u,mult:s+2,cost:u1(s)})}}else if(n==="squeeze"){this.finish.doors=[];for(let s=0;s<vr;s++){let r=e+10+s*5,o=Dn(f1[s])+.03,a="#"+$d(s,vr).getHexString(),c=new ce;c.position.z=-r;let l=sn+.4-o/2,h=this.own(Jn(a,{rimStrength:.45,transparent:!0,opacity:.62,depthWrite:!1}));[-1,1].forEach(p=>{let _=new it(this.own(new re(l,2.5,.6)),h);_.position.set(p*(o/2+l/2),1.25,0),_.renderOrder=2,c.add(_);let g=new it(this.own(new Ae(.13,.13,2.7,10)),Kt("#ffffff",{rim:.3}));g.position.set(p*(o/2+.05),1.35,.32),g.castShadow=this.quality.shadows,c.add(g)});let u=new it(this.own(new re(o+.5,.22,.22)),Kt("#ffffff",{rim:.3}));u.position.set(0,2.62,.32),c.add(u);let d=this.own(ys(`x${s+2}`,{w:256,h:128,size:110,fg:"#ffffff",strokeW:18})),f=new it(this.own(new $e(1.3,.65)),this.own(new pe({map:d,transparent:!0,depthWrite:!1})));f.position.set(0,3.15,.36),f.renderOrder=3,c.add(f),this.root.add(c),this.finish.doors.push({d:r,w:o,group:c,mult:s+2,wob:0})}}else if(n==="scale"){let s=e+16;this.finish.d=s;let r=new ce;r.position.z=-s;let o=new it(this.own(new re(4.2,.5,4.2)),Kt("#ffffff",{rim:.3}));o.position.y=.25,o.castShadow=o.receiveShadow=this.quality.shadows,r.add(o);let a=new it(this.own(new re(3.6,.16,3.6)),Kt(t.rail,{rim:.2}));a.position.y=.55,a.receiveShadow=this.quality.shadows,r.add(a),this.finish.plate=a;let c=this.own(this.dialTexture(this.spec.goal.target)),l=new it(this.own(new Ae(2.6,2.6,.4,48)),Kt("#ffffff",{rim:.2}));l.rotation.x=Math.PI/2,l.position.set(0,5.2,-3.2),r.add(l);let h=new it(this.own(new rr(2.55,48)),this.own(new pe({map:c})));h.position.set(0,5.2,-2.99),r.add(h);let u=new it(this.own(new Fe(2.62,.22,10,48)),Kt(t.rail,{rim:.4}));u.position.copy(l.position),r.add(u);let d=new it(this.own(new re(.5,3.2,.5)),Kt("#ffffff",{rim:.2}));d.position.set(0,1.9,-3.2),r.add(d);let f=new ce;f.position.set(0,5.2,-2.95);let p=new it(this.own(new re(.14,2.1,.08)),Kt("#ff3355",{rim:0}));p.position.y=.9,f.add(p);let _=new it(this.own(new Ae(.25,.25,.2,20)),Kt("#2a1740",{rim:0}));_.rotation.x=Math.PI/2,f.add(_),r.add(f),this.finish.needle=f,this.finish.needleAngle=this.weightToAngle(0),f.rotation.z=this.finish.needleAngle,this.root.add(r)}else if(n==="boss"){let s=e+16;this.finish.d=s;let r=new it(this.own(new Ae(7,7.4,.8,48)),Kt("#f1d7a6",{rim:.15}));r.position.set(0,-.38,-s),r.receiveShadow=this.quality.shadows,this.root.add(r);let o=new it(this.own(new Fe(5.6,.16,8,64)),Kt("#ffffff",{rim:0}));o.rotation.x=Math.PI/2,o.position.set(0,.05,-s),this.root.add(o);let a=new it(this.own(new Fe(1,.07,6,32)),Kt("#ff4d6d",{rim:0}));a.rotation.x=Math.PI/2,a.position.set(0,.03,-s),this.root.add(a);for(let c=0;c<4;c++){let l=[200,245,295,340][c]*(Math.PI/180),h=new it(this.own(new Ae(.14,.14,5,8)),Kt("#2a1740",{rim:0}));h.position.set(Math.cos(l)*6.6,2.5,-s+Math.sin(l)*6.6),this.root.add(h);let u=new it(this.own(new $e(1.2,2.4)),this.own(Jn(c%2?"#ff4d6d":"#ffd23f",{side:on,rimStrength:0})));u.position.set(Math.cos(l)*6.6+.65,3.6,-s+Math.sin(l)*6.6),this.root.add(u)}}}weightToAngle(t){return(.75-Math.max(0,Math.min(1,t/300))*1.5)*Math.PI}dialTexture(t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.fillStyle="#fffaf0",n.beginPath(),n.arc(256,256,256,0,Math.PI*2),n.fill();let s=a=>-Math.PI/2-(.75-Math.max(0,Math.min(300,a))/300*1.5)*Math.PI,r=(a,c,l,h=150,u=235)=>{n.beginPath(),n.arc(256,256,u,s(a),s(c)),n.arc(256,256,h,s(c),s(a),!0),n.closePath(),n.fillStyle=l,n.fill()};r(0,300,"#e9e3ff"),r(t-30,t+30,"#ffd23f"),r(t-15,t+15,"#7cf0a8"),r(t-5,t+5,"#ff5fa2"),n.strokeStyle="#2a1740",n.fillStyle="#2a1740",n.textAlign="center",n.textBaseline="middle";for(let a=0;a<=300;a+=10){let c=s(a),l=a%50===0;n.lineWidth=l?8:4,n.beginPath(),n.moveTo(256+Math.cos(c)*(l?190:210),256+Math.sin(c)*(l?190:210)),n.lineTo(256+Math.cos(c)*238,256+Math.sin(c)*238),n.stroke(),l&&(n.font='44px "Lilita One", sans-serif',n.fillText(String(a),256+Math.cos(c)*140,256+Math.sin(c)*140))}n.font='64px "Lilita One", sans-serif',n.fillStyle="#ff3355",n.fillText(`${t}`,256,360),n.font='30px "Lilita One", sans-serif',n.fillStyle="#2a1740",n.fillText("TARGET",256,410);let o=new Zn(e);return o.colorSpace=Ne,o}update(t,e){this.updateLollies(this.time),this.foam&&(this.foamData.forEach((o,a)=>{let c=1+Math.sin(this.time*1.6+o.ph)*.12;Ee.set(o.x,-2.33,o.z),Ye.setFromEuler(Ri.set(-Math.PI/2,0,this.time*.2+o.ph)),ze.compose(Ee,Ye,In.set(c,c,c)),this.foam.setMatrixAt(a,ze)}),this.foam.instanceMatrix.needsUpdate=!0),this.time+=t;let n=this.time,s=this.spec,r=o=>o>e-12&&o<e+140;for(let o=0;o<s.items.length;o++){let a=s.items[o];if(!a.alive&&a.anim<=0)continue;if(!r(a.d)&&a.alive){a.parked||(ze.makeScale(0,0,0),a.mesh.setMatrixAt(a.slot,ze),a.parked=!0);continue}a.parked=!1,this.W(a.x,a.d,.3+a.y*1.3+Math.sin(n*3+a.phase)*.12,Ee);let c=Ee.x,l=Ee.y,h=Ee.z,u=1.45;if(!a.alive){a.anim-=t;let d=1-Math.max(0,a.anim)/.18;c+=(a.tx-c)*d,l+=(a.ty-l)*d,h+=(a.tz-h)*d,u*=1-d*.9,a.anim<=0&&(u=0)}Ri.set(a.k==="donut"||a.k==="melon"?0:.25,n*1.6+a.phase,0),Ye.setFromEuler(Ri),Ee.set(c,l,h),In.setScalar(u),ze.compose(Ee,Ye,In),a.mesh.setMatrixAt(a.slot,ze)}Object.values(this.foodMeshes).forEach(o=>o.instanceMatrix.needsUpdate=!0);for(let o=0;o<s.coins.length;o++){let a=s.coins[o];if(!a.alive&&a.anim<=0)continue;let c=1.25;this.W(a.x,a.d,a.y+Math.sin(n*4+o)*.08,Ee);let l=Ee.x,h=Ee.y,u=Ee.z;if(!a.alive){a.anim-=t;let d=1-Math.max(0,a.anim)/.2;l+=(a.tx-l)*d,h+=(a.ty+1.5-h)*d,u+=(a.tz-u)*d,c=1-d,a.anim<=0&&(c=0)}!r(a.d)&&a.alive&&(c=0),Ri.set(0,n*4+o*.3,0),Ye.setFromEuler(Ri),Ee.set(l,h,u),In.setScalar(c),ze.compose(Ee,Ye,In),this.coinMesh.setMatrixAt(a.slot,ze)}this.coinMesh.instanceMatrix.needsUpdate=!0,s.walls.forEach(o=>{o.view.broken&&this.updateWall(o.view,t)}),this.finish.walls&&this.finish.walls.forEach(o=>o.view.broken&&this.updateWall(o.view,t)),s.balls.forEach(o=>{let a=Math.sin(n*o.freq+o.phase)*o.amp,c=1+Math.abs(Math.sin(n*3.2+o.phase))*1.3;o.pos.set(a,c,-o.d),this.W(a,o.d,c,o.mesh.position),o.mesh.rotation.z=-a*1.2,o.mesh.rotation.x=n*2}),s.hammers.forEach(o=>{let a=Math.sin(n*o.speed+o.phase)*1.05;o.pivot.rotation.z=a,o.headPos.set(Math.sin(a)*4.6,6.1-Math.cos(a)*4.6,-o.d)}),s.pads.forEach(o=>{o.tex.offset.y+=t*(o.kind==="gym"?1.2:-1.2)}),s.keys.forEach(o=>{o.taken||(o.group.position.y=o.baseY+1.35+Math.sin(n*2.6)*.18,o.model.rotation.y=n*2.2,o.ring.rotation.z=n,o.ring.scale.setScalar(1+Math.sin(n*5)*.08))}),s.powers.forEach(o=>{o.taken||(o.group.position.y=o.baseY+1.2+Math.sin(n*3)*.2,o.model.rotation.y=n*2)}),this.finish.doors&&this.finish.doors.forEach(o=>{o.wob>0&&(o.wob=Math.max(0,o.wob-t*2),o.group.scale.x=1+Math.sin(o.wob*30)*.06*o.wob,o.group.rotation.z=Math.sin(o.wob*25)*.02*o.wob)})}};var Ka=new Zt,qd=new Ve,Yd=new Xe,Zd=new P,Kd=new P,Jd=new ut,_r=class{constructor(t,e,n,s){this.max=n,this.im=new qe(e,s,n),this.im.frustumCulled=!1,this.im.instanceMatrix.setUsage(ed),this.p=[];for(let r=0;r<n;r++)this.p.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,s:1,rx:0,ry:0,rz:0,wx:0,wy:0,wz:0,drag:0,grow:0,flat:1}),this.im.setColorAt(r,Jd.set("#ffffff")),Ka.makeScale(0,0,0),this.im.setMatrixAt(r,Ka);this.next=0,t.add(this.im)}spawn(t){var s,r,o,a;let e=this.next;this.next=(this.next+1)%this.max;let n=this.p[e];Object.assign(n,{life:t.life||1,max:t.life||1,x:t.x,y:t.y,z:t.z,vx:t.vx||0,vy:t.vy||0,vz:t.vz||0,g:(s=t.g)!=null?s:18,s:t.s||.1,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,wx:(Math.random()-.5)*((r=t.spin)!=null?r:12),wy:(Math.random()-.5)*((o=t.spin)!=null?o:12),wz:(Math.random()-.5)*((a=t.spin)!=null?a:12),drag:t.drag||0,grow:t.grow||0,flat:t.flat||1}),this.im.setColorAt(e,Jd.set(t.color||"#ffffff")),this.im.instanceColor.needsUpdate=!0}update(t){let e=!1;for(let n=0;n<this.max;n++){let s=this.p[n];if(s.life<=0)continue;e=!0,s.life-=t,s.vy-=s.g*t;let r=Math.max(0,1-s.drag*t);s.vx*=r,s.vy*=r,s.vz*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.03&&s.g>0&&(s.y=.03,s.vy*=-.3,s.vx*=.7,s.vz*=.7),s.rx+=s.wx*t,s.ry+=s.wy*t,s.rz+=s.wz*t;let o=Math.max(0,s.life/s.max),a=s.life<=0?0:s.s*(s.grow?1+(1-o)*s.grow:Math.min(1,o*3));Yd.set(s.rx,s.ry,s.rz),qd.setFromEuler(Yd),Zd.set(s.x,s.y,s.z),Kd.set(a,a*s.flat,a),Ka.compose(Zd,qd,Kd),this.im.setMatrixAt(n,Ka)}e&&(this.im.instanceMatrix.needsUpdate=!0)}},Ja=class{constructor(t){this.scene=t,this.cubes=new _r(t,Lt.cube,420,new pe({color:"#ffffff"})),this.puffs=new _r(t,Lt.puff,160,new vn({color:"#ffffff",roughness:.9})),this.stars=new _r(t,Lt.star,120,new pe({color:"#ffffff"})),this.lines=new _r(t,new re(.04,.04,3.5),40,new pe({color:"#ffffff",transparent:!0,opacity:.55}))}crumbs(t,e,n=10,s=1){for(let r=0;r<n;r++){let o=Math.random()*Math.PI*2,a=(2+Math.random()*4)*s;this.cubes.spawn({x:t.x,y:t.y,z:t.z,vx:Math.cos(o)*a,vy:3+Math.random()*5*s,vz:Math.sin(o)*a,s:.07+Math.random()*.09,color:e[r%e.length],life:.6+Math.random()*.4})}}confetti(t,e=60,n=6,s=12){let r=["#ff5fa2","#ffd23f","#3ddc97","#5ac8fa","#b69cff","#ff8c42","#ffffff"];for(let o=0;o<e;o++)this.cubes.spawn({x:t.x+(Math.random()-.5)*n,y:t.y,z:t.z+(Math.random()-.5)*n*.5,vx:(Math.random()-.5)*8,vy:s*(.5+Math.random()*.7),vz:(Math.random()-.5)*8,s:.16+Math.random()*.1,flat:.15,color:r[o%r.length],life:1.8+Math.random()*1.2,g:9,drag:1.6,spin:16})}puff(t,e=6,n="#ffffff",s=.35,r=1.5){for(let o=0;o<e;o++){let a=Math.random()*Math.PI*2;this.puffs.spawn({x:t.x+Math.cos(a)*.3,y:t.y+.1,z:t.z+Math.sin(a)*.3,vx:Math.cos(a)*2.2,vy:r*Math.random(),vz:Math.sin(a)*2.2,g:0,drag:3,s:s*(.6+Math.random()*.6),grow:1.2,color:n,life:.45+Math.random()*.3,spin:2})}}sparkle(t,e=6,n="#ffd23f",s=.16){for(let r=0;r<e;r++){let o=Math.random()*Math.PI*2;this.stars.spawn({x:t.x,y:t.y,z:t.z,vx:Math.cos(o)*3,vy:2+Math.random()*4,vz:Math.sin(o)*3,s:s*(.6+Math.random()*.8),color:n,life:.6+Math.random()*.4,g:6,drag:2,spin:8})}}splash(t,e=40){for(let n=0;n<e;n++){let s=Math.random()*Math.PI*2,r=2+Math.random()*5;this.puffs.spawn({x:t.x,y:t.y,z:t.z,vx:Math.cos(s)*r,vy:6+Math.random()*9,vz:Math.sin(s)*r,s:.2+Math.random()*.3,color:"#e8fbff",life:1+Math.random()*.5,g:20,drag:.5,spin:2})}}sweat(t,e="#9fdcff"){this.puffs.spawn({x:t.x+(Math.random()-.5)*.6,y:t.y,z:t.z,vx:(Math.random()-.5)*3,vy:3+Math.random()*2,vz:(Math.random()-.5)*1,s:.08,color:e,life:.5,g:14,spin:1})}speedLine(t){let e=Math.random()*Math.PI*2,n=3+Math.random()*3;this.lines.spawn({x:t.position.x+Math.cos(e)*n,y:t.position.y+Math.sin(e)*n*.6,z:t.position.z-8-Math.random()*10,vz:60,g:0,s:1,life:.35,spin:0})}update(t){this.cubes.update(t),this.puffs.update(t),this.stars.update(t),this.lines.p.forEach(e=>{e.rx=e.ry=e.rz=0}),this.lines.update(t)}};var jd="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";function Jh(i,t){return new en({vertexShader:jd,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}var ja=class{constructor(t,{samples:e=4}={}){this.r=t,this.enabled=!0,this.bloom=.42,this.threshold=.98,this.vignette=.32,this.saturation=1.12,this.contrast=1.07,this.tint=new ut(1,1,1),this.flash=0;let n={type:qi,depthBuffer:!1,stencilBuffer:!1};this.scene=new Rn(4,4,{type:qi,samples:e}),this.mips=[0,1,2,3].map(()=>new Rn(4,4,n)),this.ups=[0,1,2].map(()=>new Rn(4,4,n)),this.quad=new it(new $e(2,2)),this.quad.frustumCulled=!1,this.fsScene=new Nn,this.fsScene.add(this.quad),this.fsCam=new ir(-1,1,1,-1,0,1),this.mBright=Jh(`uniform sampler2D tMap; uniform vec2 uTexel; uniform float uThr; varying vec2 vUv;
       vec3 s(vec2 o){ return texture2D(tMap, vUv + o * uTexel).rgb; }
       void main(){
         vec3 c = (s(vec2(-1.0,-1.0)) + s(vec2(1.0,-1.0)) + s(vec2(-1.0,1.0)) + s(vec2(1.0,1.0))) * 0.25;
         float br = max(c.r, max(c.g, c.b));
         float soft = clamp(br - uThr + 0.12, 0.0, 0.24);
         soft = soft * soft * (1.0 / 0.48);
         float k = max(soft, br - uThr) / max(br, 1e-4);
         gl_FragColor = vec4(c * k, 1.0);
       }`,{tMap:{value:null},uTexel:{value:new ft},uThr:{value:.8}}),this.mDown=Jh(`uniform sampler2D tMap; uniform vec2 uTexel; varying vec2 vUv;
       void main(){
         vec3 c = texture2D(tMap, vUv).rgb * 4.0;
         c += texture2D(tMap, vUv + vec2(-1.0,-1.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 1.0,-1.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2(-1.0, 1.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 1.0, 1.0) * uTexel).rgb;
         gl_FragColor = vec4(c / 8.0, 1.0);
       }`,{tMap:{value:null},uTexel:{value:new ft}}),this.mUp=Jh(`uniform sampler2D tMap; uniform sampler2D tAdd; uniform vec2 uTexel; varying vec2 vUv;
       void main(){
         vec3 c = vec3(0.0);
         c += texture2D(tMap, vUv + vec2(-2.0, 0.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 2.0, 0.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 0.0,-2.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2( 0.0, 2.0) * uTexel).rgb;
         c += texture2D(tMap, vUv + vec2(-1.0,-1.0) * uTexel).rgb * 2.0;
         c += texture2D(tMap, vUv + vec2( 1.0,-1.0) * uTexel).rgb * 2.0;
         c += texture2D(tMap, vUv + vec2(-1.0, 1.0) * uTexel).rgb * 2.0;
         c += texture2D(tMap, vUv + vec2( 1.0, 1.0) * uTexel).rgb * 2.0;
         gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
       }`,{tMap:{value:null},tAdd:{value:null},uTexel:{value:new ft}}),this.mComp=new en({vertexShader:jd,uniforms:{tScene:{value:null},tBloom:{value:null},uBloom:{value:.5},uVig:{value:.3},uSat:{value:1.08},uCon:{value:1.04},uTint:{value:new ut(1,1,1)},uFlash:{value:0},uAspect:{value:1}},fragmentShader:`
        uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uBloom, uVig, uSat, uCon, uFlash, uAspect; uniform vec3 uTint;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb;
          c += texture2D(tBloom, vUv).rgb * uBloom;
          vec2 q0 = (vUv - 0.5) * vec2(uAspect, 1.0);
          float edge = smoothstep(0.15, 0.95, length(q0) * 1.15);
          c *= mix(vec3(1.0), uTint, 0.3 + 0.7 * edge);
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = max(mix(vec3(l), c, uSat), 0.0);
          c = max(mix(vec3(0.18), c, uCon), 0.0);
          vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
          float v = smoothstep(0.35, 1.05, length(q) * 1.1);
          c *= 1.0 - v * uVig;
          c = mix(c, vec3(1.0), uFlash);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,depthTest:!1,depthWrite:!1}),this.w=4,this.h=4}setSize(t,e,n){let s=Math.max(4,Math.round(t*n)),r=Math.max(4,Math.round(e*n));this.w=s,this.h=r,this.scene.setSize(s,r);let o=s,a=r;for(let c=0;c<4;c++)o=Math.max(2,Math.round(o/2)),a=Math.max(2,Math.round(a/2)),this.mips[c].setSize(o,a),c<3&&this.ups[c].setSize(o,a);this.mComp.uniforms.uAspect.value=s/r}blit(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.fsScene,this.fsCam)}render(t,e){let n=this.r;if(!this.enabled){n.setRenderTarget(null),n.render(t,e);return}n.setRenderTarget(this.scene),n.render(t,e);let s=this.mips;this.mBright.uniforms.tMap.value=this.scene.texture,this.mBright.uniforms.uTexel.value.set(1/this.w,1/this.h),this.mBright.uniforms.uThr.value=this.threshold,this.blit(this.mBright,s[0]);for(let a=1;a<4;a++)this.mDown.uniforms.tMap.value=s[a-1].texture,this.mDown.uniforms.uTexel.value.set(1/s[a-1].width,1/s[a-1].height),this.blit(this.mDown,s[a]);let r=s[3];for(let a=2;a>=0;a--)this.mUp.uniforms.tMap.value=r.texture,this.mUp.uniforms.tAdd.value=s[a].texture,this.mUp.uniforms.uTexel.value.set(.5/r.width,.5/r.height),this.blit(this.mUp,this.ups[a]),r=this.ups[a];let o=this.mComp.uniforms;o.tScene.value=this.scene.texture,o.tBloom.value=r.texture,o.uBloom.value=this.bloom/4,o.uVig.value=this.vignette,o.uSat.value=this.saturation,o.uCon.value=this.contrast,o.uTint.value.copy(this.tint),o.uFlash.value=this.flash,this.blit(this.mComp,null)}dispose(){this.scene.dispose(),this.mips.forEach(t=>t.dispose()),this.ups.forEach(t=>t.dispose())}};var Bn=be.TRACK_W/2,Qd=new P,jn=(i,t,e)=>Math.max(t,Math.min(e,i)),ui=(i,t,e)=>i+(t-i)*e,p1={id:"boss",name:"Big Bruno",gender:"boy",skin:"#e9b48f",hair:"#141018",hairStyle:"topknot",top:"#e9b48f",bottom:"#2a1740",dress:!1,shoes:"#e9b48f",acc:["mawashi","headband"],accColor:"#ff3355"},Qa=class{constructor(t,e){this.canvas=t,this.ui=e,this.state="boot",this.paused=!1,this.timeScale=1,this.slowmo=0,this.shake=0,this.fpsSamples=[],this.keys={},this.drag=null,this.level=1}init(){let t=yt.data.settings.quality;this.quality=this.qualityFor(t),this.renderer=new sr({canvas:this.canvas,antialias:this.quality.aa&&!this.quality.post,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=Ne,this.renderer.toneMapping=co,this.renderer.toneMappingExposure=1,this.post=new ja(this.renderer,{samples:this.quality.aa?4:0}),this.post.enabled=this.quality.post,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=bh,this.renderer.setPixelRatio(this.quality.dpr),this.scene=new Nn,this.camera=new tn(58,16/9,.1,700),this.camera.position.set(0,3,7),this.camLook=new P(0,1.2,0),this.camPos=new P(0,3,7),vd(),this.world=new Xa(this.scene,this.quality,this.renderer),this.fx=new Ja(this.scene),this.player=new Ai(this.skinDef(yt.data.skin),{shadows:this.quality.shadows}),this.scene.add(this.player.root),this.player.onStep=n=>this.onStep(n),this.boardMesh=new it(Lt.board,Kt("#ffffff",{vertexColors:!0,rim:.4})),this.boardMesh.visible=!1,this.boardMesh.scale.setScalar(1.1),this.boardMesh.position.y=.2,this.player.root.add(this.boardMesh),this.blob=new it(new rr(.6,24),new pe({color:"#2a1740",transparent:!0,opacity:.22,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.02,this.scene.add(this.blob),this.resize(),window.addEventListener("resize",()=>this.resize()),this.bindInput(),this.last=performance.now();let e=n=>{requestAnimationFrame(e),this.frame(n)};requestAnimationFrame(e)}qualityFor(t){let e=window.devicePixelRatio||1;return t==="low"?{name:"low",dpr:1,aa:!1,shadows:!1,shadowSize:512,post:!1}:t==="high"?{name:"high",dpr:Math.min(e,2),aa:!0,shadows:!0,shadowSize:2048,post:!0}:{name:"auto",dpr:Math.min(e,1.5),aa:!0,shadows:!0,shadowSize:1024,post:!0}}setQuality(t){yt.data.settings.quality=t,yt.save(),this.quality=this.qualityFor(t),this.renderer.setPixelRatio(this.quality.dpr),this.post.enabled=this.quality.post,this.applyShadows(this.quality.shadows),this.resize()}applyShadows(t){this.quality.shadows=t,this.world.sun.castShadow=t,this.renderer.shadowMap.enabled=t,this.scene.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})}skinDef(t){return Wn(t,yt.data.hat,yt.data.dye)}setSkin(t,e=yt.data.hat,n=yt.data.dye){let s=this.player.weight;this.player.setSkin(Wn(t,e,n)),this.player.setWeight(s,!0),this.player.root.add(this.boardMesh),this.player.setMode("wave"),this.waveT=1.2}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.post.setSize(t,e,this.renderer.getPixelRatio()),this.camera.aspect=t/e;let n=58;if(this.camera.aspect<1.2){let s=2*Math.atan(Math.tan(lo.degToRad(n)/2)*1.2);this.camera.fov=jn(lo.radToDeg(2*Math.atan(Math.tan(s/2)/this.camera.aspect)),n,78)}else this.camera.fov=n;this.baseFov=this.camera.fov,this.camera.updateProjectionMatrix()}bindInput(){this.canvas.addEventListener("pointerdown",n=>{if(J.unlock(),!this.paused){if(this.state==="home"){this.ui.requestStart(),this.drag={x:n.clientX,tx:0,id:n.pointerId};return}this.state==="run"&&(this.drag={x:n.clientX,tx:this.P.tx,id:n.pointerId}),this.state==="finish"&&this.fin&&this.fin.type==="boss"&&this.bossTap()}}),window.addEventListener("pointermove",n=>{if(!this.drag||this.state!=="run"||this.paused)return;let s=be.TRACK_W/(Math.min(window.innerWidth,1100)*.5);this.P.tx=jn(this.drag.tx+(n.clientX-this.drag.x)*s,-Bn,Bn)});let e=()=>this.drag=null;window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),window.addEventListener("keydown",n=>{if((["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," ","Space"].includes(n.key)||n.code==="Space")&&n.preventDefault(),J.unlock(),this.keys[n.code]=!0,n.repeat)return;if(n.code==="KeyP"){(this.state==="run"||this.state==="finish")&&this.ui.togglePause();return}if(this.ui.modalOpen()||this.paused)return;let s=n.code==="Space"||n.code==="Enter"||n.code==="ArrowUp"||n.code==="KeyW",r=["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(n.code);this.state==="home"&&(s||r)?this.ui.requestStart():this.state==="finish"&&this.fin&&this.fin.type==="boss"&&(s||r)&&this.bossTap()}),window.addEventListener("keyup",n=>this.keys[n.code]=!1),window.addEventListener("blur",()=>this.keys={})}loadLevel(t){this.level=t,this.view&&this.view.dispose(),this.boss&&(this.scene.remove(this.boss.root),this.boss.dispose(),this.boss=null),this.spec=Sd(t),this.player.setExpr("smile",0),this.world.setTheme(this.spec.theme);let e=this.spec.path;this.world.pathX=s=>dr(e,-s).x,this.world.onSplash=s=>this.fx.splash(s,12),this.view=new Za(this.scene,this.spec,this.quality);let n=yt.data.upgrades;this.P={d:0,x:0,tx:0,w:be.W_START,y:0,vy:0,air:!1,stun:0,inv:0,board:0,magnet:0,fever:0,combo:0,comboT:0,coins:0,junk:0,veg:0,walls:0,gates:0,gateIdx:0,itemIdx:0,coinIdx:0,speedMul:1,snackK:1+n.snack*.08,vegK:1+n.veggie*.08,padTick:0,ramp:null,keys:0},this.player.setWeight(this.P.w,!0),this.player.root.position.set(0,0,0),this.player.root.rotation.set(0,0,0),this.player.root.scale.setScalar(1),this.player.setMode("idle"),this.boardMesh.visible=!1,this.fin=null,this.state="home",this.timeScale=1,this.slowmo=0,this.homeT=0,this.snapCam=!0,this.spec.goal.type==="boss"&&this.spawnBoss(),J.music("menu"),J.setFever(!1),this.ui.onLevelLoaded(this.spec),this.emitHud(!0)}spawnBoss(){let t=new Ai(p1,{shadows:this.quality.shadows});t.setWeight(Math.min(300,this.spec.goal.target+70),!0),t.root.scale.setScalar(1.3);let e=this.spec.length+16;t.root.position.set(0,0,-e-1.8),t.setMode("idle"),this.scene.add(t.root),this.boss=t}startRun(){this.state==="home"&&(this.state="run",this.player.setMode("run"),this.turnT=0,J.music("run"),J.play("whoosh"),ae.gameplayStart(),ae.setContext({level:this.level,goal:this.spec.goal.type,skin:yt.data.skin}),this.runStart=performance.now(),this.fpsSamples=[])}pause(t=!1){this.paused||(this.paused=!0,this.drag=null,this.keys={},!t&&(this.state==="run"||this.state==="finish")&&ae.gameplayStop())}resume(){this.paused&&(this.paused=!1,this.last=performance.now(),(this.state==="run"||this.state==="finish")&&ae.gameplayStart())}helps(t,e){let n=this.spec.goal;if(n.type==="squeeze")return e<t-.01?1:e>t+.01?-1:0;if(n.type==="scale"){let s=Math.abs(t-n.target),r=Math.abs(e-n.target);return r<s-.01?1:r>s+.01?-1:0}return e>t+.01?1:e<t-.01?-1:0}tw(t,e,n=0,s=new P){return Na(this.spec&&this.spec.path,t,e,n,s)}sw(t){return this.tw(t.x,-t.z,t.y)}headPos(t=new P){let e=this.player.root.position;return t.set(e.x,e.y+2.3+Ln(this.P.w)*.2,e.z)}setWeight(t,{text:e=!0,cls:n=null,big:s=!1}={}){let r=this.P,o=r.w;t=jn(t,be.W_MIN,be.W_MAX),r.w=t,this.player.setWeight(t);let a=Math.round(t-o);if(e&&a!==0){let c=this.helps(o,t);this.ui.float(`${a>0?"+":""}${a}`,this.headPos(),n||(c>0?"good":c<0?"bad":"neutral"),s)}return t-o}addCombo(){let t=this.P;t.combo=t.comboT>0?t.combo+1:1,t.comboT=1.6,t.combo%10===0&&(this.ui.banner(`COMBO x${t.combo}!`,"combo"),J.play("power")),t.combo===20&&this.level>=6&&t.fever<=0&&this.startFever()}startFever(){this.P.fever=6,J.play("fever"),J.setFever(!0),this.ui.setFever(!0),this.ui.banner("SNACK FEVER!","fever"),this.shake=.3}hitObstacle(t){let e=this.P;if(e.inv>0||e.board>0||e.fever>0)return!1;e.stun=.75,e.inv=1.4,e.combo=0,e.comboT=0,this.player.setMode("stumble"),J.play("bonk"),J.vibrate(80),this.shake=.5,this.pulse("#ff5a7a",.4);let n=Math.min(e.coins,5);if(e.coins-=n,n>0){this.ui.float(`-${n}`,this.headPos(),"coinloss");for(let s=0;s<n*2;s++)this.fx.cubes.spawn({x:this.player.root.position.x,y:this.player.root.position.y+1.4,z:this.player.root.position.z,vx:(Math.random()-.5)*8,vy:6+Math.random()*4,vz:(Math.random()-.2)*6,s:.22,flat:.25,color:"#ffc93c",life:1.2})}return this.fx.sparkle(t?this.sw(t):this.headPos(),6,"#ffffff"),!0}frame(t){if(this.manual)return;let e=(t-this.last)/1e3;if(this.last=t,(!isFinite(e)||e<0)&&(e=0),e=Math.min(e,1/20),this.coverMode){this.coverMode.update(e),this.renderFrame();return}if(this.state==="run"&&!this.paused&&this.quality.name==="auto"&&this.autoQuality(e),!this.paused&&this.state!=="boot"){this.slowmo>0?(this.slowmo-=e,this.timeScale=.22):this.timeScale=ui(this.timeScale,1,Math.min(1,e*8));let n=e*this.timeScale,s=Math.max(1,Math.ceil(n/(1/120))),r=n/s;for(let o=0;o<s;o++)this.update(r);this.updateVisual(n,e)}this.renderFrame()}renderFrame(){this.post.render(this.scene,this.camera)}onStep(t){let e=this.P;if(!e||this.state!=="run"||e.board>0||e.y>.05||t<.5)return;let n=this.player.root.position;Qd.set(n.x,n.y+.08,n.z+.2),this.fx.puff(Qd,t>1?4:2,"#ffffff",.16+.2*t,.5),t>1&&(this.shake=Math.max(this.shake,.1+(t-1)*.15))}pulse(t,e=.35){this.pulseC=this.pulseC||new ut,this.pulseC.set(t),this.pulseT=1,this.pulseW=t==="#ffffff"||t==="#fff4d6"?e*.5:0,this.pulseK=e}autoQuality(t){if(!this.qualityLocked&&(this.fpsSamples.push(t),this.fpsSamples.length>=150)){let e=this.fpsSamples.reduce((s,r)=>s+r,0)/this.fpsSamples.length;this.fpsSamples=[];let n=1/e;n<42&&this.quality.dpr>1?(this.quality.dpr=1,this.renderer.setPixelRatio(1),this.resize()):n<40&&this.post.enabled?this.post.enabled=!1:n<38&&this.quality.shadows?(this.applyShadows(!1),this.qualityLocked=!0):n>=42&&(this.qualityLocked=!0)}}update(t){this.P&&(this.state==="run"?this.updateRun(t):this.state==="finish"&&this.updateFinish(t))}updateRun(t){let e=this.P,n=this.spec;e.stun=Math.max(0,e.stun-t),e.inv=Math.max(0,e.inv-t),e.comboT=Math.max(0,e.comboT-t),e.board>0&&(e.board-=t,e.board<=0&&(this.boardMesh.visible=!1,J.play("land"),this.fx.puff(this.player.root.position,8))),e.magnet=Math.max(0,e.magnet-t),e.fever>0&&(e.fever-=t,e.fever<=0&&(J.setFever(!1),this.ui.setFever(!1)));let s=(this.keys.ArrowRight||this.keys.KeyD?1:0)-(this.keys.ArrowLeft||this.keys.KeyA?1:0);s&&(e.tx=jn(e.tx+s*10*t,-Bn,Bn));let r=Dn(e.w)/2,o=Math.max(0,Bn-r*.85);e.tx=jn(e.tx,-Bn,Bn);let a=jn(e.tx,-o,o),c=e.x;e.x+=(a-e.x)*Math.min(1,t*13),this.steerVel=(e.x-c)/Math.max(t,1e-4);let l=n.speed*(e.stun>0?.35:1)*(e.board>0?1.35:1)*(e.fever>0?1.2:1)*(1-Ln(e.w)*.12);e.speedMul=ui(e.speedMul,l/n.speed,Math.min(1,t*4));let h=e.d;if(e.d+=n.speed*e.speedMul*t,e.air)e.vy-=26*t,e.y+=e.vy*t,e.y<=0&&(e.y=0,e.air=!1,e.vy=0,J.play("land"),this.fx.puff(this.player.root.position,10),this.player.jig.v-=4,this.shake=Math.max(this.shake,.15+Ln(e.w)*.3),this.player.setMode(e.board>0?"hover":"run"));else{e.y=0;for(let x of n.ramps)x.used||e.d>=x.d&&e.d<=x.d+4.2&&Math.abs(e.x-x.x)<1.4&&(e.y=(e.d-x.d)/4.2*1.35,e.onRamp=x);if(e.onRamp&&(e.d>e.onRamp.d+4.2||Math.abs(e.x-e.onRamp.x)>=1.4)){let x=e.onRamp;e.onRamp=null,e.d>x.d+4.2&&(x.used=!0,e.air=!0,e.vy=13.5*(1.25-.55*Ln(e.w)),this.player.setMode("air"),J.play("jump"),this.ui.float("WHEEE!",this.headPos(),"neutral"))}}let u=n.items;for(;e.itemIdx<u.length&&u[e.itemIdx].d<e.d-3;)e.itemIdx++;let d=r+.45,f=e.fever>0;for(let x=e.itemIdx;x<u.length;x++){let b=u[x];if(b.d>e.d+(f?6:1.2))break;if(!b.alive)continue;let M=Math.abs(b.d-e.d),I=Math.abs(b.x-e.x),R=Math.abs(b.y+.4-(e.y+.9));(M<.9&&I<d&&R<1.6||f&&M<6&&I<4&&b.junk===(this.spec.goal.type!=="squeeze"))&&this.eat(b)}let p=n.coins;for(;e.coinIdx<p.length&&p[e.coinIdx].d<e.d-3;)e.coinIdx++;let _=e.magnet>0||e.board>0||e.fever>0;for(let x=e.coinIdx;x<p.length;x++){let b=p[x];if(b.d>e.d+(_?9:1.2))break;if(!b.alive)continue;let M=Math.abs(b.d-e.d),I=Math.abs(b.x-e.x),R=Math.abs(b.y-(e.y+1));(M<.9&&I<d+.1&&R<1.5||_&&M<9&&I<5&&b.y<3.5+e.y)&&this.grabCoin(b)}for(;e.gateIdx<n.gates.length&&n.gates[e.gateIdx].d<h-1;)e.gateIdx++;let g=n.gates[e.gateIdx];g&&!g.used&&h<g.d&&e.d>=g.d&&this.passGate(g);for(let x of n.walls)x.hit||e.d<x.d-.7||e.d>x.d+.6||!(e.x+r*.7>x.x0&&e.x-r*.7<x.x1)||(x.hit=!0,e.w>=x.req||e.board>0||e.fever>0?(this.view.breakWall(x.view,e.x,1),x.sign.visible=!1,e.walls++,J.play("smash"),J.vibrate(40),this.shake=.55,this.slowmo=.07,this.pulse("#fff4d6",.25),this.fx.crumbs(this.tw(e.x,x.d,1.2),["#ffb3d1","#ff8fc0","#ffffff"],18,1.4),this.fx.puff(this.tw(e.x,x.d,.5),8),this.ui.banner("SMASH!","smash"),e.coins+=3,this.ui.float("+3",this.headPos(),"coin"),this.player.setMode("smash"),this.smashPose=.35):(this.hitObstacle(new P(e.x,1.5,-x.d)),e.d=x.d-1.6,e.tx=x.x0>-Bn+.1?-Bn+1.2:Bn-1.2,this.ui.float(`NEED ${x.req}!`,this.headPos(),"bad",!0),x.hit=!1,x.cool=1));for(let x of n.balls){if(Math.abs(x.d-e.d)>1.6){x.hit=!1;continue}if(x.hit)continue;let b=x.pos.x-e.x,M=x.pos.y-(e.y+1);Math.sqrt(b*b+M*M)<1+r*.75&&(x.hit=!0,this.hitObstacle(x.pos)||(this.fx.sparkle(this.sw(x.pos),8,"#ffffff"),J.play("pop")))}for(let x of n.hammers){if(Math.abs(x.d-e.d)>1.3){x.hit=!1;continue}if(x.hit)continue;let b=x.headPos.x-e.x,M=x.headPos.y-(e.y+1.1);Math.abs(b)<.75+r*.7&&Math.abs(M)<1.3&&(x.hit=!0,this.hitObstacle(x.headPos)&&(e.tx=jn(e.x+Math.sign(b||1)*-2.5,-Bn,Bn)))}for(let x of n.gaps){if(x.done||e.d<x.d-.5)continue;if(x.done=!0,Math.abs(e.x-x.x)>x.w/2+.9&&this.hitObstacle(new P(e.x,1.2,-x.d)),e.x=x.x,e.tx=x.x,Dn(e.w)>x.w){let M=be.W_MIN,I=e.w;for(let R=0;R<20;R++){let w=(M+I)/2;Dn(w)<=x.w-.04?M=w:I=w}this.setWeight(M,{big:!0}),this.ui.banner("SQUEEZE!","squeeze"),J.play("squeeze");for(let R=0;R<10;R++)this.fx.sweat(this.headPos());this.player.gulp=1}else this.ui.float("PERFECT FIT",this.headPos(),"good"),J.play("whoosh")}let m=null;for(let x of n.pads)e.d>=x.d&&e.d<=x.d+x.len&&e.x>=x.x0-.2&&e.x<=x.x1+.2&&!e.air&&(m=x);if(m){let x=m.kind==="gym"?-26*e.vegK:26*e.snackK;if(this.setWeight(e.w+x*t,{text:!1}),e.padTick+=t,e.padTick>.22){e.padTick=0;let b=this.headPos();m.kind==="gym"?(this.fx.sweat(b),J.play("sweat")):(this.fx.crumbs(b,kh.burger,2,.4),J.play("eatJunk",Math.random()*3)),this.ui.float(m.kind==="gym"?"-"+Math.round(26*.22*e.vegK):"+"+Math.round(26*.22*e.snackK),b,this.helps(0,x)>0?"good":"bad")}}for(let x of n.keys)x.taken||Math.abs(x.d-e.d)>1.1||Math.abs(x.x-e.x)>r+1||(x.taken=!0,x.group.visible=!1,e.keys++,J.play("power"),J.vibrate(30),this.fx.sparkle(this.tw(x.x,x.d,1.3),18,"#ffd23f",.22),this.ui.keyPickup(Math.min(3,yt.data.keys+e.keys)));for(let x of n.powers)x.taken||Math.abs(x.d-e.d)>1||Math.abs(x.x-e.x)>r+.9||(x.taken=!0,x.group.visible=!1,J.play("power"),this.fx.sparkle(this.tw(x.x,x.d,1.2),14,"#ffffff",.2),x.kind==="board"?(e.board=6,this.boardMesh.visible=!0,this.player.setMode("hover"),this.ui.banner("HOVERBOARD!","power")):(e.magnet=8,this.ui.banner("COIN MAGNET!","power")));if(this.player.mode==="stumble"&&e.stun<=0&&this.player.setMode(e.board>0?"hover":"run"),this.player.mode==="smash"&&(this.smashPose-=t,this.smashPose<=0&&this.player.setMode("run")),e.board>0&&!e.air&&this.player.mode==="run"&&this.player.setMode("hover"),e.board<=0&&this.player.mode==="hover"&&this.player.setMode("run"),!e.coached&&e.d>13&&this.level<=3){e.coached=!0;let x={smash:"EAT JUNK FOOD TO GROW!",squeeze:"EAT VEGGIES TO SLIM DOWN!",scale:`GREEN GATES HELP - HIT ${n.goal.target}!`}[n.goal.type];x&&this.ui.banner(x,"goal")}e.d>=n.length&&this.enterFinish()}eat(t){let e=this.P;t.alive=!1,t.anim=.18;let n=this.headPos();t.tx=n.x,t.ty=n.y-.6,t.tz=n.z;let s=t.junk?4*e.snackK:-4*e.vegK,r=e.w;this.setWeight(e.w+s,{text:!1});let o=this.helps(r,e.w);this.ui.float(`${s>0?"+":""}${Math.round(s)}`,n,o>0?"good":o<0?"bad":"neutral"),t.junk?e.junk++:e.veg++,this.player.eat(t.junk?"junk":"veg"),o<0&&Math.random()<.5&&this.player.setExpr("crunch",.4),this.addCombo(),J.play(t.junk?"eatJunk":"eatVeg",Math.min(e.combo,12)*.5),this.fx.crumbs(this.tw(t.x,t.d,1.2+t.y),kh[t.k],6,.8),e.combo>0&&e.combo%25===0&&t.junk&&J.play("burp",0,.25)}grabCoin(t){let e=this.P;t.alive=!1,t.anim=.2;let n=this.headPos();t.tx=n.x,t.ty=n.y-1,t.tz=n.z;let s=e.fever>0?2:1;e.coins+=s,this.addCombo(),J.play("coin",Math.min(e.combo,14)),this.fx.sparkle(this.tw(t.x,t.d,t.y),2,"#ffd23f",.12),this.ui.hudCoins(e.coins)}passGate(t){let e=this.P;t.used=!0,e.gates++;let n=t.panels.findIndex(l=>e.x>=l.x0&&e.x<l.x1);n<0&&(n=e.x<0?0:t.panels.length-1);let s=t.panels[n],r=s.opt;r.op==="?"&&(r=Td(),J.play("gateMystery"),this.ui.banner(`? = ${r.op}${r.v}`,"mystery"));let o=e.w,a=Bh(e.w,r);this.setWeight(a,{big:!0});let c=this.helps(o,e.w);J.play(c>=0?"gateGood":"gateBad"),c>0&&J.vibrate(25),this.player.setExpr(c>=0?"joy":"shock",.9),this.pulse(c>=0?"#7dffb6":"#ff5a7a",c>=0?.32:.42),this.fovKick=c>=0?7:-3,s.panel.visible=!1,s.lab.visible=!1,this.fx.confetti(this.tw(s.cx,t.d,1.4),26,3,7),this.fx.puff(this.tw(s.cx,t.d,.4),6,"#ffffff"),this.shake=Math.max(this.shake,.18),this.player.gulp=1,t.panels.forEach((l,h)=>{h!==n&&(l.mat.opacity=.15)})}enterFinish(){let t=this.P;this.state="finish";let e=this.spec.goal.type;this.fin={type:e,t:0,phase:"go",mult:1,idx:0,done:!1},t.fever=0,t.board=0,t.magnet=0,this.boardMesh.visible=!1,J.setFever(!1),this.ui.setFever(!1),this.fx.confetti(this.tw(0,this.spec.length,4.5),90,9,7),J.play("gateGood"),this.pulse("#ffffff",.45),this.fovKick=9,this.player.setExpr("joy",1.2),this.ui.enterFinish(e),e==="boss"&&(J.music("boss"),this.fin.p=0,this.fin.phase="walk"),this.player.mode!=="run"&&this.player.setMode("run")}updateFinish(t){let e=this.P,n=this.fin,s=this.spec;if(n.t+=t,e.inv=0,n.type==="smash"){let r=this.view.finish.walls;if(n.phase==="go"){e.x+=(0-e.x)*Math.min(1,t*6),e.d+=12*t,this.player.speed01=1.2;let o=r[n.idx];o&&e.d>=o.d-.9?e.w-o.cost>=be.W_MIN?(this.view.breakWall(o.view,0,1.2),o.sign.visible=!1,this.setWeight(e.w-o.cost,{cls:"neutral"}),n.mult=o.mult,n.idx++,J.play("smash"),J.play("multi",n.idx*1.5),J.vibrate(50),this.shake=.7,this.slowmo=.12,this.pulse("#fff4d6",.3),this.fovKick=5,this.ui.multStamp(`x${o.mult}`),this.fx.crumbs(new P(0,1.5,-o.d),["#ffffff","#ffd23f","#ff8fc7"],14,1.6),this.player.setMode("smash"),n.idx>=r.length&&(n.phase="end",n.t=0,n.win=!0,this.player.setMode("dance"))):(n.phase="end",n.t=0,e.d=o.d-1.9,this.player.setMode("stumble"),J.play("bonk"),this.shake=.5,n.need=Math.ceil(o.cost+be.W_MIN-e.w),n.nextMult=o.mult):this.player.mode==="smash"&&n.t>.2&&this.player.setMode("run")}else n.phase==="end"&&(n.t>.9&&this.player.mode!=="dance"&&this.player.setMode("dance"),n.t>1.6&&this.finishResult())}else if(n.type==="squeeze"){let r=this.view.finish.doors;if(n.phase==="go"){e.x+=(0-e.x)*Math.min(1,t*6),e.d+=10*t;let o=r[n.idx];if(o&&e.d>=o.d-.35)if(Dn(e.w)<=o.w)o.wob=1,n.mult=o.mult,n.idx++,J.play("squeeze"),J.play("multi",n.idx*1.5),this.ui.multStamp(`x${o.mult}`),this.fx.sparkle(new P(0,2,-o.d),8,"#ffffff"),this.player.gulp=1,n.idx>=r.length&&(n.phase="end",n.t=0,n.win=!0,this.player.setMode("dance"));else{n.phase="stuck",n.t=0,e.d=o.d-.35-Dn(e.w)*.05,this.player.setMode("stuck"),J.play("squeeze"),o.wob=1,n.door=o,n.nextMult=o.mult;let a=be.W_MIN,c=e.w;for(let l=0;l<20;l++){let h=(a+c)/2;Dn(h)<=o.w?a=h:c=h}n.need=Math.max(1,Math.ceil(e.w-a))}}else n.phase==="stuck"?(n.door&&(n.door.wob=Math.max(n.door.wob,.6)),n.t%.3<t&&J.play("squeeze"),n.t>1.7&&(n.phase="end",n.t=0,this.player.setMode("idle"))):n.phase==="end"&&(n.t>.2&&this.player.mode!=="dance"&&this.player.setMode("dance"),n.t>1.4&&this.finishResult())}else if(n.type==="scale"){let r=this.view.finish.d;if(n.phase==="go")e.x+=(0-e.x)*Math.min(1,t*6),e.d+=9*t,e.d>=r-3.2&&(n.phase="jump",n.t=0,n.d0=e.d,this.player.setMode("air"),J.play("jump"));else if(n.phase==="jump"){let o=Math.min(1,n.t/.6);e.d=ui(n.d0,r,o),e.y=.62+Math.sin(o*Math.PI)*2.2-(1-o)*.62*(1-o),o>=1&&(e.y=.62,n.phase="weigh",n.t=0,n.ang=this.view.finish.needleAngle,n.av=0,J.play("land"),this.shake=.3+Ln(e.w)*.4,this.fx.puff(new P(0,.7,-r),12),this.player.setMode("idle"),this.player.root.rotation.y=0)}else if(n.phase==="weigh"){let o=this.view.weightToAngle(e.w);if(n.av+=((o-n.ang)*60-n.av*4.5)*t,n.ang+=n.av*t,this.view.finish.needle.rotation.z=n.ang,n.t%.08<t&&J.play("tick",n.t*4),this.ui.scaleReadout(Math.round(ui(0,e.w,Math.min(1,n.t/1.4)))),n.t>2){let a=Math.abs(e.w-s.goal.target);n.mult=a<=5?5:a<=15?3:a<=30?2:1,n.rating=a<=5?"PERFECT!":a<=15?"GREAT!":a<=30?"GOOD":"MISSED",n.diff=Math.round(e.w-s.goal.target),n.win=n.mult>1,n.phase="end",n.t=0,this.ui.multStamp(n.mult>1?`${n.rating} x${n.mult}`:"MISSED!"),J.play(n.mult>1?"stamp":"lose"),this.player.setMode(n.mult>1?"dance":"idle"),n.mult>=5&&this.fx.confetti(new P(0,4,-r),90,6,12)}}else n.phase==="end"&&n.t>1.6&&this.finishResult()}else n.type==="boss"&&this.updateBoss(t)}updateBoss(t){let e=this.P,n=this.fin,s=this.view.finish.d,r=this.boss;if(n.phase==="walk")e.x+=(0-e.x)*Math.min(1,t*6),e.d+=9*t,e.d>=s-1.2&&(e.d=s-1.2,n.phase="ready",n.t=0,this.player.setMode("sumo"),r.setMode("sumo"),this.ui.bossStart(e.w,this.spec.goal.target),J.play("stamp"));else if(n.phase==="ready")n.t>1.6&&(n.phase="fight",n.t=0);else if(n.phase==="fight"){let o=Math.floor(this.level/5);n.p-=t*(.19+o*.006),this.player.push=Math.max(0,this.player.push-t*3),r.push=.6+Math.sin(n.t*9)*.2,n.p>=1?(n.phase="win",n.t=0,n.win=!0,n.mult=5,n.bv=new P(0,11,-15),r.setMode("fall"),J.play("smash"),J.play("win",0,.2),this.shake=.8,this.slowmo=.25,this.ui.bossEnd(!0)):n.p<=-1&&(n.phase="lose",n.t=0,n.win=!1,n.mult=1,n.pv=new P(9,11,3),this.player.setMode("fall"),r.setMode("dance"),J.play("bonk"),this.shake=.6,this.ui.bossEnd(!1)),this.ui.bossMeter(n.p)}else if(n.phase==="win"){let o=r.root.position;n.bv.y-=22*t,o.addScaledVector(n.bv,t),o.y<-2.4&&!n.splashed&&(n.splashed=!0,this.fx.splash(o.clone().setY(-2.2),50),J.play("splash")),n.t>.5&&this.player.mode!=="dance"&&(this.player.setMode("dance"),this.fx.confetti(new P(0,4,-s),100,8,12)),n.t>2.4&&this.finishResult()}else n.phase==="lose"&&(n.pv.y-=22*t,e.x+=n.pv.x*t,e.y+=n.pv.y*t,e.d-=n.pv.z*t,e.y<-2.4&&!n.splashed&&(n.splashed=!0,this.fx.splash(new P(e.x,-2.2,-e.d),50),J.play("splash")),n.t>2.2&&this.finishResult());if(n.phase==="ready"||n.phase==="fight"){let o=s-n.p*4.2,a=.45+Dn(e.w)*.22,c=.5+Dn(Math.min(300,this.spec.goal.target+70))*.33;e.d=o-a,r.root.position.set(0,0,-(o+c)),r.root.rotation.y=0}}bossTap(){let t=this.fin;if(!t||t.phase!=="fight")return;let e=jn(this.P.w/this.spec.goal.target,.35,2.6);t.p+=.05*Math.pow(e,.85),this.player.push=1,this.player.jig.v-=1.5,this.shake=Math.max(this.shake,.12),J.play("tap",Math.random()*4),this.ui.bossTapFx(),this.fx.puff(new P((Math.random()-.5)*1.5,.3,-this.P.d-.5),2,"#ffffff",.25)}finishResult(){if(this.state!=="finish")return;let t=this.P,e=this.fin;this.state="result",ae.gameplayStop(),ae.clearContext();let n=t.coins+25+this.level*4,s=1+yt.data.upgrades.coin*.1,r=e.type,o=1;r==="smash"||r==="squeeze"?o=e.mult>=8?3:e.mult>=5?2:1:r==="scale"?o=e.mult>=5?3:e.mult>=3?2:1:o=e.win?3:0;let a=r==="boss"&&!e.win;a?this.player.setExpr("sad",60):o>=2&&this.player.setExpr("joy",60);let c=Math.round(a?t.coins*s:n*e.mult*s),l={level:this.level,type:r,win:!a,mult:e.mult,base:n,coins:t.coins,total:c,stars:o,weight:Math.round(t.w),need:e.need,nextMult:e.nextMult,rating:e.rating,diff:e.diff,stats:{junk:t.junk,veg:t.veg,coins:t.coins,walls:t.walls,gates:t.gates},keys:t.keys};this.lastResult=l,a?J.play("lose"):(this.player.setMode("dance"),J.play("win"),this.fx.confetti(new P(this.player.root.position.x,3,this.player.root.position.z-1),80,6,10)),J.music("menu"),setTimeout(()=>this.ui.showResult(l),a?300:700)}updateVisual(t,e){let n=this.P;if(!n)return;let s=this.player,r=s.root,o=this.spec;if(this.state==="home")this.homeT+=e,r.position.set(0,0,0),r.rotation.y=ui(r.rotation.y,0,Math.min(1,t*6)),this.waveT>0&&(this.waveT-=e,this.waveT<=0&&s.setMode("idle"));else{let c=this.fin,h=(this.state==="result"||c&&(c.phase==="weigh"||(c.phase==="end"||c.phase==="win")&&s.mode==="dance")?0:Math.PI)+Zi(o.path,n.d);r.rotation.y=ui(r.rotation.y,h,Math.min(1,t*7)),this.tw(n.x,n.d,n.y,r.position),s.steer=jn((this.steerVel||0)/12,-1,1)*(this.state==="run"?1:0),s.speed01=n.speedMul||1}s.update(t),this.boss&&this.boss.update(t),this.tw(n.x,n.d,.02,this.blob.position),this.blob.rotation.z=Zi(o.path,n.d);let a=Dn(n.w)*.7*(1/(1+Math.max(0,n.y)*.25));if(this.blob.scale.setScalar(a),this.blob.visible=r.position.y>-.5,this.view.update(t,n.d),this.fx.update(t),o.gates)for(let c=n.gateIdx;c<o.gates.length;c++){let l=o.gates[c];if(l.d>n.d+90)break;if(l.used)continue;let h=l.panels.map(u=>{if(u.opt.op==="?")return"#b14dff";let d=this.helps(n.w,Bh(n.w,u.opt));return d>0?"#2fd67a":d<0?"#ff4d6d":"#ffd23f"});this.view.setGateColors(l,h)}if(n.fever>0&&Math.random()<.6){let c=new ut().setHSL(performance.now()/600%1,.9,.65);this.fx.stars.spawn({x:r.position.x+(Math.random()-.5),y:r.position.y+.5+Math.random()*1.5,z:r.position.z+.6,vx:0,vy:1,vz:4,s:.14,color:"#"+c.getHexString(),life:.6,g:0,spin:6})}(n.board>0||n.fever>0)&&this.state==="run"&&Math.random()<.5&&this.fx.speedLine(this.camera),this.updateCamera(t,e),this.world.update(t,this.camera,r.position.z,r.position.x,r.position.y),this.emitHud()}updateCamera(t,e){let n=this.P,s=this.player.root,r=Ln(n.w),o=this.camera,a=new P,c=new P,l=o.aspect<1.2,h=4;if(this.state==="home"){let f=this.homeT;l?(a.set(Math.sin(f*.25)*.4,1.7+r*.7,4.9+r*1.6),c.set(0,1+r*.25,0)):(a.set(Math.sin(f*.25)*.5,1.55+r*.6,5.7+r*1.8),c.set(0,.42+r*.2,0)),h=3}else if(this.state==="run"||this.state==="finish"&&this.fin.type!=="boss"&&this.fin.phase==="go"){let f=this.spec.path,p=6.3+r*2.6-(l?1.2:0);this.tw(n.x*(l?.22:.55),n.d-p,0,a),a.y=Math.max(a.y,uo(f,n.d))+n.y*.6+3.9+r*1.9+(l?.5:0),this.tw(n.x*.4,n.d+6,0,c),c.y=Math.max(c.y,uo(f,n.d)-.6)+1.2+n.y*.5,h=6,this.state==="finish"&&(this.fin.type==="squeeze"?(a.set(1,5.6+r*1.5,s.position.z+7+r*2),c.set(0,1,s.position.z-3)):(a.set(4.2+r*2,3.8+r,s.position.z+6.8+r*2),c.set(0,1.4,s.position.z-2.5)),h=3)}else if(this.fin&&this.fin.type==="scale"){let f=this.view.finish.d;a.set(5.5,4.4,-f+9.5+(l?4:0)),c.set(0,2.8,-f-1),h=2.5}else if(this.fin&&this.fin.type==="boss"){let f=this.view.finish.d;a.set(9.5+(l?3:0),5.2,-f+5),c.set(0,1.4,-f),h=2.5}else{let f=this.fin&&(this.fin.phase==="stuck"||this.fin.type==="squeeze"&&!this.fin.win);a.set(s.position.x+(f?1.2:2.6),(f?3.6:2.5)+r*1.2,s.position.z+5.4+r*1.8+(l?2.5:0)),c.set(s.position.x,1.3+r*.3,s.position.z-(f?1.5:0)),h=2.6}let u=1-Math.exp(-h*e);if(this.snapCam&&(u=1,this.snapCam=!1),this.camPos.lerp(a,u),this.camLook.lerp(c,u),o.position.copy(this.camPos),this.shake>0){this.shake=Math.max(0,this.shake-e*2.2);let f=this.shake*this.shake*.6;o.position.x+=(Math.random()-.5)*f,o.position.y+=(Math.random()-.5)*f}if(o.lookAt(this.camLook),this.state==="run"){let f=jn(-(n.tx-n.x)*.018,-.05,.05)-(this._steerV||0)*0;this.camRoll=ui(this.camRoll||0,f,Math.min(1,e*4))}else this.camRoll=ui(this.camRoll||0,0,Math.min(1,e*4));o.rotateZ(this.camRoll),this.fovKick=ui(this.fovKick||0,0,Math.min(1,e*3.5));let d=this.baseFov+(n.board>0||n.fever>0?8:0)+(this.state==="run"?(n.speedMul-1)*6:0)+this.fovKick;if(Math.abs(o.fov-d)>.05&&(o.fov=ui(o.fov,d,Math.min(1,e*6)),o.updateProjectionMatrix()),this.pulseT>0){this.pulseT=Math.max(0,this.pulseT-e*2.4);let f=this.pulseT*this.pulseT;this.post.tint.setRGB(1,1,1).lerp(this.pulseC,f*this.pulseK),this.post.flash=this.pulseW*f}else this.post.tint.setRGB(1,1,1),this.post.flash=0}emitHud(t){let e=this.P;if(!e)return;let n=this.player.root,s=this.headPos(this._hp||(this._hp=new P));s.y+=.35;let r=s.clone().project(this.camera),o=jn(e.d/this.spec.length,0,1);this.ui.hud({w:e.w,progress:o,coins:e.coins,combo:e.comboT>0?e.combo:0,sx:(r.x*.5+.5)*window.innerWidth,sy:(-r.y*.5+.5)*window.innerHeight,visible:r.z<1&&n.position.y>-1.5,helps:this.helpsLabel(),state:this.state,force:t})}helpsLabel(){let t=this.spec.goal,e=this.P.w;if(t.type==="scale"){let n=Math.abs(e-t.target);return n<=5?"good":n<=30?"ok":"bad"}return t.type==="boss"?e>=t.target?"good":e>=t.target*.75?"ok":"bad":"neutral"}fastForward(t,e=1/60){let n=Math.round(t/e);for(let s=0;s<n;s++)this.slowmo>0&&(this.slowmo-=e),this.update(e),this.updateVisual(e,e)}project(t){let e=t.clone().project(this.camera);return{x:(e.x*.5+.5)*window.innerWidth,y:(-e.y*.5+.5)*window.innerHeight,ok:e.z<1}}};var ue=(i,t="0 0 48 48")=>`<svg viewBox="${t}" aria-hidden="true" class="ico">${i}</svg>`,xt="#2a1740",fe={pause:ue(`<rect x="11" y="9" width="9" height="30" rx="3" fill="#fff" stroke="${xt}" stroke-width="3.5"/><rect x="28" y="9" width="9" height="30" rx="3" fill="#fff" stroke="${xt}" stroke-width="3.5"/>`),play:ue(`<path d="M15 9 L38 24 L15 39 Z" fill="#fff" stroke="${xt}" stroke-width="3.5" stroke-linejoin="round"/>`),gear:ue(`<path d="M24 6l4 1 1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2 1-5z" fill="#fff" stroke="${xt}" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="24" r="6" fill="#b69cff" stroke="${xt}" stroke-width="3"/>`),shirt:ue(`<path d="M17 7 L24 11 L31 7 L42 13 L38 22 L34 20 L34 41 L14 41 L14 20 L10 22 L6 13 Z" fill="#ff5fa2" stroke="${xt}" stroke-width="3.2" stroke-linejoin="round"/><path d="M19 8 Q24 15 29 8" fill="none" stroke="${xt}" stroke-width="3"/><circle cx="24" cy="28" r="4" fill="#ffd23f" stroke="${xt}" stroke-width="2.5"/>`),gift:ue(`<rect x="7" y="19" width="34" height="22" rx="3" fill="#ff5fa2" stroke="${xt}" stroke-width="3.2"/><rect x="5" y="13" width="38" height="9" rx="3" fill="#ff8fc7" stroke="${xt}" stroke-width="3.2"/><rect x="20" y="13" width="8" height="28" fill="#ffd23f" stroke="${xt}" stroke-width="3"/><path d="M24 13 C16 2 8 8 14 13 M24 13 C32 2 40 8 34 13" fill="#ffd23f" stroke="${xt}" stroke-width="3" stroke-linejoin="round"/>`),calendar:ue(`<rect x="6" y="10" width="36" height="32" rx="5" fill="#fff" stroke="${xt}" stroke-width="3.2"/><path d="M6 15a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v5H6z" fill="#ff4d6d" stroke="${xt}" stroke-width="3.2"/><rect x="13" y="5" width="5" height="10" rx="2" fill="#fff" stroke="${xt}" stroke-width="2.6"/><rect x="30" y="5" width="5" height="10" rx="2" fill="#fff" stroke="${xt}" stroke-width="2.6"/><path d="M18 31 l4 4 l8-9" fill="none" stroke="#3ddc97" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),wheel:ue(`<circle cx="24" cy="24" r="18" fill="#ffd23f" stroke="${xt}" stroke-width="3.2"/><path d="M24 24 L24 6 A18 18 0 0 1 39.6 15 Z" fill="#ff5fa2" stroke="${xt}" stroke-width="2"/><path d="M24 24 L39.6 33 A18 18 0 0 1 24 42 Z" fill="#5ac8fa" stroke="${xt}" stroke-width="2"/><path d="M24 24 L8.4 33 A18 18 0 0 1 8.4 15 Z" fill="#3ddc97" stroke="${xt}" stroke-width="2"/><circle cx="24" cy="24" r="4.5" fill="#fff" stroke="${xt}" stroke-width="3"/><path d="M24 1 l4 6 h-8z" fill="#ff4d6d" stroke="${xt}" stroke-width="2"/>`),target:ue(`<circle cx="24" cy="24" r="18" fill="#fff" stroke="${xt}" stroke-width="3.2"/><circle cx="24" cy="24" r="12" fill="#ff4d6d" stroke="${xt}" stroke-width="3"/><circle cx="24" cy="24" r="5" fill="#fff" stroke="${xt}" stroke-width="3"/><path d="M24 24 L40 8 M34 8 h6 v6" fill="none" stroke="${xt}" stroke-width="3.5" stroke-linecap="round"/>`),up:ue(`<path d="M24 6 L41 25 H31 V42 H17 V25 H7 Z" fill="#3ddc97" stroke="${xt}" stroke-width="3.2" stroke-linejoin="round"/>`),sound:ue(`<path d="M8 18 H16 L27 9 V39 L16 30 H8 Z" fill="#fff" stroke="${xt}" stroke-width="3.2" stroke-linejoin="round"/><path d="M32 17 Q37 24 32 31 M36 12 Q45 24 36 36" fill="none" stroke="${xt}" stroke-width="3.2" stroke-linecap="round"/>`),music:ue(`<path d="M18 34 V10 L38 6 V30" fill="none" stroke="${xt}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="13" cy="35" r="6" fill="#fff" stroke="${xt}" stroke-width="3.2"/><circle cx="33" cy="31" r="6" fill="#fff" stroke="${xt}" stroke-width="3.2"/>`),vibe:ue(`<rect x="15" y="7" width="18" height="34" rx="4" fill="#fff" stroke="${xt}" stroke-width="3.2"/><path d="M8 16 l-3 4 l3 4 l-3 4 M40 16 l3 4 l-3 4 l3 4" fill="none" stroke="${xt}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),star:ue(`<path d="M24 4 L30 17 L44 18 L33 28 L37 42 L24 34 L11 42 L15 28 L4 18 L18 17 Z" fill="#ffd23f" stroke="${xt}" stroke-width="3.2" stroke-linejoin="round"/>`),starEmpty:ue(`<path d="M24 4 L30 17 L44 18 L33 28 L37 42 L24 34 L11 42 L15 28 L4 18 L18 17 Z" fill="#e6dcf5" stroke="${xt}" stroke-width="3.2" stroke-linejoin="round"/>`),lock:ue(`<rect x="10" y="21" width="28" height="21" rx="4" fill="#ffd23f" stroke="${xt}" stroke-width="3.2"/><path d="M16 21 V15 a8 8 0 0 1 16 0 V21" fill="none" stroke="${xt}" stroke-width="3.5"/><circle cx="24" cy="31" r="3" fill="${xt}"/>`),check:ue(`<circle cx="24" cy="24" r="18" fill="#3ddc97" stroke="${xt}" stroke-width="3.2"/><path d="M15 25 l6 6 l12-13" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`),close:ue(`<path d="M13 13 L35 35 M35 13 L13 35" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M13 13 L35 35 M35 13 L13 35" stroke="${xt}" stroke-width="3" stroke-linecap="round"/>`),home:ue(`<path d="M6 24 L24 8 L42 24 M11 20 V41 H37 V20" fill="#fff" stroke="${xt}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="20" y="29" width="8" height="12" fill="#ff5fa2" stroke="${xt}" stroke-width="3"/>`),retry:ue(`<path d="M38 22 A14 14 0 1 1 30 11" fill="none" stroke="${xt}" stroke-width="4" stroke-linecap="round"/><path d="M27 4 L36 11 L27 17" fill="none" stroke="${xt}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),hand:ue(`<path d="M20 26 V9 a3.5 3.5 0 0 1 7 0 V22 l1-1 a3.5 3.5 0 0 1 6 2 l0 1 a3.5 3.5 0 0 1 6 2 v8 c0 6 -4 10 -10 10 h-4 c-4 0 -6 -2 -9 -5 l-7 -8 a3.5 3.5 0 0 1 5 -5 z" fill="#fff" stroke="${xt}" stroke-width="3" stroke-linejoin="round"/>`),scale:ue(`<rect x="6" y="12" width="36" height="30" rx="7" fill="#fff" stroke="${xt}" stroke-width="3.2"/><path d="M13 24 A11 11 0 0 1 35 24" fill="#e9e3ff" stroke="${xt}" stroke-width="3"/><path d="M24 25 L31 17" stroke="#ff4d6d" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="25" r="2.5" fill="${xt}"/>`),boss:ue(`<circle cx="24" cy="26" r="16" fill="#e9b48f" stroke="${xt}" stroke-width="3.2"/><ellipse cx="24" cy="9" rx="5" ry="5" fill="${xt}"/><path d="M12 19 Q24 13 36 19" fill="none" stroke="#ff3355" stroke-width="4"/><path d="M16 24 l5 2 M32 24 l-5 2" stroke="${xt}" stroke-width="3" stroke-linecap="round"/><path d="M18 34 Q24 30 30 34" fill="none" stroke="${xt}" stroke-width="3" stroke-linecap="round"/>`),trophy:ue(`<path d="M14 7 H34 V18 a10 10 0 0 1 -20 0 Z" fill="#ffd23f" stroke="${xt}" stroke-width="3.2"/><path d="M14 11 H7 a7 7 0 0 0 9 11 M34 11 H41 a7 7 0 0 1 -9 11" fill="none" stroke="${xt}" stroke-width="3"/><rect x="20" y="28" width="8" height="7" fill="#ffd23f" stroke="${xt}" stroke-width="3"/><rect x="13" y="35" width="22" height="7" rx="2" fill="#ff5fa2" stroke="${xt}" stroke-width="3"/>`),gate:ue(`<rect x="5" y="9" width="17" height="32" rx="3" fill="#3ddc97" stroke="${xt}" stroke-width="3"/><rect x="26" y="9" width="17" height="32" rx="3" fill="#ff4d6d" stroke="${xt}" stroke-width="3"/><path d="M10 25 h7 M13.5 21.5 v7 M31 25 h7" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`),wall:ue(`<g fill="#ff8fc0" stroke="${xt}" stroke-width="2.6"><rect x="5" y="8" width="18" height="10" rx="2"/><rect x="25" y="8" width="18" height="10" rx="2"/><rect x="5" y="20" width="10" height="10" rx="2"/><rect x="17" y="20" width="18" height="10" rx="2"/><rect x="37" y="20" width="6" height="10" rx="2"/><rect x="5" y="32" width="18" height="10" rx="2"/><rect x="25" y="32" width="18" height="10" rx="2"/></g><path d="M30 4 l-6 12 l8 -2 l-6 14" fill="none" stroke="#ffd23f" stroke-width="3.5" stroke-linejoin="round"/>`),ball:ue(`<circle cx="24" cy="24" r="18" fill="#fff" stroke="${xt}" stroke-width="3.2"/><path d="M24 6 Q12 24 24 42" fill="#2f8cff" stroke="${xt}" stroke-width="2.5"/><path d="M24 6 Q36 24 24 42" fill="#ff4b6e" stroke="${xt}" stroke-width="2.5"/>`),fever:ue(`<path d="M26 4 L10 27 H22 L18 44 L38 18 H26 Z" fill="#ffd23f" stroke="${xt}" stroke-width="3.2" stroke-linejoin="round"/>`),pads:ue(`<rect x="4" y="8" width="18" height="32" rx="3" fill="#2f8cff" stroke="${xt}" stroke-width="3"/><rect x="26" y="8" width="18" height="32" rx="3" fill="#ff8c42" stroke="${xt}" stroke-width="3"/><path d="M8 26 l5 -5 l5 5 M30 20 l5 5 l5 -5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),board:ue(`<rect x="5" y="20" width="38" height="9" rx="4.5" fill="#ff5fb0" stroke="${xt}" stroke-width="3"/><circle cx="12" cy="33" r="5" fill="#18f0ff" stroke="${xt}" stroke-width="3"/><circle cx="36" cy="33" r="5" fill="#18f0ff" stroke="${xt}" stroke-width="3"/>`),ramp:ue(`<path d="M4 40 L40 40 L40 18 Z" fill="#ff7ab8" stroke="${xt}" stroke-width="3.2" stroke-linejoin="round"/><path d="M14 16 Q24 2 38 8" fill="none" stroke="${xt}" stroke-width="3" stroke-dasharray="3 4" stroke-linecap="round"/>`),hammer:ue(`<rect x="8" y="8" width="26" height="14" rx="6" fill="#ff4b6e" stroke="${xt}" stroke-width="3.2"/><rect x="18" y="22" width="6" height="20" rx="2" fill="#fff" stroke="${xt}" stroke-width="3"/>`),gap:ue(`<rect x="4" y="10" width="14" height="32" rx="4" fill="#ff8fc7" stroke="${xt}" stroke-width="3"/><rect x="30" y="10" width="14" height="32" rx="4" fill="#8fd8ff" stroke="${xt}" stroke-width="3"/><path d="M21 26 h6 M19 26 l3 -3 M19 26 l3 3 M29 26 l-3 -3 M29 26 l-3 3" stroke="${xt}" stroke-width="2.5" stroke-linecap="round"/>`),mystery:ue(`<rect x="8" y="6" width="32" height="36" rx="6" fill="#b14dff" stroke="${xt}" stroke-width="3.2"/><path d="M18 18 a6 6 0 1 1 9 5 c-2 1 -3 2 -3 5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="34" r="2.6" fill="#fff"/>`),ad:ue(`<rect x="5" y="11" width="38" height="26" rx="6" fill="#fff" stroke="${xt}" stroke-width="3.2"/><path d="M20 18 L31 24 L20 30 Z" fill="#ff5fa2" stroke="${xt}" stroke-width="2.4" stroke-linejoin="round"/>`)};var tc=class extends Nn{constructor(){super();let t=new re;t.deleteAttribute("uv");let e=new vn({side:We}),n=new vn,s=new Ca(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new it(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new it(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new it(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new it(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new it(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new it(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new it(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new it(t,Mr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new it(t,Mr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new it(t,Mr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let _=new it(t,Mr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new it(t,Mr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new it(t,Mr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Mr(i){let t=new pe;return t.color.setScalar(i),t}var wn=null,Qn,Ci,br={};function tp(){if(wn)return;let i=document.createElement("canvas");wn=new sr({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),wn.setPixelRatio(1),wn.outputColorSpace=Ne,wn.toneMapping=co,Qn=new Nn;let t=new $i(wn);Qn.environment=t.fromScene(new tc,.04).texture,Qn.environmentIntensity=.55,Qn.add(new lr("#ffffff","#c7b6ff",.8));let e=new hr("#fff3df",2.4);e.position.set(-2,4,5),Qn.add(e),Ci=new tn(30,1,.1,50)}function vs(i,t=128){let e=`item:${i}:${t}`;if(br[e])return br[e];tp(),wn.setSize(t,t,!1);let n=new it(Lt[i],Kt("#ffffff",{vertexColors:!0,rim:.3})),s=Lt[i].boundingSphere||(Lt[i].computeBoundingSphere(),Lt[i].boundingSphere);n.position.copy(s.center).multiplyScalar(-1);let r=new ce;r.add(n),i==="coin"?r.rotation.y=.35:i==="pizza"?r.rotation.set(.9,.4,0):r.rotation.set(.25,-.5,0),Qn.add(r);let o=s.radius/Math.sin(lo.degToRad(15))*.98;Ci.position.set(0,0,o),Ci.lookAt(0,0,0),wn.setClearColor(0,0),wn.render(Qn,Ci);let a=wn.domElement.toDataURL("image/png");return Qn.remove(r),br[e]=a,a}function Ii(i,t=192,e=55,n="body"){let s=`skin:${i.id}:${i.acc.join("+")}:${i.top}:${i.bottom}:${t}:${e}:${n}`;if(br[s])return br[s];tp(),wn.setSize(t,t,!1);let r=new Ai(i,{outline:!0,shadows:!1});r.setWeight(e,!0),r.setMode("idle"),r.time=4.5,r.update(1/60),Qn.add(r.root),n==="head"?(Ci.position.set(.3,1.9,1.3),Ci.lookAt(0,1.79,0)):(Ci.position.set(.9,1.5,4.6),Ci.lookAt(0,1.08,0)),wn.setClearColor(0,0),wn.render(Qn,Ci);let o=wn.domElement.toDataURL("image/png");return Qn.remove(r.root),r.dispose(),br[s]=o,o}var gt=(i,t=document)=>t.querySelector(i),Hn=(i,t=document)=>Array.from(t.querySelectorAll(i)),zn=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},En=i=>(i=Math.round(i),i>=1e5?Math.round(i/1e3)+"K":i>=1e4?(i/1e3).toFixed(1).replace(".0","")+"K":String(i)),ep=i=>new Promise(t=>setTimeout(t,i)),np='<svg viewBox="0 0 48 48" class="ico"><circle cx="15" cy="17" r="10" fill="#ffd23f" stroke="#2a1740" stroke-width="3.5"/><circle cx="15" cy="17" r="3.5" fill="#2a1740"/><path d="M22 22 L41 41 M33 33 L38 28 M37 37 L41 33" stroke="#2a1740" stroke-width="7" stroke-linecap="round"/><path d="M22 22 L41 41 M33 33 L38 28 M37 37 L41 33" stroke="#ffd23f" stroke-width="3.5" stroke-linecap="round"/></svg>',ip=2*60*60*1e3,ec=class{constructor(){this.root=gt("#ui"),this.modals=[],this.floatPool=[],this.last={},this.dailyShownFor=""}attach(t){this.game=t,this.device=ae.deviceType,document.body.classList.add("dev-"+this.device),this.coinImg=vs("coin",96),this.foodImg={burger:vs("burger",128),broccoli:vs("broccoli",128),coin:this.coinImg,donut:vs("donut",128)},this.chestImg={},this.chestOpenImg={};for(let n of["wood","silver","gold","key"])Nh(n,!1),Nh(n,!0),this.chestImg[n]=vs("chest_"+n,160),this.chestOpenImg[n]=vs("chest_"+n+"_open",160);this.buildHud(),this.buildHome(),this.floats=gt("#floats");for(let n=0;n<28;n++){let s=zn('<div class="float"></div>');this.floats.appendChild(s),this.floatPool.push(s)}this.floatIdx=0,this.ensureMissions(),this.keyA="A",this.keyD="D";try{navigator.keyboard&&navigator.keyboard.getLayoutMap&&navigator.keyboard.getLayoutMap().then(n=>{this.keyA=(n.get("KeyA")||"a").toUpperCase(),this.keyD=(n.get("KeyD")||"d").toUpperCase(),this.spec&&this.game.state==="home"&&this.renderHome()}).catch(()=>{})}catch{}let e=yt.data.settings;J.setPrefs(e.music,e.sfx,e.vibration)}buildHud(){let t=zn(`
      <div id="hud" class="hidden">
        <button class="btn-icon pause-btn" data-act="pause" aria-label="Pause">${fe.pause}</button>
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
      </div>`);this.root.appendChild(t),this.hudEl=t,gt("[data-act=pause]",t).addEventListener("click",()=>{J.play("click"),this.openPause()}),gt("#tap-btn",t).addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),this.game.bossTap()}),this.bannerEl=zn('<div id="banner"></div>'),this.root.appendChild(this.bannerEl),this.stamp=zn('<div id="stamp"></div>'),this.root.appendChild(this.stamp)}hud(t){let e=this.last,n=gt("#wbadge"),s=Math.round(t.w);if(e.w!==s){let a=e.w!=null&&s>e.w,c=e.w!=null&&s<e.w;n.firstElementChild.textContent=s,n.lastElementChild.textContent=ou(s),(a||c)&&(n.classList.remove("pulse-up","pulse-down"),n.offsetWidth,n.classList.add(a?"pulse-up":"pulse-down")),e.w=s}e.helps!==t.helps&&(n.dataset.h=t.helps,e.helps=t.helps);let r=t.visible&&(t.state==="run"||t.state==="finish"||t.state==="home");n.style.transform=`translate(${t.sx.toFixed(1)}px, ${t.sy.toFixed(1)}px) translate(-50%, -100%)`,n.style.opacity=r?1:0;let o=Math.round(t.progress*1e3)/10;if(e.p!==o&&(gt("#hud-fill").style.width=o+"%",gt("#hud-runner").style.left=o+"%",e.p=o),e.coins!==t.coins){gt("#hud-coins").textContent=En(t.coins);let a=gt(".hud-coins");a.classList.remove("bump"),a.offsetWidth,a.classList.add("bump"),e.coins=t.coins}if(e.combo!==t.combo){let a=gt("#hud-combo");a.classList.toggle("on",t.combo>=3),a.firstElementChild.textContent="x"+t.combo,gt("em",a).style.width=Math.min(100,t.combo/20*100)+"%",a.classList.remove("bump"),a.offsetWidth,a.classList.add("bump"),e.combo=t.combo}if(this.game.spec&&this.game.spec.goal.type==="scale"&&t.state==="run"){let a=s-this.game.spec.goal.target,c=a===0?"ON TARGET!":a>0?`${a} OVER`:`${-a} UNDER`;e.scaleT!==c&&(gt("#hud-goal .goal-sub").textContent=c,e.scaleT=c)}if(this.game.spec&&this.game.spec.goal.type==="boss"&&t.state==="run"){let a=s>=this.game.spec.goal.target;e.bossOk!==a&&(gt("#hud-goal .goal-sub").textContent=a?"HEAVY ENOUGH!":"KEEP EATING!",gt("#hud-goal").classList.toggle("ok",a),e.bossOk=a)}}hudCoins(){}float(t,e,n="neutral",s=!1){let r=this.game.project(e);if(!r.ok)return;let o=this.floatPool[this.floatIdx++%this.floatPool.length];o.textContent=t,o.className="float",o.style.left=r.x+(Math.random()-.5)*30+"px",o.style.top=r.y+"px",o.offsetWidth,o.className=`float show ${n}${s?" big":""}`}banner(t,e=""){this.showBanner(t,e)}showBanner(t,e=""){let n=this.bannerEl;n.textContent=t,n.className="",n.offsetWidth,n.className="show "+e}multStamp(t){let e=this.stamp;e.textContent=t,e.className="",e.offsetWidth,e.className="show"}setFever(t){gt("#fever").classList.toggle("on",t),document.body.classList.toggle("fever",t)}enterFinish(t){gt(".prog-wrap").classList.add("done"),gt("#hud-goal").classList.add("done"),t==="smash"?this.showBanner("SMASH TIME!","smash"):t==="squeeze"?this.showBanner("SQUEEZE!","squeeze"):t==="scale"?this.showBanner("WEIGH-IN!","power"):this.showBanner("SUMO SHOWDOWN!","boss")}scaleReadout(t){let e=gt("#scale-read");e.classList.remove("hidden"),e.textContent=t}bossStart(t,e){gt("#boss-ui").classList.remove("hidden"),this.bossMeter(0);let n=t/e;this.showBanner(n>=1?"YOU OUTWEIGH HIM!":n>.75?"CLOSE MATCH - MASH!":"TOO LIGHT - MASH HARD!",n>=1?"combo":"boss"),setTimeout(()=>{this.game.fin&&this.game.fin.phase!=="win"&&this.game.fin.phase!=="lose"&&this.showBanner("MASH!","boss")},1500)}bossMeter(t){gt("#boss-knob").style.left=(t+1)/2*100+"%"}bossTapFx(){let t=gt("#tap-btn");t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit")}bossEnd(t){gt("#boss-ui").classList.add("hidden"),this.showBanner(t?"SPLASH! YOU WIN!":"WIPEOUT!",t?"combo":"boss")}buildHome(){let t=zn(`
      <div id="home" class="hidden">
        <div class="home-top">
          <button class="btn-icon" data-act="settings" aria-label="Settings">${fe.gear}</button>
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
      </div>`);this.root.appendChild(t),this.homeEl=t,gt("[data-act=settings]",t).addEventListener("click",()=>{J.play("click"),this.cancelCountdown(),this.autoNext=!1,this.openSettings()}),gt("#play-btn",t).addEventListener("click",()=>{J.play("click"),this.cancelCountdown(),this.requestStart()}),gt("#nonstop-btn",t).addEventListener("click",()=>{yt.data.nonstop=!yt.data.nonstop,yt.save(),J.play("click"),this.renderNonstop(),this.toast(yt.data.nonstop?"NONSTOP ON: levels chain automatically":"NONSTOP OFF",!1)}),gt("#cd-stop",t).addEventListener("click",()=>{J.play("back"),this.autoNext=!1,this.cancelCountdown()})}renderNonstop(){gt("#nonstop-btn").classList.toggle("on",!!yt.data.nonstop)}keysHtml(t){return[0,1,2].map(e=>`<i class="${e<t?"on":""}">${np}</i>`).join("")}keyPickup(t){let e=gt("#hud-keys");e.innerHTML=this.keysHtml(t),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump"),this.showBanner(t>=3?"KEY ROOM UNLOCKED!":"KEY!","power")}roadHtml(t){let e=yt.data,n="",s=Math.max(1,Math.ceil((100-e.gift)/34));for(let r=0;r<6;r++){let o=t+r,a="",c="";o%5===0?(a=fe.boss,c="boss"):Ms(o)>Ms(o-1)?(a=fe.star,c="world"):r+1===s&&(a=`<img src="${this.chestImg.gold}" alt="">`,c="chest"),n+=`<div class="rd ${r===0?"now":""} ${c}"><b>${o}</b>${a?`<span>${a}</span>`:""}</div>`,r<5&&(n+='<i class="rd-line"></i>')}return`<div class="road">${n}</div>`}bestBuy(){let t=yt.data,e=[];ws.forEach(s=>s.id!=="none"&&!t.hats.includes(s.id)&&e.push({kind:"hat",id:s.id,name:s.name,price:s.price})),ts.forEach(s=>s.id!=="none"&&!t.dyes.includes(s.id)&&e.push({kind:"dye",id:s.id,name:s.name+" outfit",price:s.price})),hn.forEach(s=>s.unlock==="coins"&&!t.owned.includes(s.id)&&e.push({kind:"skin",name:s.name,price:s.price,skin:s})),e.sort((s,r)=>s.price-r.price);let n=e.filter(s=>s.price<=t.coins);return{can:n.length,cheapest:e.find(s=>s.price>t.coins)||null,top:n[n.length-1]||null}}onLevelLoaded(t){this.spec=t,this.last={},gt("#hud-lvl").textContent=t.level,gt(".prog-wrap").classList.remove("done"),gt("#hud-goal").classList.remove("done"),gt("#scale-read").classList.add("hidden"),gt("#boss-ui").classList.add("hidden");let e=bs[t.goal.type],n=e.title.replace("{t}",t.goal.target),s=e.icon==="burger"||e.icon==="broccoli"?`<img src="${this.foodImg[e.icon]}" alt="">`:fe[e.icon],r=t.goal.type==="smash"?"EAT JUNK FOOD":t.goal.type==="squeeze"?"EAT VEGGIES":t.goal.type==="scale"?"":"KEEP EATING!",o=gt("#hud-goal");o.className="goal-chip g-"+t.goal.type,o.innerHTML=`<span class="goal-ic">${s}</span><span class="goal-t">${n}</span><span class="goal-sub">${r}</span>`,o.style.setProperty("--gc",e.color),this.renderHome()}renderHome(){let t=yt.data,e=this.spec;this.hudEl.classList.add("hidden"),this.homeEl.classList.remove("hidden"),gt("#home-coins b").textContent=En(t.coins),gt("#home-keys").innerHTML=this.keysHtml(t.keys);let n=bs[e.goal.type],s=t.level===1&&t.stats.levels===0,r=e.theme,o=n.icon==="burger"||n.icon==="broccoli"?`<img src="${this.foodImg[n.icon]}" alt="">`:fe[n.icon];gt("#level-card").innerHTML=`
      <div class="lc-top"><span class="lc-lvl">LEVEL ${e.level}</span><span class="lc-world">${r.name}</span></div>
      <div class="lc-goal" style="--gc:${n.color}"><span class="goal-ic">${o}</span><div><b>${n.title.replace("{t}",e.goal.target)}</b><small>${n.sub.replace("{t}",e.goal.target)}</small></div></div>
      ${s?"":this.roadHtml(e.level)}`;let a=this.device==="desktop";gt("#start-hint .hint-text").innerHTML=a?`or drag / use the arrow keys / ${this.keyA} ${this.keyD}`:"or hold &amp; drag to run",this.homeEl.classList.toggle("first",s),this.renderNonstop();let c=t.level>=2||t.stats.levels>0,l=t.level>=3,h=gt("#side-left"),u=gt("#side-right");if(h.innerHTML="",u.innerHTML="",c){let d=this.bestBuy(),f=this.sideBtn("shop",fe.shirt,"Shop",d.can>0);d.can>0&&f.appendChild(zn(`<span class="can-buy">${d.can} TO BUY!</span>`)),h.appendChild(f);let p=d.cheapest;if(p){let _=Math.min(100,t.coins/p.price*100),g=p.skin?Ii(Wn(p.skin.id),96):p.kind==="hat"?Ii(Wn(t.skin,p.id,t.dye),96,55,"head"):Ii(Wn(t.skin,t.hat,p.id),96);h.appendChild(zn(`<div class="next-unlock"><img src="${g}" alt=""><div><small>NEXT: ${p.name}</small><i><em style="width:${_}%"></em></i><b>${En(t.coins)}/${En(p.price)}</b></div></div>`))}h.appendChild(this.sideBtn("chests",`<img src="${this.chestImg.wood}" alt="">`,this.freeChestReady()?"Free Chest":"Chests",this.freeChestReady())),u.appendChild(this.giftWidget())}l&&(h.appendChild(this.sideBtn("missions",fe.target,"Missions",this.missionBadge())),u.prepend(this.sideBtn("wheel",fe.wheel,this.wheelReady()?"Free Spin":this.wheelTimer(),this.wheelReady())),u.prepend(this.sideBtn("daily",fe.calendar,"Daily",this.dailyReady()))),Hn("[data-open]",this.homeEl).forEach(d=>d.addEventListener("click",()=>{J.play("click"),this.cancelCountdown(),this.autoNext=!1;let f=d.dataset.open;f==="shop"&&this.openShop("runners"),f==="chests"&&this.openShop("chests"),f==="missions"&&this.openMissions(),f==="wheel"&&this.openWheel(),f==="daily"&&this.openDaily()})),this.renderUpgrades(c),this.homePopups().then(()=>this.maybeAutoStart()),clearInterval(this.homeTimer),this.homeTimer=setInterval(()=>{let d=gt("[data-open=wheel] .sb-label",this.homeEl);d&&(d.textContent=this.wheelReady()?"Free Spin":this.wheelTimer())},1e3)}maybeAutoStart(){if(!this.autoNext||!yt.data.nonstop||this.game.state!=="home"||this.modalOpen())return;this.autoNext=!1,gt("#countdown").classList.remove("hidden");let e=bs[this.spec.goal.type];gt("#cd-title").textContent=`LEVEL ${this.spec.level} \xB7 ${e.title.replace("{t}",this.spec.goal.target)}`;let n=5,s=n;gt("#cd-num").textContent=s,J.play("tick",4),clearInterval(this.cdTimer),this.cdTimer=setInterval(()=>{if(this.modalOpen()||this.game.state!=="home")return this.cancelCountdown();if(s--,s<=0){this.cancelCountdown(),this.requestStart();return}gt("#cd-num").textContent=s;let r=gt("#cd-num");r.classList.remove("pop"),r.offsetWidth,r.classList.add("pop"),J.play("tick",4+(n-s)*2)},1e3)}cancelCountdown(){clearInterval(this.cdTimer);let t=gt("#countdown");t&&t.classList.add("hidden")}async homePopups(){let t=yt.data,e=this.spec.level,n=Ms(e);n>t.worldsSeen&&(t.worldsSeen=n,yt.save(),await this.showWorld(Tr(e),n));let s=ac.find(r=>r.level===e&&!t.featuresSeen.includes(r.id));s&&(t.featuresSeen.push(s.id),yt.save(),await this.showFeature(s)),e>=3&&this.dailyReady()&&this.dailyShownFor!==Ss()&&this.game.state==="home"&&(this.dailyShownFor=Ss(),this.openDaily())}sideBtn(t,e,n,s){return zn(`<button class="side-btn" data-open="${t}"><span class="sb-ic">${e}</span><span class="sb-label">${n}</span>${s?'<i class="dot"></i>':""}</button>`)}giftWidget(){let t=yt.data,e=Math.min(3,Math.round(t.gift/34));return zn(`<div class="gift-w"><span class="sb-ic"><img src="${this.chestImg.silver}" alt=""></span><div class="gift-bar"><em style="width:${t.gift}%"></em></div><small>LEVEL CHEST ${e}/3</small></div>`)}renderUpgrades(t){let e=gt("#upgrades");if(e.innerHTML="",!t)return;let n=yt.data;au.forEach(s=>{let r=n.upgrades[s.id],o=r>=s.max,a=cu(s,r),c=!o&&n.coins>=a,l=s.icon==="coin"?this.coinImg:this.foodImg[s.icon],h=zn(`
        <button class="up-card ${c?"can":""} ${o?"max":""}" data-up="${s.id}">
          <span class="up-lvl">LV ${r+1}</span>
          <img src="${l}" alt="">
          <b>${s.name}</b>
          <span class="up-cost">${o?"MAX":`<img src="${this.coinImg}" alt="">${En(a)}`}</span>
        </button>`);h.addEventListener("click",u=>{if(u.stopPropagation(),o)return;if(n.coins<a){J.play("back"),h.classList.remove("nope"),h.offsetWidth,h.classList.add("nope");return}n.coins-=a,n.upgrades[s.id]++,yt.save(),J.play("buy"),this.renderHome();let d=gt(`[data-up=${s.id}]`);d&&d.classList.add("bought")}),e.appendChild(h)})}nextSkinGoal(){let t=yt.data;return hn.filter(e=>e.unlock==="coins"&&!t.owned.includes(e.id)).sort((e,n)=>e.price-n.price)[0]}skinBadge(){let t=yt.data;return hn.some(e=>e.unlock==="coins"&&!t.owned.includes(e.id)&&t.coins>=e.price)}requestStart(){if(this.game.state!=="home"||this.modalOpen())return;this.autoNext=!1,this.cancelCountdown(),gt("#hud-keys").innerHTML=this.keysHtml(yt.data.keys),J.unlock(),J.startPending(),this.homeEl.classList.add("hidden"),this.hudEl.classList.remove("hidden"),clearInterval(this.homeTimer);let t=bs[this.spec.goal.type];this.showBanner(t.title.replace("{t}",this.spec.goal.target),"goal"),this.game.startRun()}modalOpen(){return this.modals.length>0}openModal(t,{cls:e="",onClose:n=null,dismiss:s=!0}={}){let r=zn(`<div class="modal ${e}"><div class="modal-card">${t}</div></div>`);gt("#modals").appendChild(r);let o={m:r,onClose:n};this.modals.push(o),requestAnimationFrame(()=>r.classList.add("open"));let a=()=>this.closeModal(o);return Hn("[data-close]",r).forEach(c=>c.addEventListener("click",()=>{J.play("back"),a()})),s&&r.addEventListener("pointerdown",c=>{c.target===r&&(J.play("back"),a())}),{m:r,close:a}}closeModal(t){let e=this.modals.indexOf(t);e<0||(this.modals.splice(e,1),t.m.classList.remove("open"),t.m.classList.add("closing"),setTimeout(()=>t.m.remove(),220),t.onClose&&t.onClose(),this.autoNext&&!this.modals.length&&setTimeout(()=>this.maybeAutoStart(),250))}closeAll(){[...this.modals].forEach(t=>this.closeModal(t))}header(t,e="#ff5fa2"){return`<div class="ribbon" style="--rc:${e}"><span>${t}</span></div><button class="btn-icon close-x" data-close aria-label="Close">${fe.close}</button>`}openPause(t=!1){if(this.game.state!=="run"&&this.game.state!=="finish"||this.modals.some(o=>o.pause))return;this.game.pause(t);let e=yt.data.settings,{m:n,close:s}=this.openModal(`${this.header("PAUSED","#b69cff")}
      <div class="pause-body">
        <div class="toggles">${this.toggleHtml("music",fe.music,"Music",e.music)}${this.toggleHtml("sfx",fe.sound,"Sounds",e.sfx)}</div>
        <button class="btn btn-green btn-xl" data-act="resume">${fe.play}<span>RESUME</span></button>
        <div class="row2">
          <button class="btn btn-yellow" data-act="restart">${fe.retry}<span>RESTART</span></button>
          <button class="btn btn-pink" data-act="home">${fe.home}<span>HOME</span></button>
        </div>
      </div>`,{cls:"pause",dismiss:!1,onClose:()=>this.game.resume()});this.modals[this.modals.length-1].pause=!0,this.bindToggles(n),gt("[data-act=resume]",n).addEventListener("click",()=>{J.play("click"),s()});let r=()=>{J.play("click"),this.modals=this.modals.filter(o=>o.m!==n),n.remove(),this.game.paused=!1,this.game.state="home",ae.gameplayStop(),this.game.ui.setFever(!1),this.game.loadLevel(yt.data.level)};gt("[data-act=restart]",n).addEventListener("click",r),gt("[data-act=home]",n).addEventListener("click",r)}togglePause(){let t=this.modals.find(e=>e.pause);t?this.closeModal(t):this.openPause()}toggleHtml(t,e,n,s){return`<button class="toggle ${s?"on":""}" data-toggle="${t}"><span class="t-ic">${e}</span><span>${n}</span><i></i></button>`}bindToggles(t){Hn("[data-toggle]",t).forEach(e=>e.addEventListener("click",()=>{let n=e.dataset.toggle,s=yt.data.settings;s[n]=!s[n],e.classList.toggle("on",s[n]),yt.save(),J.setPrefs(s.music,s.sfx,s.vibration),J.play("click"),n==="vibration"&&s[n]&&J.vibrate(40)}))}openSettings(){let t=yt.data.settings,e=t.quality,n=this.device!=="desktop",{m:s}=this.openModal(`${this.header("SETTINGS","#5ac8fa")}
      <div class="settings-body">
        <div class="toggles">${this.toggleHtml("music",fe.music,"Music",t.music)}${this.toggleHtml("sfx",fe.sound,"Sounds",t.sfx)}${n?this.toggleHtml("vibration",fe.vibe,"Vibration",t.vibration):""}</div>
        <div class="seg-label">GRAPHICS</div>
        <div class="seg">${["auto","high","low"].map(o=>`<button data-q="${o}" class="${e===o?"on":""}">${o.toUpperCase()}</button>`).join("")}</div>
        <div class="controls-help">
          <b>HOW TO PLAY</b>
          <p>${this.device==="desktop"?`Click &amp; drag, or use the <kbd>Left</kbd><kbd>Right</kbd> arrow keys / <kbd>${this.keyA}</kbd><kbd>${this.keyD}</kbd> to steer. <kbd>Space</kbd> starts a run and mashes in boss fights. <kbd>P</kbd> pauses.`:"Hold &amp; drag to steer. Tap fast to win boss fights."}</p>
          <p>Junk food makes you bigger, veggies make you slimmer. Match the goal of each level!</p>
        </div>
        <button class="btn btn-ghost small" data-act="reset">Reset progress</button>
        <p class="credits">Belly Blitz v1.0 \xB7 Fonts: Lilita One &amp; Fredoka (OFL) \xB7 All sound synthesized in-game</p>
      </div>`,{cls:"settings"});this.bindToggles(s),Hn("[data-q]",s).forEach(o=>o.addEventListener("click",()=>{J.play("click"),Hn("[data-q]",s).forEach(a=>a.classList.toggle("on",a===o)),this.game.setQuality(o.dataset.q)}));let r=gt("[data-act=reset]",s);r.addEventListener("click",()=>{if(!r.classList.contains("confirm")){r.classList.add("confirm"),r.textContent="Tap again to erase everything",J.play("back");return}yt.reset(),this.closeAll(),this.game.setSkin(yt.data.skin),this.game.loadLevel(1)})}freeChestReady(){return Date.now()-(yt.data.freeChest||0)>=ip}openWardrobe(){this.openShop("runners")}openShop(t="runners"){let e=yt.data,{m:n,close:s}=this.openModal(`${this.header("SHOP","#ff5fa2")}
       <div class="wardrobe-coins coin-pill"><img src="${this.coinImg}" alt=""><b id="shop-coins">${En(e.coins)}</b></div>
       <div class="tabs">${[["runners","Runners"],["hats","Hats"],["colors","Colors"],["chests","Chests"]].map(([r,o])=>`<button data-tab="${r}" class="${r===t?"on":""}">${o}${r==="chests"&&this.freeChestReady()?'<i class="dot"></i>':""}</button>`).join("")}</div>
       <div class="skin-grid" id="shop-grid"></div>`,{cls:"drawer wardrobe",onClose:()=>this.game.setSkin(yt.data.skin)});this.shopModal={m:n,close:s},Hn("[data-tab]",n).forEach(r=>r.addEventListener("click",()=>{J.play("click"),Hn("[data-tab]",n).forEach(o=>o.classList.toggle("on",o===r)),this.renderShopTab(r.dataset.tab)})),this.renderShopTab(t)}renderShopTab(t){let e=yt.data;if(!this.shopModal)return;let n=gt("#shop-grid",this.shopModal.m);if(!n)return;gt("#shop-coins",this.shopModal.m).textContent=En(e.coins),n.className="skin-grid tab-"+t;let s=(o,a)=>`<span class="tag price ${a?"can":""}"><img src="${this.coinImg}" alt="">${En(o)}</span>`,r="";if(t==="runners")r=hn.map(o=>{let a=e.owned.includes(o.id),c=e.skin===o.id,l;return c?l='<span class="tag eq">EQUIPPED</span>':a?l='<span class="tag own">OWNED</span>':o.unlock==="coins"?l=s(o.price,e.coins>=o.price):o.unlock==="boss"?l=`<span class="tag lock">${fe.lock}LV ${o.bossLevel} BOSS</span>`:o.unlock==="daily"?l=`<span class="tag lock">${fe.lock}DAY 7</span>`:l=`<span class="tag lock">${fe.lock}CHESTS</span>`,`<button class="skin-card ${c?"eq":""} ${a?"owned":"locked"}" data-id="${o.id}"><img src="${Ii(Wn(o.id),192)}" alt=""><b>${o.name}</b>${l}</button>`}).join("");else if(t==="hats")r=ws.map(o=>{let a=e.hats.includes(o.id),c=e.hat===o.id,l=c?'<span class="tag eq">ON</span>':a?'<span class="tag own">OWNED</span>':s(o.price,e.coins>=o.price);return`<button class="skin-card ${c?"eq":""} ${a?"owned":"locked"}" data-id="${o.id}"><img src="${Ii(Wn(e.skin,o.id,e.dye),160,55,"head")}" alt=""><b>${o.name}</b>${l}</button>`}).join("");else if(t==="colors"){let o=hn.find(a=>a.id===e.skin)||hn[0];r=ts.map(a=>{let c=e.dyes.includes(a.id),l=e.dye===a.id,h=l?'<span class="tag eq">ON</span>':c?'<span class="tag own">OWNED</span>':s(a.price,e.coins>=a.price),u=a.top||o.top,d=a.bottom||o.bottom;return`<button class="skin-card dye ${l?"eq":""} ${c?"owned":"locked"}" data-id="${a.id}"><span class="swatch" style="--a:${u};--b:${d}"><i></i></span><b>${a.name}</b>${h}</button>`}).join("")}else if(t==="chests"){let o=this.freeChestReady(),a=Math.max(0,ip-(Date.now()-(e.freeChest||0)));r=`<button class="chest-card free ${o?"ready":""}" data-chest="wood" data-free="1"><img src="${this.chestImg.wood}" alt=""><b>FREE CHEST</b><span class="tag ${o?"eq":"lock"}">${o?"OPEN NOW!":"in "+Math.ceil(a/6e4)+" min"}</span></button>`+["wood","silver","gold"].map(c=>{let l=Es[c],h=e.coins>=l.price;return`<button class="chest-card" data-chest="${c}"><img src="${this.chestImg[c]}" alt=""><b>${l.name}</b><small>${l.coins[0]}-${l.coins[1]} coins${l.itemChance>=1?" + 2 items":l.items>1?" + items":" + maybe an item"}${l.skinChance?" \xB7 runner chance!":""}</small>${s(l.price,h)}</button>`}).join("")}n.innerHTML=r,Hn("[data-id]",n).forEach(o=>o.addEventListener("click",()=>this.shopTap(t,o.dataset.id,o))),Hn("[data-chest]",n).forEach(o=>o.addEventListener("click",async()=>{let a=o.dataset.chest;if(o.dataset.free){if(!this.freeChestReady())return this.nope(o);e.freeChest=Date.now()}else{if(e.coins<Es[a].price)return this.nope(o);e.coins-=Es[a].price}yt.save(!0),J.play("buy"),await this.openChest(a),this.renderShopTab("chests"),this.renderHome()}))}nope(t){J.play("back"),t.classList.remove("nope"),t.offsetWidth,t.classList.add("nope")}shopTap(t,e,n){let s=yt.data;if(t==="runners"){let r=hn.find(o=>o.id===e);if(s.owned.includes(e))s.skin=e,J.play("pop");else if(r.unlock==="coins"&&s.coins>=r.price)s.coins-=r.price,s.owned.push(e),s.skin=e,J.play("buy"),ae.happytime();else{this.nope(n),this.game.setSkin(e);return}this.game.setSkin(s.skin)}else if(t==="hats"){let r=ws.find(o=>o.id===e);if(s.hats.includes(e))s.hat=e,J.play("pop");else if(s.coins>=r.price)s.coins-=r.price,s.hats.push(e),s.hat=e,J.play("buy");else{this.nope(n),this.game.setSkin(s.skin,e,s.dye);return}this.game.setSkin(s.skin)}else if(t==="colors"){let r=ts.find(o=>o.id===e);if(s.dyes.includes(e))s.dye=e,J.play("pop");else if(s.coins>=r.price)s.coins-=r.price,s.dyes.push(e),s.dye=e,J.play("buy");else{this.nope(n),this.game.setSkin(s.skin,s.hat,e);return}this.game.setSkin(s.skin)}yt.save(!0),this.renderShopTab(t),gt("#home-coins b").textContent=En(s.coins)}rollChest(t){let e=yt.data,n=Es[t],s=Math.random,r=[],o=Math.round((n.coins[0]+s()*(n.coins[1]-n.coins[0]))*(1+Math.min(1.5,e.level*.02))/5)*5;r.push({kind:"coins",amount:o});for(let a=0;a<n.items;a++){if(s()>n.itemChance)continue;let c=hn.filter(d=>d.unlock==="chest"&&!e.owned.includes(d.id)&&!r.some(f=>f.id===d.id));if(c.length&&s()<n.skinChance){r.push({kind:"skin",id:c[0].id,name:c[0].name});continue}let l=[];if(ws.forEach(d=>d.id!=="none"&&!e.hats.includes(d.id)&&!r.some(f=>f.id===d.id)&&l.push({kind:"hat",id:d.id,name:d.name,w:3e3/d.price})),ts.forEach(d=>d.id!=="none"&&!e.dyes.includes(d.id)&&!r.some(f=>f.id===d.id)&&l.push({kind:"dye",id:d.id,name:d.name+" outfit",w:2e3/d.price})),!l.length){r.push({kind:"coins",amount:Math.round(o*.6)});continue}let h=s()*l.reduce((d,f)=>d+f.w,0),u=l[0];for(let d of l)if(h-=d.w,h<=0){u=d;break}r.push(u)}return r}grant(t){let e=yt.data;for(let n of t)n.kind==="coins"&&(e.coins+=n.amount),n.kind==="hat"&&!e.hats.includes(n.id)&&e.hats.push(n.id),n.kind==="dye"&&!e.dyes.includes(n.id)&&e.dyes.push(n.id),n.kind==="skin"&&!e.owned.includes(n.id)&&e.owned.push(n.id);e.chestsOpened=(e.chestsOpened||0)+1,yt.save(!0)}rewardCard(t){let e=yt.data;if(t.kind==="coins")return`<div class="rw coins"><img src="${this.coinImg}" alt=""><b>+${En(t.amount)}</b><small>COINS</small></div>`;if(t.kind==="hat")return`<div class="rw item"><img src="${Ii(Wn(e.skin,t.id,e.dye),128,55,"head")}" alt=""><b>${t.name}</b><small>NEW HAT</small></div>`;if(t.kind==="dye"){let n=ts.find(s=>s.id===t.id);return`<div class="rw item"><span class="swatch" style="--a:${n.top};--b:${n.bottom}"><i></i></span><b>${t.name}</b><small>NEW COLOR</small></div>`}return`<div class="rw item skin"><img src="${Ii(Wn(t.id),128)}" alt=""><b>${t.name}</b><small>NEW RUNNER!</small></div>`}openChest(t,e=null){return new Promise(n=>{let s=this.rollChest(t),r=Es[t],{m:o,close:a}=this.openModal(`<div class="new-tag">${e||r.name.toUpperCase()}</div>
         <div class="chest-stage"><div class="rays"></div><img class="chest-img" src="${this.chestImg[t]}" alt=""></div>
         <div class="rewards"></div>
         <p class="gift-p">Tap to open!</p>
         <button class="btn btn-pink btn-xl" data-act="open">OPEN</button>`,{cls:"gift chest-modal",dismiss:!1,onClose:n}),c=gt("[data-act=open]",o),l=gt(".chest-img",o),h=!1,u=async()=>{if(h){a();return}h=!0,c.disabled=!0,l.classList.add("shake"),J.play("whoosh"),await ep(850),l.classList.remove("shake"),l.src=this.chestOpenImg[t],l.classList.add("burst"),gt(".rays",o).classList.add("on"),J.play("gift"),J.vibrate(60),this.grant(s);let d=gt(".rewards",o);s.forEach((f,p)=>{setTimeout(()=>{d.insertAdjacentHTML("beforeend",this.rewardCard(f)),J.play(f.kind==="coins"?"buy":"star",p),f.kind==="skin"&&ae.happytime()},250+p*320)}),gt(".gift-p",o).textContent=s.some(f=>f.kind!=="coins")?"New stuff! Equip it in the Shop.":"Coins added!",setTimeout(()=>{c.disabled=!1,c.textContent="COLLECT"},300+s.length*320)};c.addEventListener("click",u),l.addEventListener("click",()=>!h&&u())})}openKeyRoom(){return new Promise(t=>{let e=yt.data,n=[];for(let h=0;h<9;h++)n.push(this.rollChest("key").slice(0,2));let s=this.rollChest("gold").find(h=>h.kind!=="coins")||{kind:"coins",amount:600+e.level*10},r=Math.floor(Math.random()*9);n[r]=[s];let o=3,{m:a,close:c}=this.openModal(`${this.header("KEY ROOM","#9b5cff")}
         <p class="sub">Use your 3 keys to open 3 chests. One hides the BEST PRIZE!</p>
         <div class="best"><small>BEST PRIZE</small>${this.rewardCard(s)}</div>
         <div class="key-left" id="kr-keys">${this.keysHtml(3)}</div>
         <div class="kr-grid">${n.map((h,u)=>`<button class="kr-chest" data-i="${u}"><img src="${this.chestImg.key}" alt=""></button>`).join("")}</div>
         <button class="btn btn-green btn-xl hidden" data-act="done">COLLECT ALL</button>`,{cls:"keyroom",dismiss:!1,onClose:t});e.keys=0,yt.save(!0);let l=[];Hn(".kr-chest",a).forEach(h=>h.addEventListener("click",()=>{if(o<=0||h.classList.contains("open"))return;o--;let u=n[+h.dataset.i];l.push(...u),h.classList.add("open"),h.innerHTML=`<img src="${this.chestOpenImg.key}" alt="">${u.map(d=>this.rewardCard(d)).join("")}`,+h.dataset.i===r?(h.classList.add("jackpot"),J.play("win"),ae.happytime()):J.play("gift"),gt("#kr-keys",a).innerHTML=this.keysHtml(o),o===0&&(this.grant(l),setTimeout(()=>{Hn(".kr-chest:not(.open)",a).forEach(d=>{let f=n[+d.dataset.i];d.classList.add("missed"),d.innerHTML=`<img src="${this.chestOpenImg.key}" alt="">${f.map(p=>this.rewardCard(p)).join("")}`}),gt("[data-act=done]",a).classList.remove("hidden")},700))})),gt("[data-act=done]",a).addEventListener("click",()=>{J.play("click"),c()})})}dailyReady(){return yt.data.daily.lastDay!==Ss()}openDaily(){let t=yt.data,e=Ss(),n=t.daily.streak,s=this.dailyReady();s&&t.daily.lastDay&&du(t.daily.lastDay,e)>1&&(n=0);let r=s?n%7:(n-1)%7,o=sc.map((l,h)=>{let u=h<r||!s&&h===r?"got":h===r?"now":"later",d=l.skin&&!t.owned.includes(l.skin)?`<img class="dskin" src="${Ii(hn.find(f=>f.id===l.skin),128)}" alt=""><small>SKIN!</small>`:`<img src="${this.coinImg}" alt=""><small>${En(l.coins)}</small>`;return`<div class="day ${u} ${h===6?"d7":""}"><span>DAY ${h+1}</span>${d}${u==="got"?`<i class="ck">${fe.check}</i>`:""}</div>`}).join(""),{m:a,close:c}=this.openModal(`${this.header("DAILY TREATS","#ff8c42")}
       <p class="sub">Come back every day - day 7 unlocks a golden skin!</p>
       <div class="days">${o}</div>
       ${s?'<button class="btn btn-green btn-xl" data-act="claim">CLAIM!</button>':'<div class="come-back">Next treat in <b id="daily-t"></b></div>'}`,{cls:"daily"});if(!s){let l=gt("#daily-t",a),h=()=>{let d=new Date,f=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1),p=Math.max(0,Math.floor((f-d)/1e3));l.textContent=`${Math.floor(p/3600)}h ${Math.floor(p%3600/60)}m`};h();let u=setInterval(()=>document.body.contains(l)?h():clearInterval(u),1e3);return}gt("[data-act=claim]",a).addEventListener("click",async()=>{let l=sc[r];t.daily.streak=n+1,t.daily.lastDay=e;let h;l.skin&&!t.owned.includes(l.skin)?(t.owned.push(l.skin),h="GOLDEN SKIN UNLOCKED!",ae.happytime()):(t.coins+=l.coins,h=`+${En(l.coins)} COINS`),yt.save(!0),J.play("gift"),c(),this.toast(h),this.renderHome()})}wheelReady(){return Date.now()-yt.data.wheel.last>=rc}wheelTimer(){let t=Math.max(0,Math.ceil((rc-(Date.now()-yt.data.wheel.last))/1e3)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return e>0?`${e}h ${String(n).padStart(2,"0")}m`:`${n}:${String(s).padStart(2,"0")}`}wheelSvg(){let t=ei.length,e="";for(let s=0;s<t;s++){let r=s/t*Math.PI*2-Math.PI/2-Math.PI/t,o=(s+1)/t*Math.PI*2-Math.PI/2-Math.PI/t,a=100+Math.cos(r)*92,c=100+Math.sin(r)*92,l=100+Math.cos(o)*92,h=100+Math.sin(o)*92,u=(r+o)/2,d=100+Math.cos(u)*62,f=100+Math.sin(u)*62,p=u*180/Math.PI+90;e+=`<path d="M100 100 L${a.toFixed(1)} ${c.toFixed(1)} A92 92 0 0 1 ${l.toFixed(1)} ${h.toFixed(1)} Z" fill="${ei[s].color}" stroke="#2a1740" stroke-width="3"/>`,e+=`<text x="${d.toFixed(1)}" y="${f.toFixed(1)}" transform="rotate(${p.toFixed(1)} ${d.toFixed(1)} ${f.toFixed(1)})" text-anchor="middle" dominant-baseline="middle" class="wtxt">${ei[s].coins}</text>`}let n="";for(let s=0;s<16;s++){let r=s/16*Math.PI*2;n+=`<circle cx="${(100+Math.cos(r)*97).toFixed(1)}" cy="${(100+Math.sin(r)*97).toFixed(1)}" r="3.2" class="bulb b${s%2}"/>`}return`<svg viewBox="0 0 200 200" class="wheel-svg"><circle cx="100" cy="100" r="99" fill="#2a1740"/><g class="wheel-rot">${e}</g>${n}<circle cx="100" cy="100" r="16" fill="#fff" stroke="#2a1740" stroke-width="4"/><circle cx="100" cy="100" r="7" fill="#ff5fa2"/></svg>`}openWheel(){let t=this.wheelReady(),{m:e,close:n}=this.openModal(`${this.header("LUCKY WHEEL","#ffd23f")}
       <div class="wheel-box"><div class="pointer"></div>${this.wheelSvg()}</div>
       ${t?'<button class="btn btn-pink btn-xl" data-act="spin">SPIN!</button>':`<div class="come-back">Next free spin in <b id="wheel-t">${this.wheelTimer()}</b></div>`}
       ${!t&&ae.adsEnabled?`<button class="btn btn-yellow" data-act="adspin">${fe.ad}<span>SPIN AGAIN</span></button>`:""}`,{cls:"wheel"}),s=gt(".wheel-rot",e);if(s.style.transformOrigin="100px 100px",!t){let c=gt("#wheel-t",e),l=setInterval(()=>document.body.contains(c)?c.textContent=this.wheelTimer():clearInterval(l),1e3)}let r=async c=>{let l=ei.reduce((b,M)=>b+M.w,0),h=Math.random()*l,u=0;for(;u<ei.length&&(h-=ei[u].w,!(h<=0));u++);u=Math.min(u,ei.length-1),c&&(yt.data.wheel.last=Date.now()),yt.save(!0);let d=gt("[data-act=spin]",e)||gt("[data-act=adspin]",e);d&&(d.disabled=!0);let f=360/ei.length,p=360*6-u*f+(Math.random()-.5)*f*.6;s.style.transition="transform 4.2s cubic-bezier(.12,.75,.15,1)",s.style.transform=`rotate(${p}deg)`;let _=-1,g=performance.now(),m=()=>{let b=getComputedStyle(s).transform;if(b&&b!=="none"){let M=b.split("(")[1].split(")")[0].split(","),I=Math.atan2(+M[1],+M[0])*180/Math.PI,R=Math.floor((I+360)/f);R!==_&&(J.play("tick",0),_=R)}performance.now()-g<4300&&requestAnimationFrame(m)};requestAnimationFrame(m),await ep(4400);let x=ei[u];yt.data.coins+=x.coins,yt.save(!0),J.play(x.coins>=500?"win":"buy"),x.coins>=1e3&&ae.happytime(),n(),this.toast(`+${x.coins} COINS!`),this.renderHome()},o=gt("[data-act=spin]",e);o&&o.addEventListener("click",()=>r(!0));let a=gt("[data-act=adspin]",e);a&&a.addEventListener("click",async()=>{await this.rewarded()&&r(!1)})}ensureMissions(){let t=yt.data,e=Ss();if(t.missions.day===e&&t.missions.list.length)return;let n=Fa(parseInt(e.replace(/-/g,""),10)),s=[...oc],r=[];for(;r.length<3;){let o=s.splice(Math.floor(n()*s.length),1)[0],a=Math.min(1.6,1+t.level*.01),c=Math.round((o.min+n()*(o.max-o.min))*(o.single?1:a));r.push({id:o.id,n:c,p:0,done:!1,claimed:!1,reward:o.reward})}t.missions={day:e,list:r,bonusClaimed:!1},yt.save()}missionBadge(){return yt.data.missions.list.some(t=>t.p>=t.n&&!t.claimed)}progressMissions(t){this.ensureMissions(),yt.data.missions.list.forEach(n=>{n.claimed||(n.id==="junk"&&(n.p+=t.stats.junk),n.id==="veg"&&(n.p+=t.stats.veg),n.id==="coins"&&(n.p+=t.stats.coins),n.id==="gates"&&(n.p+=t.stats.gates),n.id==="walls"&&(n.p+=t.stats.walls),n.id==="levels"&&t.win&&(n.p+=1),n.id==="mult"&&t.mult>=n.n&&(n.p=n.n),n.id==="perfect"&&t.stars>=3&&(n.p+=1),n.p=Math.min(n.p,n.n))})}openMissions(){this.ensureMissions();let t=yt.data,e=t.missions.list,n=e.map((c,l)=>{let h=oc.find(f=>f.id===c.id),u=c.p/c.n*100,d=c.p>=c.n&&!c.claimed;return`<div class="mission ${c.claimed?"claimed":""}">
        <div class="m-text"><b>${h.text.replace("{n}",c.n)}</b><i><em style="width:${u}%"></em><span>${c.id==="mult"?c.p>=c.n?"DONE":"":`${c.p}/${c.n}`}</span></i></div>
        <button class="btn ${d?"btn-green":"btn-ghost"} small" data-m="${l}" ${d?"":"disabled"}>${c.claimed?fe.check:`<img src="${this.coinImg}" alt="">${c.reward}`}</button>
      </div>`}).join(""),s=e.every(c=>c.claimed),{m:r,close:o}=this.openModal(`${this.header("TODAY'S MISSIONS","#3ddc97")}
       <div class="missions">${n}</div>
       <div class="m-bonus ${s&&!t.missions.bonusClaimed?"ready":""}">${fe.gift}<div><b>Finish all 3</b><small>Bonus: Golden Chest</small></div><button class="btn ${s&&!t.missions.bonusClaimed?"btn-pink":"btn-ghost"} small" data-act="bonus" ${s&&!t.missions.bonusClaimed?"":"disabled"}>${t.missions.bonusClaimed?fe.check:"OPEN"}</button></div>
       <p class="sub">New missions every day.</p>`,{cls:"missions-m"});Hn("[data-m]",r).forEach(c=>c.addEventListener("click",()=>{let l=e[+c.dataset.m];l.claimed||l.p<l.n||(l.claimed=!0,t.coins+=l.reward,yt.save(!0),J.play("buy"),o(),this.toast(`+${l.reward} COINS`),this.renderHome(),this.openMissions())})),gt("[data-act=bonus]",r).addEventListener("click",()=>{!e.every(c=>c.claimed)||t.missions.bonusClaimed||(t.missions.bonusClaimed=!0,yt.save(!0),o(),this.openChest("gold","MISSION CHEST!").then(()=>this.renderHome()))})}showFeature(t){return new Promise(e=>{let{m:n,close:s}=this.openModal(`<div class="new-tag">NEW!</div>
         <div class="feat-ic">${fe[t.icon]||fe.star}</div>
         <h2>${t.title}</h2><p>${t.text}</p>
         <button class="btn btn-green btn-xl" data-act="ok">GOT IT!</button>`,{cls:"feature",onClose:e});J.play("power"),gt("[data-act=ok]",n).addEventListener("click",()=>{J.play("click"),s()})})}showWorld(t,e){return new Promise(n=>{let s=vo.length,r=Math.floor(e/s),{m:o,close:a}=this.openModal(`<div class="new-tag">NEW WORLD!</div>
         <div class="world-swatch" style="background:linear-gradient(180deg, ${t.skyTop}, ${t.skyHorizon} 55%, ${t.water} 56%, ${t.waterDeep})"><span style="background:repeating-linear-gradient(0deg, ${t.stripeA} 0 12px, ${t.stripeB} 12px 24px)"></span></div>
         <h2>${t.name}${r>0?" +"+r:""}</h2><p>Fresh snacks, new views. Keep the streak going!</p>
         <button class="btn btn-pink btn-xl" data-act="ok">LET'S GO!</button>`,{cls:"feature world",onClose:n});J.play("gift"),ae.happytime(),gt("[data-act=ok]",o).addEventListener("click",()=>{J.play("click"),a()})})}toast(t,e=!0){let n=zn(`<div class="toast">${e?`<img src="${this.coinImg}" alt="">`:""}${t}</div>`);this.root.appendChild(n),requestAnimationFrame(()=>n.classList.add("show")),setTimeout(()=>{n.classList.remove("show"),setTimeout(()=>n.remove(),400)},1800)}async rewarded(){return ae.requestAd("rewarded",{onStart:()=>{J.setAdMute(!0),this.game.paused=!0},onEnd:()=>{J.setAdMute(!1),this.game.paused=!1,this.game.last=performance.now()}})}showResult(t){this.hudEl.classList.add("hidden"),document.body.classList.remove("fever");let e=yt.data,n=!t.win,s,r="";n?(s="SO CLOSE!",r=`The boss weighed ${this.spec.goal.target}. You were ${t.weight}. Eat more junk on the way and mash faster!`):t.type==="boss"?(s="BOSS DEFEATED!",r="Into the sea he goes!"):(s=`LEVEL ${t.level} CLEAR!`,t.type==="smash"&&(r=t.mult>=10?"You smashed EVERY wall! Legendary!":t.need?`Only <b>${t.need}</b> more weight to smash <b>x${t.nextMult}</b>!`:""),t.type==="squeeze"&&(r=t.mult>=10?"Slipped through every door!":t.need?`Just <b>${t.need}</b> lighter for <b>x${t.nextMult}</b>!`:""),t.type==="scale"&&(r=`${t.rating} You weighed ${t.weight} (target ${this.spec.goal.target}).`));let o=[0,1,2].map(x=>`<span class="st ${x<t.stars?"on":""}" style="--i:${x}">${x<t.stars?fe.star:fe.starEmpty}</span>`).join(""),a=ae.adsEnabled&&!n,{m:c,close:l}=this.openModal(`<div class="res-title ${n?"fail":""}">${s}</div>
       ${n?"":`<div class="stars">${o}</div>`}
       <p class="res-sub">${r}</p>
       <div class="res-rows">
         <div class="rr"><span>Coins grabbed</span><b><img src="${this.coinImg}" alt="">${t.coins}</b></div>
         ${t.keys?`<div class="rr keys"><span>Keys found</span><b class="kk">${np} x${t.keys}</b></div>`:""}
         ${n?"":`<div class="rr"><span>Level bonus</span><b>+${t.base-t.coins}</b></div><div class="rr mult"><span>Finish multiplier</span><b class="mult-b">x${t.mult}</b></div>`}
         ${e.upgrades.coin?`<div class="rr"><span>Coin Bonus</span><b>+${e.upgrades.coin*10}%</b></div>`:""}
       </div>
       <div class="res-total"><img src="${this.coinImg}" alt=""><b id="res-total">0</b></div>
       <div class="res-btns">
         ${n?`<button class="btn btn-yellow btn-xl" data-act="retry">${fe.retry}<span>RETRY</span></button>`:'<button class="btn btn-green btn-xl" data-act="claim"><span>CLAIM</span></button>'}
         ${a?`<button class="btn btn-pink" data-act="x3">${fe.ad}<span>CLAIM x3</span></button>`:""}
       </div>
       ${n?"":`<div class="res-gift"><span class="sb-ic"><img src="${this.chestImg.silver}" alt=""></span><div class="gift-bar"><em style="width:${e.gift}%"></em></div><small>${e.gift+34>=100?"CHEST READY!":"LEVEL CHEST "+Math.min(3,Math.round(e.gift/34)+1)+"/3"}</small></div>`}
       ${n?"":this.nextUpHtml(t.level+1)}`,{cls:"result",dismiss:!1}),h=gt("#res-total",c),u=performance.now(),d=900,f=()=>{let x=Math.min(1,(performance.now()-u)/d),b=Math.round(t.total*(1-Math.pow(1-x,3)));h.textContent=En(b),x<1?(Math.random()<.5&&J.play("tick",x*12),requestAnimationFrame(f)):J.play("stamp")};setTimeout(()=>requestAnimationFrame(f),450),n||[0,1,2].forEach(x=>{x<t.stars&&setTimeout(()=>J.play("star",x),300+x*220)});let p=async x=>{l(),await this.claim(t,x)},_=gt("[data-act=claim]",c);_&&_.addEventListener("click",()=>p(1));let g=gt("[data-act=x3]",c);g&&g.addEventListener("click",async()=>{let x=await this.rewarded();p(x?3:1)});let m=gt("[data-act=retry]",c);m&&m.addEventListener("click",async()=>{J.play("click"),l(),await this.claim(t,1)})}nextUpHtml(t){let e=Fh(t),n=bs[e],s=ac.find(c=>c.level===t),r=e==="boss"?`BOSS FIGHT (${Oh(t)})`:e==="scale"?"WEIGH-IN":n.title,a=Ms(t)>Ms(t-1)?` \xB7 NEW WORLD: ${Tr(t).name}`:s?` \xB7 NEW: ${s.title}`:"";return`<div class="next-up" style="--gc:${n.color}">NEXT UP: <b>${r}</b>${a}</div>`}async claim(t,e){let n=yt.data,s=t.total*e;n.coins+=s;let r=n.stats;r.junk+=t.stats.junk,r.veg+=t.stats.veg,r.walls+=t.stats.walls,r.gates+=t.stats.gates,r.coins+=t.stats.coins,r.plays++,r.bestMult=Math.max(r.bestMult,t.mult),t.stars>=3&&r.threeStars++,this.progressMissions(t);let o=!1;if(t.win&&(r.levels++,n.level++,n.gift=Math.min(100,n.gift+34),o=n.gift>=100,t.type==="boss")){n.bossesBeaten++,ae.happytime();let a=hn.find(c=>c.unlock==="boss"&&c.bossLevel===t.level);a&&!n.owned.includes(a.id)&&(n.owned.push(a.id),setTimeout(()=>this.toast(`${a.name} unlocked!`),600))}n.keys=Math.min(3,n.keys+(t.keys||0)),ae.reportProgress((n.level-1)/be.FINISH_LEVEL_FOR_100*100),yt.save(!0),this.toast(`+${En(s)} COINS`),o&&(n.gift=0,n.giftsOpened++,yt.save(!0),await this.openChest(n.giftsOpened%3===0?"gold":"silver","LEVEL CHEST!")),n.keys>=3&&await this.openKeyRoom(),this.autoNext=!!n.nonstop,t.win&&ae.adsEnabled&&n.level>4&&n.level%3===0&&await ae.requestAd("midgame",{onStart:()=>J.setAdMute(!0),onEnd:()=>J.setAdMute(!1)}),this.game.loadLevel(n.level)}};function sp(i,t){document.body.classList.add("cover-mode","cover-"+t),i.loadLevel(1),i.ui.closeAll(),i.state="cover";let e=i.scene,n=i.player;n.setSkin(hn.find(m=>m.id==="bella")),n.root.add(i.boardMesh),n.setWeight(215,!0),n.setMode("air"),n.root.rotation.y=-.25,n.mouthOpen=99,n.setExpr("joy",1e9);let s=new Ai(hn.find(m=>m.id==="benny"),{shadows:!0});s.setWeight(16,!0),s.setMode("run"),s.speed01=1.2,s.setExpr("joy",1e9),e.add(s.root);let r=Kt("#ffffff",{vertexColors:!0,rim:.3}),o=[],a=(m,x,b,M,I,R,w,T)=>{let y=new it(Lt[m],r);y.position.set(x,b,M),y.scale.setScalar(I),y.rotation.set(R,w,T),y.castShadow=!0,e.add(y),o.push({m:y,y:b,ph:Math.random()*6})},c={landscape:{hero:[1.3,.35,0],k:1.35,kid:[-.9,0,-2.6],cam:[.35,1.85,4.9],look:[.85,1.95,0],fov:52},portrait:{hero:[.1,.3,0],k:1.6,kid:[-1.35,0,-2.8],cam:[0,1.6,5.6],look:[0,2.6,0],fov:62},square:{hero:[.35,.3,0],k:1.5,kid:[-1.5,0,-2.6],cam:[.2,1.7,5.2],look:[.35,2.35,0],fov:58}}[t]||{},[l,h,u]=c.hero;n.root.position.set(l,h,u),n.root.scale.setScalar(c.k);let d=c.k;s.root.position.set(...c.kid),s.root.rotation.y=.5,t==="landscape"?a("burger",l-1.2*d,h+2.5*d,u+1.2,1.5,.4,.5,-.3):a("burger",l-1.75*d,h+2.7*d,u+.6,1.7,.4,.5,-.3),a("donut",l+1.75*d,h+3*d,u+.3,1.6,.2,-.4,.3),a("fries",l+1.95*d,h+1*d,u+1,1.6,.2,-.6,.25),a("pizza",l-2.5*d,h+1.2*d,u+.6,1.6,1.2,.5,.5),a("burger",l+.8*d,h+4.1*d,u-.9,1.3,-.3,.8,.2),a("coin",l-.8*d,h+3.9*d,u+.4,1.4,0,.5,.2),a("coin",l+2.7*d,h+2.2*d,u-.5,1.2,0,-.6,-.2),a("coin",l-2.9*d,h+2.6*d,u-.6,1.1,0,.8,.1),a("broccoli",c.kid[0]-1.1,.3,c.kid[2]-.6,1.4,0,.4,0),a("carrot",c.kid[0]+.9,.3,c.kid[2]-1.2,1.4,0,-.4,0),i.blob.visible=!1;let f=i.camera;f.fov=c.fov,f.updateProjectionMatrix();let p=new P(...c.look);f.position.set(...c.cam),f.lookAt(p);let _=document.createElement("div");_.className="cover-title",_.innerHTML='<span class="l1">BELLY</span><span class="l2">BLITZ</span>',document.getElementById("ui").appendChild(_);let g=0;i.coverMode={update(m){g+=m,n.time=1.3,n.update(0),s.update(m),o.forEach(x=>{x.m.position.y=x.y+Math.sin(g*2+x.ph)*.06}),g<.1&&i.fx.confetti(new P(l,h+5,u-1),60,9,2),i.fx.update(m*.2),i.world.update(m,f,0,0),i.view.update(m,0),f.position.set(...c.cam),f.lookAt(p)}},window.COVER_READY=!0}var nc=i=>new Promise(t=>setTimeout(t,i));function go(i,t){let e=document.getElementById("load-fill");e&&(e.style.width=i+"%");let n=document.getElementById("load-msg");n&&t&&(n.textContent=t)}function m1(){window.addEventListener("wheel",t=>t.preventDefault(),{passive:!1}),document.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("gesturestart",t=>t.preventDefault()),document.addEventListener("dblclick",t=>t.preventDefault());let i=()=>{J.unlock(),J.startPending()};["pointerdown","touchend","keydown","click"].forEach(t=>document.addEventListener(t,i,{passive:!0}))}async function g1(){m1(),go(8,"Warming up the fryer..."),await ae.init(),ae.loadingStart(),go(25,"Unpacking snacks..."),yt.load();try{await Promise.race([Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load('600 20px "Fredoka"'),document.fonts.load('700 20px "Fredoka"')]),nc(2500)])}catch{}go(45,"Inflating beach balls..."),J.setPlatformMute(ae.muteAudio),ae.onSettings(r=>J.setPlatformMute(!!(r&&r.muteAudio))),await nc(16);let i=document.getElementById("game"),t=new ec,e=new Qa(i,t);window.__game=e,window.__save=yt;try{e.init()}catch(r){console.error(r),document.getElementById("load-msg").textContent="Your browser could not start WebGL. Please enable hardware acceleration and reload.";return}go(70,"Polishing the track..."),await nc(16),t.attach(e),e.loadLevel(yt.data.level);let n=new URLSearchParams(location.search).get("cover");n&&sp(e,n),go(100,"Ready!"),ae.reportProgress((yt.data.level-1)/be.FINISH_LEVEL_FOR_100*100),ae.loadingStop(),document.addEventListener("visibilitychange",()=>{let r=document.visibilityState==="hidden";J.setHidden(r),r&&(e.state==="run"||e.state==="finish")&&!e.paused&&t.openPause(!0)}),await nc(150);let s=document.getElementById("loading");s.classList.add("done"),setTimeout(()=>s.remove(),600)}g1();})();
