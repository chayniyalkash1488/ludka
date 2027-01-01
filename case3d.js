let lockZ=1.1;

function build(name,price=0){const n=hash(name),[,hue,sat,emo]=theme(name);
const g=new THREE.Group(),lid=new THREE.Group(),lock=new THREE.Group();let host=g;
const std=(c,m,r,map)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,map:map||null}),col=(u,a,l)=>new THREE.Color(`hsl(${u%360},${a}%,${l}%)`);
const paint=std(col(hue,sat*.3,19),0.6,0.45),deep=std(col(hue,sat*.2,10),0.6,0.55),accent=std(col(hue,sat,50),0.45,0.35),metal=std(col(hue,8,55),0.9,0.3),dark=std(0x121316,0.6,0.5);
const S=r=>new THREE.SphereGeometry(r,24,16),N=(r,a)=>new THREE.ConeGeometry(r,a,20),M=(u,l)=>std(col(u,l<10||l>90?0:65,l),0.15,0.5);
const put=(geo,m,x=0,y=0,z=0,rz=0,rx=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);host.add(o);return o},B=(a,b,c)=>new THREE.BoxGeometry(a,b,c),C=(a,b,c,d=32)=>new THREE.CylinderGeometry(a,b,c,d),T=(r,t)=>new THREE.TorusGeometry(r,t,12,32),H=Math.PI/2;
const slab=(w,t,d,r=0.16)=>{const s=new THREE.Shape(),x=w/2-.05,z=d/2-.05;s.moveTo(-x+r,-z);s.lineTo(x-r,-z);s.lineTo(x,-z+r);s.lineTo(x,z-r);s.lineTo(x-r,z);s.lineTo(-x+r,z);s.lineTo(-x,z-r);s.lineTo(-x,-z+r);s.lineTo(-x+r,-z);
const e=new THREE.ExtrudeGeometry(s,{depth:t-.1,bevelSize:.05,bevelThickness:.05,bevelSegments:1});e.rotateX(-H);e.translate(0,-(t-.1)/2,0);return e};
put(slab(3,.14,1.8),paint,0,-.86);for(const z of[-.86,.86])put(B(2.96,1.1,.1),paint,0,-.32,z);for(const x of[-1.45,1.45])put(B(.1,1.1,1.72),paint,x,-.32);const grain=document.createElement("canvas");grain.width=grain.height=128;const gx=grain.getContext("2d");gx.fillStyle="#ddd";gx.fillRect(0,0,128,128);for(let i=0;i<2600;i++){gx.fillStyle=Math.random()<.6?"#0004":"#fff6";gx.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)}
const speck=new THREE.CanvasTexture(grain);speck.wrapS=speck.wrapT=THREE.RepeatWrapping;speck.repeat.set(3,2);
const foam=new THREE.MeshStandardMaterial({map:speck,vertexColors:true,roughness:1,metalness:0,emissive:new THREE.Color(tier(price)),emissiveIntensity:0}),egg=(w,d,depth=.11)=>{const e=new THREE.PlaneGeometry(w,d,Math.ceil(w*34),Math.ceil(d*34)),p=e.attributes.position,col=[];for(let i=0;i<p.count;i++){const q=(Math.sin(p.getX(i)*17.5)*Math.sin(p.getY(i)*17.5)+1)/2,v=.07+q*q*.3;p.setZ(i,depth*Math.pow(q,1.3));col.push(v,v,v*1.08)}e.setAttribute("color",new THREE.Float32BufferAttribute(col,3));e.computeVertexNormals();return e},wall=(w,d,x,y,z,turn,depth)=>{const o=put(egg(w,d,depth),foam,x,y,z);o.rotation.y=turn};
if(price){for(const [z,turn] of[[.805,Math.PI],[-.805,0]])wall(2.8,1,0,-.29,z,turn,.07);for(const x of[-1.395,1.395])wall(1.6,1,x,-.29,0,x<0?H:-H,.07)}
if(price)put(egg(2.8,1.62),foam,0,-.79,0,0,-H);const beam=new THREE.MeshBasicMaterial({color:tier(price),transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});put(slab(3.1,.14,1.9),deep,0,-.9);for(const z of[-.89,.89])put(B(3.08,.12,.12),dark,0,.24,z);for(const x of[-1.49,1.49])put(B(.12,.12,1.68),dark,x,.24);
for(const x of[-1.25,-.85,.85,1.25]){put(slab(.16,.95,.1,.03),deep,x,-.37,.92);put(slab(.16,.95,.1,.03),deep,x,-.37,-.92)}
const panel=(w,hh,top)=>{const cv=document.createElement("canvas");cv.width=w;cv.height=hh;const x=cv.getContext("2d"),c=(l,a=1,s=sat)=>`hsla(${hue},${s}%,${l}%,${a})`;
const gun=(u,v,k,fill,edge)=>{x.save();x.translate(u,v);x.scale(k,k);x.translate(-24,-13.5);const p=new Path2D("M1 9.5L11.5 8.2V12.3L8.5 12.8L2 16.5ZM12 8H27V12H12ZM13.5 7.4Q15 5.6 25 6.2V7.4ZM25.5 4.8H27.5V7.4H25.5ZM15 12.6H19L17.3 18.5L13.8 17.8ZM22.3 12.6H27.2Q27.8 17.5 33 20.3L29.8 23.5Q23.5 19.5 22.3 12.6ZM27.6 8.6H35.5V11.8H27.6ZM27.6 6.2H35V7.9H27.6ZM35.8 8.8H47V10.3H35.8ZM42.3 8.8L43.2 4.8H44.6L45 8.8Z");if(edge){x.strokeStyle=edge;x.lineWidth=1.6;x.stroke(p)}x.fillStyle=fill;x.fill(p);x.restore()};
const hazard=(u,width)=>{x.save();x.beginPath();x.rect(u,0,width,hh);x.clip();x.fillStyle=c(52);x.fillRect(u,0,width,hh);x.fillStyle="#0e0f12";for(let k=-hh;k<width+hh;k+=26){x.beginPath();x.moveTo(u+k,hh);x.lineTo(u+k+13,hh);x.lineTo(u+k+13+hh,0);x.lineTo(u+k+hh,0);x.fill()}x.restore()};
x.textAlign="center";x.textBaseline="middle";x.fillStyle=c(11,1,sat*.3);x.fillRect(0,0,w,hh);
if(top==2){x.fillStyle=c(48);x.fillRect(0,hh*.62,w,hh*.14);x.fillStyle="#e9e9e9";x.font=`800 ${hh*.34}px sans-serif`;x.fillText("◆  DROP WEAPON CASE  ◆",w/2,hh*.34)}
else if(top){const g=x.createRadialGradient(w/2,hh/2,10,w/2,hh/2,w*.6);g.addColorStop(0,c(58));g.addColorStop(1,c(9));x.fillStyle=g;x.fillRect(0,0,w,hh);
x.fillStyle=c(75,.14);for(let k=0;k<14;k++){const u=(k*97+n)%w,v=(k*53+n)%hh,r=20+(k*31+n)%60;x.beginPath();x.moveTo(u,v-r);x.lineTo(u+r*1.6,v);x.lineTo(u-r*.4,v+r*.5);x.fill()}
gun(w/2,hh*.45,w/58,"#0d0e11",c(82));x.font=hh*.24+"px serif";x.fillText(emo,w*.84,hh*.22);x.fillStyle="#000c";x.fillRect(0,hh*.76,w,hh*.24);x.fillStyle="#fff";let f=40;do x.font=`800 ${f--}px sans-serif`;while(f>14&&x.measureText(name.toUpperCase()).width>w-40);x.fillText(name.toUpperCase(),w/2,hh*.885)}
else{hazard(0,64);hazard(w-64,64);gun(w/2,hh/2,w/62,c(32,.55));x.fillStyle="#08090bd9";x.fillRect(110,44,w-220,hh-88);x.fillStyle=c(55);x.fillRect(110,44,w-220,6);x.fillRect(110,hh-50,w-220,6);x.fillStyle="#fff";let f=40;do x.font=`800 ${f--}px sans-serif`;while(f>14&&x.measureText(name.toUpperCase()).width>w-250);x.fillText(name.toUpperCase(),w/2,hh/2)}
x.strokeStyle="#ffffff2e";x.lineWidth=1;for(let k=0;k<50;k++){const a=(k*131+n)%w,b=(k*71)%hh;x.beginPath();x.moveTo(a,b);x.lineTo(a+k%9*2,b+k%4);x.stroke()}
x.strokeStyle=c(45);x.lineWidth=4;x.strokeRect(2,2,w-4,hh-4);return std(0xffffff,0.25,0.5,new THREE.CanvasTexture(cv))};
put(new THREE.PlaneGeometry(2.7,.9),panel(512,170),0,-.45,.985);
lid.position.set(0,.3,-.9);host=lid;put(slab(3.04,.1,1.84),paint,0,.45,.9);for(const z of[.04,1.76])put(B(2.96,.42,.1),paint,0,.21,z);for(const x of[-1.47,1.47])put(B(.1,.42,1.72),paint,x,.21,.9);if(price){put(egg(2.82,1.62),foam,0,.4,.9,0,H);for(const [z,turn] of[[1.705,Math.PI],[.095,0]])wall(2.82,.4,0,.2,z,turn,.05);for(const x of[-1.415,1.415])wall(1.6,.4,x,.2,.9,x<0?H:-H,.05)}put(new THREE.PlaneGeometry(2.4,1.3),panel(480,260,1),0,.515,.9,0,-H);put(new THREE.PlaneGeometry(2.7,.34),panel(512,64,2),0,.27,1.825);
for(const x of[-1.45,1.45])put(slab(.2,.1,1.92,.04),deep,x,.47,.9);
for(const x of[-.95,.95]){put(C(.085,.085,.2),metal,x,0,-.05,H);put(B(.2,.22,.04),metal,x,.11,-.05);host=g;for(const e of[-.21,.21])put(C(.085,.085,.2),metal,x+e,.3,-.95,H);put(B(.62,.24,.04),metal,x,.17,-.95);put(C(.03,.03,.68),dark,x,.3,-.95,H);host=lid}
put(B(.18,.4,.035),metal,0,-.11,1.9);put(B(.24,.07,.05),dark,0,.09,1.89);for(const x of[-.06,.06])put(S(.018),dark,x,-.27,1.92);
host=g;const latches=[-.95,.95].map(x=>{put(B(.36,.2,.1),dark,x,-.08,.98);const q=new THREE.Group();q.position.set(x,0,1.04);g.add(q);host=q;put(B(.26,.44,.06),metal,0,.22);put(B(.3,.09,.16),metal,0,.45,-.04);put(B(.14,.14,.09),dark,0,.14,.01);host=g;return q});for(const x of[-1.45,1.45])for(const z of[-.86,.86])put(slab(.24,.26,.24,.05),metal,x,-.82,z);
const brass=std(0x8f7640,0.6,0.42),chrome=std(0x99a0a9,0.7,0.35);brass.emissive.set(0x171004);chrome.emissive.set(0x101216);
host=g;const staple=put(new THREE.TorusGeometry(.06,.019,10,28),metal,0,.12,1.06);staple.rotation.y=H;
lock.position.set(0,.09,lockZ);lock.scale.setScalar(.78);host=lock;put(slab(.32,.24,.13,.06),brass,0,-.27);for(const y of[-.18,-.36])put(B(.33,.022,.135),metal,0,y);
put(C(.055,.055,.02),chrome,0,-.26,.07,0,H);put(C(.018,.018,.02),dark,0,-.25,.083,0,H);put(B(.016,.05,.012),dark,0,-.285,.083);
for(const x of[-.12,.12])for(const y of[-.215,-.325])put(S(.015),chrome,x,y,.068);for(const x of[-.1,.1])put(C(.035,.035,.03),chrome,x,-.15);
const arcs=[1,-1].map(side=>{const q=new THREE.Group();q.position.set(0,.012,lockZ);q.scale.setScalar(.78);g.add(q);host=q;put(new THREE.TorusGeometry(.1,.028,12,20,H),chrome,0,0,0,side>0?0:H);put(C(.028,.028,.15),chrome,side*.1,-.075);return q});
host=lid;for(const x of[-1.33,1.33]){put(slab(.13,.1,1.5,.04),deep,x,.53,.9);put(B(.035,.02,1.2),accent,x,.59,.9)}
for(const x of[-1.44,1.44])for(const z of[.1,1.7]){put(slab(.3,.56,.3,.09),deep,x,.25,z);put(C(.035,.035,.03,12),metal,x,.25,z+(z>1?.15:-.15),0,H)}put(B(2.5,.035,.02),accent,0,.03,1.83);
host=g;for(const x of[-1.43,1.43])for(const z of[-.82,.82]){put(slab(.26,1.14,.26,.08),deep,x,-.35,z);for(const y of[-.62,-.08])put(C(.035,.035,.03,12),metal,x,y,z+(z>0?.13:-.13),0,H)}put(B(2.5,.04,.03),accent,0,-.93,.95);
g.add(lid,lock);
if(luxury.some(x=>x[0]==name)){paint.color.set(0xd9a93c);paint.emissive.set(0x3d2803);deep.color.set(0xa87a1c);deep.emissive.set(0x241700);for(const q of[paint,deep]){q.metalness=.55;q.roughness=.28}metal.color.set(0xffe39a);metal.emissive.set(0x4a3500);
const jewel=(c,e)=>new THREE.MeshStandardMaterial({color:c,emissive:e,metalness:.35,roughness:.06,flatShading:true}),pearl=new THREE.MeshStandardMaterial({color:0xfff6ee,emissive:0x55504c,metalness:.25,roughness:.18}),diamond=jewel(0xeaf8ff,0x5d7f96),emerald=jewel(0x14d67c,0x04502c);
const stone=(mat,size,x,y,z,flat)=>{const o=put(new THREE.OctahedronGeometry(size,mat===diamond?1:0),mat,x,y,z);o.scale.set(1,flat?.55:1.25,flat?1:.55);if(!flat)put(new THREE.TorusGeometry(size*1.08,size*.2,8,24),metal,x,y,z-.01).scale.set(1,1.2,1);return o},beads=(n,x0,x1,y,z)=>{for(let i=0;i<n;i++)put(S(.05),pearl,x0+(x1-x0)*i/(n-1),y,z)};
host=g;beads(19,-1.35,1.35,-.86,.99);beads(19,-1.35,1.35,.17,.97);for(const x of[-1.2,1.2]){stone(emerald,.14,x,-.45,1.02);for(let i=0;i<8;i++)put(new THREE.OctahedronGeometry(.04,1),diamond,x+Math.cos(i*.785)*.2,-.45+Math.sin(i*.785)*.23,1.01)}for(const x of[-.55,.55])stone(diamond,.07,x,-.07,1.01);
host=lid;beads(19,-1.35,1.35,.47,1.83);beads(19,-1.35,1.35,.07,1.83);for(const x of[-.55,.55])stone(emerald,.1,x,.27,1.86);for(const x of[-1.22,1.22])stone(diamond,.09,x,.27,1.86);
stone(emerald,.24,0,.54,.9,true);for(let i=0;i<12;i++)stone(diamond,.065,Math.cos(i*.5236)*.42,.53,.9+Math.sin(i*.5236)*.34,true);for(const x of[-1,1])for(const z of[.35,1.45]){stone(diamond,.13,x,.53,z,true)}beads(17,-1.25,1.25,.52,.14);beads(17,-1.25,1.25,.52,1.66);host=g}
return{g,lid,lock,foam,hue,arcs,latches,beam,color:tier(price)}}
function lights(scene,hue){scene.add(new THREE.HemisphereLight(0xffffff,0x222233,.85));const sun=new THREE.DirectionalLight(0xfff0dd,1);sun.position.set(3,5,4);scene.add(sun);const rim=new THREE.PointLight(new THREE.Color(`hsl(${hue},90%,60%)`),1.5,20);rim.position.set(-4,1,-1);scene.add(rim)}
function render(name){if(done3[name])return done3[name];
if(!gl){gl=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});gl.setSize(340,300)}
const scene=new THREE.Scene(),b=build(name);b.g.rotation.set(.12,-.5,0);b.g.position.y=.1;scene.add(b.g);lights(scene,b.hue);
const cam=new THREE.PerspectiveCamera(32,340/300,.1,50);cam.position.set(0,1.9,7.2);cam.lookAt(0,0,0);gl.render(scene,cam);
return done3[name]=gl.domElement.toDataURL()}
function theme(name){if(luxury.some(x=>x[0]==name))return["vault",45,75,"💎"];return themes[name]||(name.startsWith("Фарм")?["vault",{"Тайное":0,"Засекреченное":305,"Запрещённое":265,"Ножи":45}[name.slice(5)]??45,65,"💎"]:/Knife|Karambit|Bayonet|Daggers|Ножи/.test(name)?["vault",45,45,"🔪"]:/Gloves|Wraps|Перчатки/.test(name)?["hangar",18,45,"🧤"]:["hangar",210,22,"🎯"])}
function backdrop(name){if(bg[name])return bg[name];const [kind,hue]=theme(name),cv=document.createElement("canvas"),W=720,H=660;cv.width=W;cv.height=H;const x=cv.getContext("2d"),grad=(y0,y1,a,b,y,hh)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,y,W,hh)};
grad(0,360,`hsl(${hue},50%,6%)`,`hsl(${hue},55%,30%)`,0,360);
const R=(i,m)=>(Math.sin(i*91.7+m)*43758.5%1+1)%1;const seed=hash(name),P=(col,pts)=>{x.fillStyle=col;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.fill()},O=(col,a,b,r)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()},Q=(col,a,b,w,hh)=>{x.fillStyle=col;x.fillRect(a,b,w,hh)},L=(l,al=1)=>`hsla(${hue},55%,${l}%,${al})`;
for(let i=0;i<90;i++)O(`hsla(${hue+R(i,1)*60},90%,75%,${R(i,2)*.3})`,R(i,3)*W,R(i,4)*340,R(i,5)*(i<12?20:2.5)+.5);
const sx=110+seed%500;
if(kind=="forest")for(const [num,l,s] of[[18,17,.7],[12,9,1],[7,4,1.4]])for(let i=0;i<num;i++){const u=(i+R(i,l))*W/num,t=(130+R(i,s*9)*110)*s;for(let k=0;k<4;k++)P(L(l),[[u,385-t+k*t*.17],[u-t*(.11+k*.05),385-t*.55+k*t*.17],[u+t*(.11+k*.05),385-t*.55+k*t*.17]]);Q(L(l),u-4,370-t*.1,8,30)}
else if(kind=="snow"||kind=="desert"){O(kind=="snow"?"#dff2ff":"#ffd27a",sx,120,46);for(const [l,y] of[[30,120],[18,190],[10,270]]){const pts=[[0,390]];for(let i=0;i<=8;i++)pts.push([i*90,y+(kind=="snow"?(i%2?0:90):40+Math.sin(i+y)*40)+R(i,y)*40]);pts.push([W,390]);P(L(l),pts)}}
else if(kind=="ocean"){for(let i=0;i<6;i++)P("#bff2ff12",[[i*130+20,0],[i*130+60,0],[i*130-40,390],[i*130-150,390]]);for(let k=0;k<4;k++){const pts=[[0,400]];for(let u=0;u<=W;u+=30)pts.push([u,250+k*38+Math.sin(u/60+k*2)*16]);pts.push([W,400]);P(L(30-k*6,.6),pts)}}
else if(kind=="lava"){O("#ff7a1a55",360,190,90);P(L(8),[[40,390],[290,170],[430,170],[690,390]]);P("#ff8a1f",[[290,170],[430,170],[400,195],[385,300],[365,200],[330,270],[320,190]]);for(let i=0;i<80;i++)O(`rgba(255,${90+R(i,8)*150},30,.8)`,R(i,6)*W,R(i,7)*360,R(i,8)*3+1)}
else if(kind=="dojo"){O("#ff5a5acc",360,190,120);for(const u of[120,560]){Q(L(9),u,120,24,270);Q(L(9),u+50,150,18,240)}Q(L(9),70,110,580,24);Q(L(9),95,160,530,14);for(let i=0;i<70;i++){x.fillStyle="#ffb7cdbb";x.beginPath();x.ellipse(R(i,6)*W,R(i,7)*370,6,3,R(i,8)*6,0,7);x.fill()}}
else if(kind=="city")for(let i=0;i<14;i++){const u=i*54-10,t=90+R(i,seed%97)*240;Q(L(7+i%3*4),u,390-t,50,t);for(let y=400-t;y<370;y+=18)for(let k=0;k<3;k++)if(R(i*y+k,3)>.55)Q(`hsl(${hue+(i%2)*80},95%,65%)`,u+8+k*13,y,6,9)}
else if(kind=="temple"){P(L(14),[[60,120],[360,30],[660,120]]);Q(L(18),60,120,600,26);for(let i=0;i<7;i++){const u=80+i*92;Q(L(20),u,146,34,244);Q(L(30),u+5,146,6,244);Q(L(24),u-8,370,50,20)}}
else if(kind=="vault"){for(const [r,l] of[[180,12],[160,24],[130,15],[60,30],[30,10]])O(L(l),360,200,r);for(let i=0;i<8;i++){const t=i*.785+seed;O(L(45),360+Math.cos(t)*145,200+Math.sin(t)*145,9)}x.strokeStyle=L(40);x.lineWidth=12;for(let i=0;i<3;i++){const t=i*1.047;x.beginPath();x.moveTo(360+Math.cos(t)*90,200+Math.sin(t)*90);x.lineTo(360-Math.cos(t)*90,200-Math.sin(t)*90);x.stroke()}}
else if(kind=="space"){O(L(32),sx,150,80);O(L(20),sx+26,170,58);x.strokeStyle=L(65,.7);x.lineWidth=8;x.beginPath();x.ellipse(sx,150,140,30,-.3,0,7);x.stroke();for(let i=0;i<150;i++)O("#fffa",R(i,11)*W,R(i,12)*360,R(i,13)*1.6)}
else if(kind=="grave"){O("#d8e8d0cc",sx,110,50);for(let i=0;i<9;i++){const u=i*85+R(i,3)*30,t=50+R(i,4)*70;Q(L(8),u,390-t,44,t);O(L(8),u+22,390-t,22)}for(let i=0;i<20;i++)O("#cfe0ff14",R(i,6)*W,340+R(i,7)*50,30+R(i,8)*40)}
else{for(let y=130;y<390;y+=85){Q(L(20),0,y,W,8);for(let i=0;i<9;i++){const u=i*84+R(i,y)*20,t=30+R(i*y,2)*45;Q(L(9+R(i,y+1)*14),u,y-t,62,t);Q("#0006",u+8,y-t/2-3,46,6)}}for(const u of[180,540]){P("#fff2c012",[[u-14,40],[u+14,40],[u+130,390],[u-130,390]]);O("#ffefc0",u,40,12)}}
x.textAlign="center";
const [a,b,c]=floors[kind];grad(365,H,`hsl(${a},${b}%,${c*1.3}%)`,`hsl(${a},${b}%,${c*.4}%)`,365,H-365);
x.strokeStyle=kind=="lava"?"#ff6a1a99":kind=="city"?`hsla(${hue},90%,60%,.5)`:"#0004";x.lineWidth=3;
if(["dojo","city","temple","hangar","vault","space"].includes(kind)){for(let i=-8;i<=8;i++){x.beginPath();x.moveTo(W/2+i*40,365);x.lineTo(W/2+i*170,H);x.stroke()}for(let y=380,d=14;y<H;y+=d,d*=1.35){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}}
else for(let i=0;i<700;i++){const u=R(i,9)*W,q=R(i,10),v=368+q*(H-368),r=1+q*5;x.fillStyle=i%2?"#0003":"#fff2";x.beginPath();x.ellipse(u,v,r*(kind=="ocean"||kind=="desert"?5:1.5),r*.5,0,0,7);x.fill();if(kind=="lava"&&i%18==0){x.beginPath();x.moveTo(u,v);x.lineTo(u+r*9,v+r*2);x.lineTo(u+r*13,v-r);x.stroke()}}
const v=x.createRadialGradient(W/2,H*.6,120,W/2,H/2,520);v.addColorStop(0,"#0000");v.addColorStop(1,"#000c");x.fillStyle=v;x.fillRect(0,0,W,H);return bg[name]=cv.toDataURL("image/jpeg",.7)}
function stage(c,drop){const name=c.name||c[0],box=$("#stage");if(!box||!window.THREE)return;
if(!live){live=new THREE.WebGLRenderer({alpha:true,antialias:true});live.setPixelRatio(Math.min(2,devicePixelRatio))}
box.append(live.domElement);live.setSize(box.clientWidth,box.clientHeight,false);box.style.backgroundImage=`url(${backdrop(name)})`;
const scene=new THREE.Scene(),b=build(name,cost(list(c)));scene.add(b.g);
scene.add(new THREE.HemisphereLight(0xdde6ff,0x1a1420,.65));const sun=new THREE.DirectionalLight(0xffe6c8,.75);sun.position.set(3,5,4);scene.add(sun);const rim=new THREE.PointLight(new THREE.Color(`hsl(${b.hue},80%,55%)`),.8,14);rim.position.set(-3.5,1.5,-1.5);scene.add(rim);
const sc=document.createElement("canvas");sc.width=sc.height=64;const sx=sc.getContext("2d"),sg=sx.createRadialGradient(32,32,4,32,32,32);sg.addColorStop(0,"#000d");sg.addColorStop(1,"#0000");sx.fillStyle=sg;sx.fillRect(0,0,64,64);
const shade=new THREE.Mesh(new THREE.PlaneGeometry(4.8,3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),transparent:true,depthWrite:false}));shade.rotation.x=-Math.PI/2;shade.position.y=-.97;scene.add(shade);
const glow=new THREE.PointLight(new THREE.Color(b.color),0,7);glow.position.set(0,-.65,.1);scene.add(glow);
const cam=new THREE.PerspectiveCamera(34,box.clientWidth/box.clientHeight,.1,50);cam.position.set(0,2.3,8);cam.lookAt(0,.25,0);
const halo=document.createElement("canvas");halo.width=halo.height=128;const hx=halo.getContext("2d"),px=hx.createImageData(128,128),tint=new THREE.Color(b.color);
const soft0=s.glow=="old";for(let y=0;y<128;y++)for(let x=0;x<128;x++){if(soft0){const u=(x-63.5)/63.5,v=(127-y)/127,f=Math.exp(-((u/(.6+v*.3))**2)*2.2)*Math.exp(-v*v*2.4)*(1-v*v)*(1-u*u),white=f**3*.5;px.data.set([(tint.r+(1-tint.r)*white)*255,(tint.g+(1-tint.g)*white)*255,(tint.b+(1-tint.b)*white)*255,f*255],(y*128+x)*4);continue}const u=Math.abs(x-63.5)/63.5,v=(127-y)/127,edge=Math.max(0,Math.min(1,(.58+v*.42-u)/(.22+v*.2))),f=edge*edge*(3-2*edge)*Math.pow(1-v,1.5),white=f**4*.45,k=(y*128+x)*4;
px.data.set([(tint.r+(1-tint.r)*white)*255,(tint.g+(1-tint.g)*white)*255,(tint.b+(1-tint.b)*white)*255,f*255+Math.random()*2-1],k)}hx.putImageData(px,0,0);
const rising=new THREE.PlaneGeometry(s.glow=="old"?2.8:4.2,s.glow=="old"?2.4:2.8);rising.translate(0,s.glow=="old"?1.2:1.4,0);const shine=new THREE.Mesh(rising,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(halo),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));shine.position.set(0,-.25,.15);b.g.add(shine);
const sp=Array.from({length:36},()=>[Math.random()*4-2,Math.random()*3-.5,Math.random()*2]),sparkGeo=new THREE.BufferGeometry();sparkGeo.setAttribute("position",new THREE.Float32BufferAttribute(sp.flat(),3));const sparks=new THREE.Points(sparkGeo,new THREE.PointsMaterial({color:0xffd27a,size:.07,transparent:true}));sparks.visible=false;b.g.add(sparks);
const dot=document.createElement("canvas");dot.width=dot.height=64;const dx=dot.getContext("2d"),dg=dx.createRadialGradient(32,32,0,32,32,32);dg.addColorStop(0,"#ffff");dg.addColorStop(.4,"#fff5");dg.addColorStop(1,"#fff0");dx.fillStyle=dg;dx.fillRect(0,0,64,64);const soft3=new THREE.CanvasTexture(dot);
const mist=[[130,1.25,.17],[90,.08,1]].map(([count,size,alpha])=>{const at=[];for(let i=0;i<count;i++){const up=Math.random()**(size>1?2:1);at.push((Math.random()-.5)*(2.1-(size>1?.5:0)),-.35+up*(size>1?1.4:1.7),(Math.random()-.5)*1.1)}const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(at,3));const pts=new THREE.Points(geo,new THREE.PointsMaterial({map:soft3,color:b.color,size,opacity:0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pts.userData.alpha=alpha;b.g.add(pts);return pts});
shine.visible=s.glow=="old";
const me=act={t0:0},born=drop?performance.now():-1e6;let landed=!drop;const cv=live.domElement;me.yaw=0;me.v=0;me.drag=null;cv.style.touchAction="pan-y";
cv.onpointerdown=e=>{me.drag=e.clientX;me.v=0;cv.setPointerCapture(e.pointerId)};cv.onpointerup=cv.onpointercancel=()=>me.drag=null;
cv.onpointermove=e=>{if(me.drag==null||(me.t0&&performance.now()<me.t0+me.len))return;const d=(e.clientX-me.drag)*.012;me.yaw+=d;me.v=d;me.drag=e.clientX};
const frame=now=>{if(act!=me||!live.domElement.isConnected)return;const age=(now-born)/1000;
const t=me.t0?Math.min(1,(now-me.t0)/me.len):0,part=(a,z)=>Math.max(0,Math.min(1,(t-a)/(z-a)));
let y=age<.42?4.5*(1-(age/.42)**2):age<.62?Math.sin((age-.42)/.2*Math.PI)*.14:0;
if(!landed&&age>=.42){landed=true;play("thud")}
const rise=part(.12,.42),open=part(.74,1),squash=Math.sin(part(0,.14)*Math.PI)*.07+(age>.4&&age<.55?Math.sin((age-.4)/.15*Math.PI)*.06:0);
if(rise)y+=back3(rise)*.6;b.g.position.y=y+(t?0:Math.sin(now/800)*.015);b.g.scale.set(1+squash*.6,1-squash,1+squash*.6);
if(t>0&&t<1){me.yaw*=.85;me.v=0}else if(me.drag==null){me.yaw+=me.v;me.v*=.94}b.g.rotation.y=-.4*(1-rise)+me.yaw+(t?0:Math.sin(now/1500)*.08);b.g.rotation.z=Math.sin(t*90)*.07*Math.sin(part(.4,.55)*Math.PI);
const say=(key,k)=>{if(!me[key]){me[key]=1;if(!rush)play(k)}};
me.key=!!b.key;const strain=me.key?0:part(.44,.52),br=part(.52,.74);
if(me.key&&b.key){const inOut=v=>v<.5?4*v*v*v:1-(-2*v+2)**3/2,back=v=>1+2.7*(v-1)**3+1.7*(v-1)**2,go=part(.12,.26),turn=part(.27,.34);
b.key.key.visible=go>0;b.key.spin.position.y=-.45*(1-go)**3+.095*inOut(part(.22,.27));b.key.spin.rotation.y=(inOut(turn)-.5)*Math.PI/2;if(part(.22,.27)>0)say("sIn","keyin");if(turn>0)say("sTurn","keyturn");if(part(.35,.41)>0)say("sPop","unlock");if(part(.43,.52)>0)say("sSwing","swing");if(part(.54,.63)>0)say("sOff","unhook");
// 1) корпус отщёлкивается вниз 2) разворачивается 3) открытая дужка по дуге выходит из отверстия
b.turner.position.copy(b.pivot).addScaledVector(b.axis,-.055*back(part(.35,.41)));b.turner.quaternion.setFromAxisAngle(b.axis,Math.PI*.9*back(part(.41,.52)));
const up=inOut(part(.52,.58)),out=inOut(part(.56,.63));me.lift=new THREE.Vector3(.04*out,.11*up-.02*out,.17*out);me.tilt=-.45*out}
if(me.key?t>=.63:br){if(!me.key)say("snap","snap");
if(!me.sim){const V=(x,y,z)=>new THREE.Vector3(x,y,z),R=(a,z)=>a+Math.random()*(z-a),side=()=>Math.random()<.5?-1:1;b.g.updateMatrixWorld(true);
const body=(o,c,half,v,w)=>{scene.attach(o);return{o,c,half,v,w,p:c.clone().applyQuaternion(o.quaternion).add(o.position),hits:0}};
if(me.key&&b.shell){b.lock.position.copy(b.lockAt).add(me.lift);b.lock.rotation.set(me.tilt,0,0);b.g.updateMatrixWorld(true);const center=b.lockBox.c.clone().sub(b.pivot).applyQuaternion(b.turner.quaternion).add(b.turner.position);me.sim=[body(b.lock,center,b.lockBox.half,V(R(.08,.2),.15,R(.35,.55)),V(R(-2.5,-1.5),R(-.6,.6),R(-1.5,-.5)))]}
else{const boxes=b.arcBox||[{c:V(.055,.023,0),half:V(.047,.07,.023)},{c:V(-.055,.023,0),half:V(.047,.07,.023)}];
me.sim=[body(b.lock,b.lockBox?b.lockBox.c:V(0,-.21,0),b.lockBox?b.lockBox.half:V(.125,.094,.05),V(R(.1,.7),R(.1,.6),R(.3,.9)),V(R(-7,7),R(-5,5),R(-9,9))),
...b.arcs.map((o,n)=>body(o,boxes[n].c,boxes[n].half,V((n?1:-1)*R(.4,1.6),R(.8,2.6),R(.3,1.6)),V(R(-18,18),R(-18,18),side()*R(6,20))))]}me.last=now}
const dt=Math.min(.033,(now-me.last)/1000)/3;me.last=now;
for(let step=0;step<3;step++)me.sim.forEach((q,n)=>{const {o,p,v,w,half}=q;v.y-=11*dt;p.addScaledVector(v,dt);
const spin=w.length();if(spin>.01)o.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(w.clone().divideScalar(spin),spin*dt));
const e=new THREE.Matrix4().makeRotationFromQuaternion(o.quaternion).elements,low=-.97+Math.abs(e[1])*half.x+Math.abs(e[5])*half.y+Math.abs(e[9])*half.z;
if(p.y<=low){p.y=low;const speed=-v.y;if(speed>.5){v.y=speed*(n?.45:.3);v.x*=.72;v.z*=.72;w.multiplyScalar(.6);w.x+=(Math.random()-.5)*speed*3;w.z+=(Math.random()-.5)*speed*3;
if(!n&&!q.hits)say("drop",me.key?"lockfall":"thud");else if(!rush&&ac&&s.pack!="off")tone((n?3200:900)+Math.random()*900,0,.07,Math.min(speed,3)*.018);q.hits++}
else{v.y=0;v.multiplyScalar(.9);w.multiplyScalar(.85);const axis=[[e[0],e[1],e[2]],[e[4],e[5],e[6]],[e[8],e[9],e[10]]].reduce((a,c)=>Math.abs(c[1])>Math.abs(a[1])?c:a),up=new THREE.Vector3(...axis);
const turn=new THREE.Quaternion().setFromUnitVectors(up,new THREE.Vector3(0,Math.sign(up.y),0));o.quaternion.premultiply(new THREE.Quaternion().slerp(turn,.08))}}
if(Math.abs(p.x)>2.3){p.x=Math.sign(p.x)*2.3;v.x*=-.4}if(p.z>2.5){p.z=2.5;v.z*=-.4}if(p.z<1.19){p.z=1.19;v.z=Math.abs(v.z)*.4}
o.position.copy(p).sub(q.c.clone().applyQuaternion(o.quaternion))})}
else{const dt=Math.min(.033,(now-(me.pt||now))/1000)||.016,vy=(b.g.position.y-(me.py??b.g.position.y))/dt,wy=(b.g.rotation.y-(me.pr??b.g.rotation.y))/dt,clamp=(v,m)=>Math.max(-m,Math.min(m,v)),ay=clamp((vy-(me.pvy||0))/dt,60),aw=clamp((wy-(me.pwy||0))/dt,40);
me.pt=now;me.py=b.g.position.y;me.pr=b.g.rotation.y;me.pvy=vy;me.pwy=wy;
me.tv=(me.tv||0)+(-55*Math.sin((me.th||0)+b.g.rotation.z)-2*(me.tv||0)-aw*.5+strain*Math.sin(t*300)*30)*dt;me.th=clamp((me.th||0)+me.tv*dt,1);
me.fv=(me.fv||0)+(-55*(me.ph||0)-2.2*(me.fv||0)-Math.abs(ay)*.16-Math.abs(aw)*.08)*dt;me.ph=(me.ph||0)+me.fv*dt;if(me.ph>0){me.ph=0;me.fv*=-.5}me.ph=Math.max(-.7,me.ph);
b.lock.rotation.set(me.key?me.tilt||0:me.ph,0,me.th*(b.lockAt?(me.key?0:.3):1));b.lock.position.copy(b.lockAt||new THREE.Vector3(0,.09,lockZ));if(me.lift)b.lock.position.add(me.lift);const off=new THREE.Vector3(0,b.lockAt?0:-.078,0).applyEuler(b.lock.rotation);b.arcs.forEach((arc,i)=>{arc.rotation.copy(b.lock.rotation);arc.position.copy(b.lock.position).add(off);arc.position.x+=(i?-1:1)*strain*.012})}
const spark=part(.52,.66);sparks.visible=!me.key&&spark>0&&spark<1;if(sparks.visible){const pos=sparkGeo.attributes.position;sp.forEach((v,i)=>pos.setXYZ(i,v[0]*spark*.6,.1+v[1]*spark*.6-spark*spark*.7,1.15+v[2]*spark*.4));pos.needsUpdate=true;sparks.material.opacity=1-spark}
b.latches.forEach((q,i)=>{const d=part(.6+i*.06,.68+i*.06);q.rotation.x=d?(b.swing||2.5)*back3(d):0;if(b.latchZ)q.position.z=b.latchZ+.06*Math.min(1,d*1.5);if(d)say("latch"+i,"latch")});
if(open&&!me.sound){me.sound=1;(rush||play("open"))}
b.lid.rotation.x=open?-1.75*back3(open):0;glow.distance=11;if(t>.73&&!me.lit)me.lit=now;const lk=me.lit?Math.min(1,(now-me.lit)/1500):0,soft=lk*lk*(3-2*lk);shine.material.opacity=soft*(.95+Math.sin(now/600)*.05);shine.scale.y=.6+soft*.4;b.foam.emissiveIntensity=soft*.38;if(s.glow!="old")mist.forEach((m,n)=>{m.material.opacity=soft*m.userData.alpha;if(n){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+.004+(i%5)*.001;a.setY(i,y>1.25?-.6:y)}a.needsUpdate=true}});shade.scale.setScalar(Math.max(.4,1-y*.15));live.render(scene,cam);
if(t>=1&&me.done){const f=me.done;me.done=null;setTimeout(f,600)}requestAnimationFrame(frame)};requestAnimationFrame(frame)}
function crate(name,img){return `<div class="c3" data-n="${name}"><img class="box" alt="" ${done3[name]?`src="${done3[name]}"`:""}>${theme(name)===themes[name]||luxury.some(x=>x[0]==name)?"":`<img class="skin" loading="lazy" src="${img}">`}</div>`}
