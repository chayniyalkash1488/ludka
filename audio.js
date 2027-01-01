function tone(f,at,len,vol,to,type="sine"){const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len*0.7);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+len);o.connect(g).connect(out||ac.destination);o.start(t);o.stop(t+len+0.02)}
function noise(f,at,len,vol){const b=ac.createBuffer(1,ac.sampleRate*len|0,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**4;const n=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();n.buffer=b;q.type="bandpass";q.frequency.value=f;q.Q.value=3;g.gain.value=vol;n.connect(q).connect(g).connect(out||ac.destination);n.start(ac.currentTime+at)}
function slot(k){const bell=(f,at)=>[1,2.41,3.9].forEach((m,i)=>tone(f*m,at,0.5/(i+1),0.09/(i+1)));const clunk=at=>{noise(1700,at,0.03,1.2);tone(150,at,0.06,0.2,70)};
if(k=="tick")clunk(0);else if(k=="tap"){noise(2600,0,0.02,0.9);noise(900,0.035,0.02,0.6)}else if(k=="win")for(let i=0;i<10;i++)bell(i%2?1320:1047,i*0.09);else if(k=="coin")for(let i=0;i<14;i++){const at=i*0.05+Math.random()*0.02;noise(6500,at,0.025,0.7);tone(2500+Math.random()*1400,at,0.09,0.05)}else{clunk(0);clunk(0.16);tone(200,0.3,0.5,0.15,60)}}
function modern(k){if(k=="tick"){noise(4200,0,0.015,0.5);tone(1250,0,0.035,0.07,900)}else if(k=="tap")tone(880,0,0.07,0.1,1320);else if(k=="win"){noise(2500,0,0.5,0.35);tone(110,0,0.5,0.3,55);[523,784,1047,1319,1568].forEach((f,i)=>tone(f,0.08+i*0.035,0.9,0.07,0,"triangle"))}else if(k=="coin")[1568,2093,2637].forEach((f,i)=>tone(f,i*0.07,0.3,0.08));else{tone(240,0,0.35,0.2,60);noise(500,0,0.2,0.4)}}
function cash(){noise(900,0,0.05,1.6);noise(2400,0.06,0.03,1.4);tone(140,0,0.09,0.25,60);
for(const at of[0.13,0.2])[[2217,.16,.9],[2960,.09,.7],[4435,.06,.45],[5920,.03,.3]].forEach(([f,v,len])=>tone(f,at,len,v));
noise(420,0.34,0.16,1.6);tone(95,0.34,0.18,0.25,50);for(let i=0;i<6;i++){const at=0.4+i*0.045+Math.random()*0.02;tone(3300+Math.random()*1800,at,0.07,0.035);noise(7500,at,0.012,0.5)}}
function winSound(){[523,659,784,1047].forEach((f,i)=>{tone(f,i*0.07,0.7,0.11,0,"triangle");tone(f*4,i*0.07,0.12,0.02)});tone(131,0,0.5,0.2,98);[2093,2637,3136].forEach((f,i)=>tone(f,0.3+i*0.05,0.8,0.025))}
function loadSalute(){if(bang!==undefined)return;bang=null;if(!ac)ac=new AudioContext();fetch("salute.mp3").then(r=>r.arrayBuffer()).then(d=>ac.decodeAudioData(d,x=>bang=x)).catch(()=>bang=undefined)}
function salute(){winSound();if(bang){const n=ac.createBufferSource(),g=ac.createGain();n.buffer=bang;g.gain.value=.9;n.connect(g).connect(ac.destination);n.start(ac.currentTime+.12);return}for(const [at,f] of[[0,1],[0.55,1.25],[1,0.85],[1.35,1.4]]){tone(500*f,at,0.3,0.05,1900*f);tone(110,at+0.3,0.5,0.4,35);noise(260,at+0.3,0.4,2);noise(1200,at+0.3,0.25,0.9);for(let i=0;i<22;i++)noise(2500+Math.random()*5000,at+0.38+Math.random()*0.55,0.02,0.3+Math.random()*0.6)}}
function openSound(){noise(3200,0,0.025,1.5);tone(210,0,0.05,0.16,90);noise(1900,0.09,0.03,1.1);noise(2600,0.17,0.022,0.9);noise(3500,0.24,0.018,0.7);tone(85,0.27,0.3,0.28,45);noise(900,0.27,0.05,0.8);[1319,1976,2637].forEach((f,i)=>tone(f,0.32+i*0.06,0.5,0.028))}
function sweep(at,len,from,peak,to,vol){const t=ac.currentTime+at,buf=ac.createBuffer(1,ac.sampleRate*len|0,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=buf;f.type="bandpass";f.Q.value=1.3;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(peak,t+len*.65);f.frequency.exponentialRampToValueAtTime(to,t+len);
g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+len*.65);g.gain.exponentialRampToValueAtTime(.001,t+len);n.connect(f).connect(g).connect(ac.destination);if(verb)g.connect(verb);n.start(t)}
function riser(){sweep(0,2.15,80,900,650,1.1);tone(46,0,2.1,.16,120);tone(92,.5,1.6,.08,250,"triangle")}
function megaHit(){sweep(0,.7,900,500,90,1.6);tone(90,.12,1.1,.55,30);noise(240,.12,.45,2);for(const bus of[null,verb]){out=bus;[131,196,262,330,392].forEach((f,i)=>{tone(f,.14+i*.015,1.8,.09,0,"triangle");tone(f*1.004,.14,1.6,.04)});[1047,1319,1568,2093].forEach((f,i)=>tone(f,.3+i*.08,1,.022))}out=null}
function play(k){if(s.pack=="off")return;if((k=="open"||k=="thud"||k=="snap"||k=="latch")&&!ac)return;
if(k=="latch"){noise(3800,0,0.018,1.5);noise(1400,0.045,0.03,1.3);tone(620,0,0.045,0.12,240);return}
if(k=="snap"){noise(5200,0,0.03,1.8);noise(2100,0.012,0.05,1.6);tone(2400,0,0.09,0.1,700);[3100,4350].forEach(f=>tone(f,0.02,0.35,0.04));noise(6000,0.11,0.015,0.8);return}
if(k=="thud"){tone(110,0,0.22,0.35,45);noise(320,0,0.12,1.1);return}
if(k=="open"){if(!verb){verb=ac.createConvolver();const n=ac.sampleRate*1.4|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}verb.buffer=ir;const vg=ac.createGain();vg.gain.value=.55;verb.connect(vg).connect(ac.destination)}for(const bus of[null,verb]){out=bus;openSound()}out=null;return}if(!ac)ac=new AudioContext();if(ac.state!="running")ac.resume();
if(k=="coin")return cash();if(k=="win")return winSound();if(k=="salute")return salute();if(k=="riser")return riser();if(k=="mega")return megaHit();if(s.pack=="slot")return slot(k);if(s.pack=="modern")return modern(k);
const note=(f,at,len,vol=0.13)=>{if(s.pack=="drop")tone(f*2.4,at,len,vol,f*1.2);else if(s.pack=="soft"){tone(f,at,len*1.6,vol,0,"triangle");tone(f*2,at,len,vol/5)}else tone(f*0.6,at,len,vol,f*1.5)};
if(k=="tick")note(420,0,0.05,0.09);
else if(k=="tap")note(360,0,0.1);
else if(k=="win")[392,494,587,784,988].forEach((f,i)=>note(f,i*0.09,0.35));
else if(k=="coin")[988,1319,1175,1568,1760].forEach((f,i)=>note(f,i*0.065,0.16,0.08));
else[330,262,196].forEach((f,i)=>note(f,i*0.15,0.28))}
function loadEgg(){if(eggBuf!==undefined)return;eggBuf=null;if(!ac)ac=new AudioContext();fetch("egg.mp3").then(r=>r.arrayBuffer()).then(d=>ac.decodeAudioData(d,x=>eggBuf=x)).catch(()=>eggBuf=undefined)}
function hush(){if(!voice)return;const t=ac.currentTime;voiceGain.gain.cancelScheduledValues(t);voiceGain.gain.setValueAtTime(voiceGain.gain.value,t);voiceGain.gain.linearRampToValueAtTime(0.0001,t+.7);voice.stop(t+.75);voice=null}
function say2(){if(!eggBuf||s.pack=="off")return;voice=ac.createBufferSource();voiceGain=ac.createGain();voice.buffer=eggBuf;voice.connect(voiceGain).connect(ac.destination);voice.start()}

// звуки из записи: ключ, щелчок прокрутки, выпадение
const recRaw={},recBuf={},recOn={};
for(const [n,file] of[["key","snd_key.mp3"],["tick","snd_tick.wav"],["latch","snd_latch.wav"],["open","snd_open.wav"],["drop","snd_drop.mp3"]])recRaw[n]=fetch(file).then(r=>r.ok?r.arrayBuffer():Promise.reject()).catch(()=>null);
const recLoad=n=>recBuf[n]=recBuf[n]||recRaw[n].then(a=>new Promise((ok,no)=>ac.decodeAudioData(a,ok,no))).then(b=>recBuf[n].ready=b);
function recStart(b,rate=1,from=0){const src=ac.createBufferSource();src.buffer=b;src.playbackRate.value=rate;src.connect(ac.destination);src.start(0,from);return src}
function recStop(n){const o=recOn[n];delete recOn[n];if(o&&o.src)try{o.src.stop()}catch(e){}}
function recSound(n,rate=1){if(s.pack=="off"||!ac)return false;if(ac.state!="running")ac.resume();recStop(n);const me=recOn[n]={},t0=performance.now();
recLoad(n).then(b=>{const late=(performance.now()-t0)/1000;if(recOn[n]===me&&late<.5)me.src=recStart(b,rate,late*rate)}).catch(()=>delete recBuf[n]);return true}
// щелчок на каждую карточку; пока файл не загружен, играет щелчок из набора
function reelTick(){if(s.spinSnd!="game"&&s.pack!="off"&&ac){const p=recLoad("tick");p.catch(()=>{});if(p.ready){if(ac.state!="running")ac.resume();return recStart(p.ready,.96+Math.random()*.08)}}play("tick")}

// тихая атмосфера склада, пока на экране открыт кейс
let amb;
function ambStart(){const sr=ac.sampleRate,len=sr*6,fade=sr/2|0,buf=ac.createBuffer(1,len,sr),d=buf.getChannelData(0),raw=new Float32Array(len+fade);let v=0;
for(let i=0;i<raw.length;i++){v=(v+(Math.random()*2-1)*.02)/1.01;raw[i]=v*.12}
for(let i=0;i<len;i++){const t=i/sr,m=i<fade?i/fade:1,wave=f=>Math.sin(2*Math.PI*f*t);d[i]=raw[i]*m+(i<fade?raw[len+i]*(1-m):0)+.007*wave(55)+.005*wave(82.5)+.0025*(wave(220)+wave(330.5))*(.6+.4*wave(1/6))}
const src=ac.createBufferSource();amb=ac.createGain();amb.gain.value=0;src.buffer=buf;src.loop=true;src.connect(amb).connect(ac.destination);src.start()}
setInterval(()=>{if(typeof s=="undefined"||!ac)return;const on=s.amb!="off"&&s.pack!="off"&&!document.hidden&&!!document.querySelector("#stage");if(on&&!amb)ambStart();if(amb)amb.gain.setTargetAtTime(on?1:0,ac.currentTime,.4)},400);
