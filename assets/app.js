(function(){
var WALINK="https://wa.me/message/OZRLSD5F2GTUA1";
function $(i){return document.getElementById(i)}
var L=(function(){try{var s=localStorage.getItem("lang");if(s)return s}catch(e){}return /^(kk|kz)/i.test(navigator.language||"")?"kz":"ru"})();
var I=[].slice.call(document.querySelectorAll("[data-ru]"));I.forEach(function(e){e.dataset.kz=e.innerHTML});
function setLang(l){L=l;try{localStorage.setItem("lang",l)}catch(e){}document.documentElement.lang=l=="kz"?"kk":"ru";I.forEach(function(e){e.innerHTML=l=="kz"?e.dataset.kz:e.dataset.ru});document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l==l)})}
document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});setLang(L);
function toast(t){var e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove("on")},3500)}

/* ---------- sound engine (all synthesized, no files) ---------- */
var A=null,M,scenes={},soundOn=false,cur="hero";
function initAudio(){
 if(A)return;A=new (window.AudioContext||window.webkitAudioContext)();
 M=A.createGain();M.gain.value=0;var comp=A.createDynamicsCompressor();M.connect(comp);comp.connect(A.destination);
 var nb=A.createBuffer(1,A.sampleRate*3,A.sampleRate),d=nb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 function noise(){var s=A.createBufferSource();s.buffer=nb;s.loop=true;s.start();return s}
 function bus(){var g=A.createGain();g.gain.value=0;g.connect(M);return g}
 function osc(t,f,g,dest,det){var o=A.createOscillator();o.type=t;o.frequency.value=f;if(det)o.detune.value=det;var v=A.createGain();v.gain.value=g;o.connect(v);v.connect(dest);o.start();return o}
 // drone (shared base)
 var dr=bus(),lp=A.createBiquadFilter();lp.type="lowpass";lp.frequency.value=180;lp.Q.value=4;lp.connect(dr);
 osc("sawtooth",55,.25,lp);osc("sawtooth",55.4,.25,lp,7);osc("sine",27.5,.5,dr);
 var lfo=A.createOscillator();lfo.frequency.value=.07;var lg=A.createGain();lg.gain.value=90;lfo.connect(lg);lg.connect(lp.frequency);lfo.start();
 var wind=noise(),wf=A.createBiquadFilter();wf.type="bandpass";wf.frequency.value=500;wf.Q.value=.7;var wg=A.createGain();wg.gain.value=.12;wind.connect(wf);wf.connect(wg);wg.connect(dr);
 var wl=A.createOscillator();wl.frequency.value=.05;var wlg=A.createGain();wlg.gain.value=300;wl.connect(wlg);wlg.connect(wf.frequency);wl.start();
 scenes.drone=dr;
 // floor3: demonic sub + dissonance + heartbeat
 var f3=bus();osc("triangle",41.2,.35,f3);osc("sawtooth",58.27,.05,f3);osc("sine",87.3,.06,f3,-12);scenes.floor3=f3;
 var hb=bus();scenes.heart=hb;
 // gonjiam: fluorescent hum + whispers
 var gj=bus();osc("square",60,.025,gj);osc("sine",120,.05,gj);osc("sine",180,.02,gj);
 var wh=noise(),whf=A.createBiquadFilter();whf.type="bandpass";whf.frequency.value=2800;whf.Q.value=8;var whg=A.createGain();whg.gain.value=0;wh.connect(whf);whf.connect(whg);whg.connect(gj);
 var wm=A.createOscillator();wm.frequency.value=.31;var wmg=A.createGain();wmg.gain.value=.18;wm.connect(wmg);wmg.connect(whg.gain);wm.start();
 scenes.gonjiam=gj;
 setInterval(function(){if(!soundOn)return;var hg=scenes.heart.gain.value;if(hg<.02)return;beat(0);setTimeout(function(){beat(1)},230)},cur=="eyes"?800:1150);
}
function beat(s){var t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(s?55:62,t);o.frequency.exponentialRampToValueAtTime(30,t+.25);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(s?.5:.8,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);g.connect(scenes.heart);o.start(t);o.stop(t+.35)}
var MIX={hero:{drone:.55,floor3:0,gonjiam:0,heart:0},doors:{drone:.6,floor3:.1,gonjiam:.08,heart:.2},floor3:{drone:.5,floor3:.7,gonjiam:0,heart:.9},gonjiam:{drone:.25,floor3:0,gonjiam:.8,heart:0},book:{drone:.45,floor3:.15,gonjiam:0,heart:.3},eyes:{drone:.6,floor3:.3,gonjiam:0,heart:1}};
function scene(n){cur=n;if(!A)return;var m=MIX[n]||MIX.hero;for(var k in m)scenes[k].gain.setTargetAtTime(m[k],A.currentTime,1.2)}
function setSound(on){soundOn=on;if(on){initAudio();A.resume();M.gain.setTargetAtTime(.9,A.currentTime,.8);scene(cur)}else if(A){M.gain.setTargetAtTime(0,A.currentTime,.3)}$("snd").classList.toggle("on",on)}
function sfxCreak(){if(!soundOn)return;var t=A.currentTime,s=A.createBufferSource();var b=A.createBuffer(1,A.sampleRate*.9,A.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++){d[i]=(Math.random()*2-1)*(Math.sin(i/(40+30*Math.sin(i/9000)))>.6?1:.15)}s.buffer=b;var f=A.createBiquadFilter();f.type="bandpass";f.Q.value=12;f.frequency.setValueAtTime(380,t);f.frequency.linearRampToValueAtTime(900,t+.8);var g=A.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.5,t+.1);g.gain.exponentialRampToValueAtTime(.001,t+.9);s.connect(f);f.connect(g);g.connect(M);s.start(t)}
function sfxScare(){if(!A){initAudio();A.resume()}var on=soundOn;if(!on){M.gain.value=.7}var t=A.currentTime;[233,247,311,370,466].forEach(function(fq){var o=A.createOscillator(),g=A.createGain();o.type="sawtooth";o.frequency.setValueAtTime(fq,t);o.frequency.linearRampToValueAtTime(fq*.85,t+.7);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.8);o.connect(g);g.connect(M);o.start(t);o.stop(t+.85)});var s=A.createBufferSource(),b=A.createBuffer(1,A.sampleRate*.6,A.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);s.buffer=b;var g2=A.createGain();g2.gain.value=.5;s.connect(g2);g2.connect(M);s.start(t);if(!on)setTimeout(function(){M.gain.setTargetAtTime(0,A.currentTime,.2)},900)}

/* ---------- gate ---------- */
/* no gate: sound starts on the first tap/click/key anywhere */
var userMuted=false;
function firstTouch(e){if(e.target.closest&&e.target.closest("#snd"))return;off();if(!userMuted&&!soundOn)setSound(true)}
function off(){["pointerdown","keydown","touchend"].forEach(function(t){removeEventListener(t,firstTouch,true)});$("sndhint").classList.add("gone")}
["pointerdown","keydown","touchend"].forEach(function(t){addEventListener(t,firstTouch,true)});
$("sndhint").onclick=function(){setSound(true);off()};
$("snd").onclick=function(){userMuted=soundOn;setSound(!soundOn);off()};

/* ---------- scenes by scroll ---------- */
var secs=[["top","hero"],["doors","doors"],["floor3","floor3"],["gonjiam","gonjiam"],["book","book"],["eyes","eyes"]];
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var s=secs.find(function(x){return x[0]==e.target.id});if(s)scene(s[1])}})},{threshold:.45});
secs.forEach(function(s){var el=$(s[0]);if(el)io.observe(el)});
var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll(".story p,.mission,.facts,.file,.ward,.r1-photos,.ticket,.contract,.addr,.cap").forEach(function(e){e.classList.add("rv");rv.observe(e)});

/* ---------- doors ---------- */
var touch=matchMedia("(hover:none)").matches;
document.querySelectorAll(".door").forEach(function(d){
 d.addEventListener("mouseenter",sfxCreak);
 d.addEventListener("click",function(e){if(touch&&!d.classList.contains("open")){e.preventDefault();document.querySelectorAll(".door").forEach(function(x){x.classList.remove("open")});d.classList.add("open");sfxCreak();toast(L=="kz"?"Тағы бір рет бас — кіру":"Нажми ещё раз — войти")}});
});

/* ---------- elevator ---------- */
var fl=$("floorNum"),r1=$("floor3");
function elev(){var r=r1.getBoundingClientRect(),h=r.height-innerHeight,p=Math.min(1,Math.max(0,-r.top/Math.max(1,h)));var n=p<.33?1:p<.66?2:3;if(fl.textContent!=n){fl.textContent=n;if(soundOn&&A){var t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.value=880;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(g);g.connect(M);o.start(t);o.stop(t+.6)}}}
addEventListener("scroll",elev,{passive:true});

/* ---------- VHS timecode ---------- */
var t0=Date.now();setInterval(function(){var s=Math.floor((Date.now()-t0)/1000),h=String(Math.floor(s/3600)).padStart(2,"0"),m=String(Math.floor(s/60)%60).padStart(2,"0"),ss=String(s%60).padStart(2,"0");$("tc").textContent=h+":"+m+":"+ss},1000);

/* ---------- ward 402 ---------- */
(function(){var g=document.getElementById("rv"),s="";for(var y=12;y<228;y+=18){s+='<circle cx="8" cy="'+y+'" r="2.2"/><circle cx="142" cy="'+y+'" r="2.2"/>'}for(var x=26;x<130;x+=18){s+='<circle cx="'+x+'" cy="8" r="2.2"/><circle cx="'+x+'" cy="222" r="2.2"/>'}g.innerHTML=s})();
var ward=document.querySelector(".ward"),pup=document.querySelector(".wdoor .pup");
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setTimeout(function(){ward.classList.add("seen")},1400)})},{threshold:.6}).observe(ward);
addEventListener("pointermove",function(e){var r=$("w402").getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var cx=r.left+r.width/2,cy=r.top+r.height*.35,dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx,dy)||1;pup.style.transform="translate("+(dx/d*3.6).toFixed(2)+"px,"+(dy/d*1.4).toFixed(2)+"px)"},{passive:true});
var tries=0;
$("w402").onclick=function(){tries++;var p=$("wardP"),w=$("w402");ward.classList.add("seen");
 if(tries==1){w.classList.add("shake","wide");setTimeout(function(){w.classList.remove("shake")},900);if(soundOn&&A){sfxCreak()}p.textContent=L=="kz"?"Ол сені көрді. Тағы басасың ба?":"Она тебя увидела. Нажмёшь ещё раз?"}
 else{var j=$("jump");j.classList.add("on");sfxScare();if(navigator.vibrate)navigator.vibrate([80,40,120]);setTimeout(function(){j.classList.remove("on");w.classList.remove("wide")},650);p.textContent=L=="kz"?"Мұндай сәттер Gonjiam-да әр бұрышта. Тірі шығып көр.":"В Gonjiam такое — за каждым углом. Попробуй выбраться живым.";tries=0}};

/* ---------- booking ---------- */
var quest="3 этаж: Пробуждение",n=4;
document.querySelectorAll("#pick button").forEach(function(b){b.onclick=function(){document.querySelectorAll("#pick button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");quest=b.dataset.v}});
document.querySelectorAll("[data-pick]").forEach(function(a){a.addEventListener("click",function(){quest=a.dataset.pick;document.querySelectorAll("#pick button").forEach(function(x){x.classList.toggle("on",x.dataset.v==quest)})})});
$("minus").onclick=function(){n=Math.max(1,n-1);$("cnt").textContent=n};$("plus").onclick=function(){n=Math.min(20,n+1);$("cnt").textContent=n};
$("send").onclick=function(){var d=$("date").value;d=d?d.split("-").reverse().join("."):"уточню";
 var msg="Здравствуйте! Хотим на квест «"+quest+"».\nНас: "+n+"\nДата: "+d+"\nВремя: "+($("time").value||"уточню")+"\nИмя: "+($("name").value||"—")+($("stud").checked?"\nМы студенты (вторник −20%)":"")+"\n(с сайта)";
 var go=function(){window.open(WALINK,"_blank")};
 try{navigator.clipboard.writeText(msg).then(function(){toast(L=="kz"?"Хабарлама көшірілді — WhatsApp-қа қойыңыз":"Сообщение скопировано — вставь его в WhatsApp");setTimeout(go,900)},go)}catch(e){go()}};

/* ---------- eyes follow ---------- */
addEventListener("pointermove",function(e){var px=Math.round(e.clientX/innerWidth*60+20)+"%";document.querySelectorAll(".pair i").forEach(function(i){i.style.setProperty("--px",px)})},{passive:true});
})();
