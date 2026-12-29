
function holoMap(){if(holoTex)return holoTex;const n=256,c=document.createElement("canvas");c.width=c.height=n;const x=c.getContext("2d"),d=x.createImageData(n,n),R=(a,b,k)=>(Math.sin(a*127.1+b*311.7+k*74.7)*43758.5453%1+1)%1,S=t=>t*t*(3-2*t);
const noise=(u,v,p,k)=>{const a=u/n*p,b=v/n*p,i=Math.floor(a),j=Math.floor(b),f=S(a-i),g=S(b-j),at=(q,w)=>R((i+q)%p,(j+w)%p,k);return(at(0,0)*(1-f)+at(1,0)*f)*(1-g)+(at(0,1)*(1-f)+at(1,1)*f)*g};
for(let v=0;v<n;v++)for(let u=0;u<n;u++)d.data.set([0,(noise(u,v,4,1)*.7+noise(u,v,9,2)*.3)*255,noise(u,v,5,3)*255,255],(v*n+u)*4);
x.putImageData(d,0,0);holoTex=new THREE.CanvasTexture(c);holoTex.wrapS=holoTex.wrapT=THREE.RepeatWrapping;return holoTex}
function holoFace(front){const u={map:{value:front},holo:{value:holoMap()},tilt:{value:new THREE.Vector2()},t:{value:0}};
return{u,mesh:new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.ShaderMaterial({uniforms:u,transparent:true,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:HOLO}))}}
function snapshot(){if(thumb)return thumb;if(!window.THREE||!eggImg.complete)return"egg.png";if(!gl){gl=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})}
const scene=new THREE.Scene(),f=holoFace(faces()[0]);f.u.tilt.value.set(.12,-.05);f.u.t.value=1;scene.add(f.mesh);const cam=new THREE.OrthographicCamera(-1.5,1.5,1.5,-1.5,.1,10);cam.position.z=3;gl.setSize(640,640);gl.render(scene,cam);const url=gl.domElement.toDataURL();gl.setSize(340,300);return thumb=url}
function faces(){const make=draw=>{const c=document.createElement("canvas");c.width=c.height=1024;const x=c.getContext("2d");draw(x);return new THREE.CanvasTexture(c)},round=(x,m,r)=>{x.beginPath();x.moveTo(m+r,m);for(const [a,b,d,e] of[[1024-m,m,1024-m,1024-m],[1024-m,1024-m,m,1024-m],[m,1024-m,m,m],[m,m,1024-m,m]])x.arcTo(a,b,d,e,r);x.closePath()};
const w=eggImg.naturalWidth||342,hh=eggImg.naturalHeight||288,k=Math.min(850/w,660/hh),spot=x=>eggImg.complete&&x.drawImage(eggImg,512-w*k/2,860-hh*k,w*k,hh*k);
const front=make(x=>{const box=(a,b,c,d,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+c,b,a+c,b+d,r);x.arcTo(a+c,b+d,a,b+d,r);x.arcTo(a,b+d,a,b,r);x.arcTo(a,b,a+c,b,r);x.closePath()},gold=(a,b)=>{const g=x.createLinearGradient(a,a,b,b);["#7a5200","#ffd75e","#fff5c4","#b97f10","#ffe27a","#7a5200"].forEach((c,n)=>g.addColorStop(n/5,c));return g},line=(c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.stroke()},text=(t,u,v,size,c)=>{x.font=`700 ${size}px Unbounded,sans-serif`;x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";x.strokeStyle="#000c";x.lineWidth=size*.14;x.strokeText(t,u,v);x.fillStyle=c;x.fillText(t,u,v)};
round(x,0,92);x.clip();x.fillStyle=gold(0,1024);x.fillRect(0,0,1024,1024);
box(16,16,992,992,80);line("#fff3b8",10);box(34,34,956,956,66);line("#6b4705",14);
x.save();box(70,70,884,760,44);x.clip();const sky=x.createRadialGradient(512,420,40,512,420,620);sky.addColorStop(0,"#ffe9a0");sky.addColorStop(.35,"#c88a14");sky.addColorStop(1,"#2a1602");x.fillStyle=sky;x.fillRect(70,70,884,760);
x.fillStyle="#fff2";for(let n=0;n<24;n++){x.beginPath();x.moveTo(512,420);x.arc(512,420,800,n*.2618,n*.2618+.11);x.fill()}
x.shadowColor="#000b";x.shadowBlur=36;if(eggImg.complete)x.drawImage(eggImg,512-w*k/2,832-hh*k,w*k,hh*k);x.restore();
box(70,70,884,760,44);line(gold(70,954),22);box(84,84,856,732,32);line("#3a2600",5);
box(130,790,764,140,34);x.fillStyle="#160e02";x.fill();line(gold(130,894),14);box(146,806,732,108,24);line("#ffe9a6aa",3);text("Дилдасик",512,862,78,"#ffe27a");
text("★ ★ ★ ★ ★",512,968,36,"#fff3c0");
box(590,48,386,100,28);const red=x.createLinearGradient(0,48,0,148);red.addColorStop(0,"#e8362c");red.addColorStop(1,"#6d0b07");x.fillStyle=red;x.fill();line(gold(590,976),10);text("ПОТУЖНАЯ",783,100,42,"#fff");
x.beginPath();x.arc(138,138,84,0,7);x.fillStyle="#160e02";x.fill();line(gold(54,222),12);text("99",138,142,70,"#ffe27a");
for(const [u,v] of[[46,512],[978,512],[46,978],[978,978]]){x.beginPath();x.moveTo(u,v-24);x.lineTo(u+18,v);x.lineTo(u,v+24);x.lineTo(u-18,v);x.closePath();x.fillStyle="#fff3b8";x.fill();line("#6b4705",4)}});
const back=make(x=>{round(x,0,92);x.clip();x.fillStyle="#241802";x.fillRect(0,0,1024,1024);x.lineWidth=10;for(let r=40;r<760;r+=46){x.strokeStyle=r%92?"#6b4b0a":"#c8961f";x.beginPath();x.arc(512,512,r,0,7);x.stroke()}round(x,30,80);x.strokeStyle="#ffd75e";x.lineWidth=24;x.stroke();x.fillStyle="#ffd75e";x.font="700 120px Unbounded,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("DROP",512,512)});
return[front,back]}
function card3d(box,intro,land){if(!gl3){gl3=new THREE.WebGLRenderer({alpha:true,antialias:true});gl3.setPixelRatio(Math.min(2,devicePixelRatio));gl3.domElement.className="card3d"}
box.append(gl3.domElement);const W=box.clientWidth,H=Math.min(W*1.1,480);gl3.setSize(W,H,false);gl3.domElement.style.height=H+"px";
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,W/H,.1,200);cam.position.z=Math.max(6.2,5.4*H/W);
const card=new THREE.Group(),[front,back]=faces(),sh=new THREE.Shape(),a=1.5,r=.27;
sh.moveTo(-a+r,-a);sh.lineTo(a-r,-a);sh.quadraticCurveTo(a,-a,a,-a+r);sh.lineTo(a,a-r);sh.quadraticCurveTo(a,a,a-r,a);sh.lineTo(-a+r,a);sh.quadraticCurveTo(-a,a,-a,a-r);sh.lineTo(-a,-a+r);sh.quadraticCurveTo(-a,-a,-a+r,-a);
const slab=new THREE.ExtrudeGeometry(sh,{depth:.05,bevelSize:0,bevelThickness:.012,bevelSegments:2,curveSegments:16});slab.translate(0,0,-.025);
card.add(new THREE.Mesh(slab,new THREE.MeshBasicMaterial({color:0xd9a730})));
const {u,mesh:face}=holoFace(front);face.position.z=.039;card.add(face);
const rear=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({map:back,transparent:true,alphaTest:.5}));rear.position.z=-.039;rear.rotation.y=Math.PI;card.add(rear);scene.add(card);
const cv=gl3.domElement;let rx=-.08,ry=intro?0:-.4,vx=0,vy=0,held=null,half=0,landed=!intro;const t0=performance.now();
cv.onpointerdown=e=>{held=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointerup=cv.onpointercancel=()=>held=null;
cv.onpointermove=e=>{if(!held||!landed)return;vy=(e.clientX-held[0])*.011;vx=(e.clientY-held[1])*.008;ry+=vy;rx=Math.max(-1,Math.min(1,rx+vx));held=[e.clientX,e.clientY]};
const frame=now=>{if(!box.isConnected||cv.parentNode!==box)return;const sec=Math.max(0,now-t0)/1000;
if(!landed){const q=Math.min(1,sec/2.4),e=1-(1-q)**2.4;ry=e*Math.PI*8;card.position.z=-60*(1-q)**3+(q>.8?Math.sin((q-.8)*5*Math.PI)*.6:0);
const n=Math.floor((ry+Math.PI/2)/Math.PI);if(n>half&&q<.99){half=n;if(s.pack!="off"&&ac){const fast=Math.max(.1,.26*q+.07);sweep(0,fast,350+n*70,1100+n*110,450,.8)}}
if(q>=1){landed=true;ry=0;card.position.z=0;land&&land()}}
else if(!held){ry+=vy;vy*=.95;vx*=.9;const home=Math.round(ry/6.2832)*6.2832+Math.sin(sec*.9)*.32;ry+=(home-ry)*(Math.abs(vy)<.01?.025:0);rx+=(Math.sin(sec*1.3)*.1-rx)*.04}
card.rotation.set(rx,ry,0);u.tilt.value.set(Math.sin(ry),Math.sin(rx));u.t.value=sec;gl3.render(scene,cam);requestAnimationFrame(frame)};requestAnimationFrame(frame)}
function eggReveal(){const d=document.createElement("div");d.className="over eggover";d.innerHTML=`<div class="stage3"></div><h2 style="visibility:hidden">Потужная пасхалка!</h2><div class="row" style="visibility:hidden"><button>Осмотреть</button><button>Забрать</button></div>`;document.body.append(d);
let ready=0;const q=e=>d.querySelector(e);card3d(q(".stage3"),true,()=>{ready=Date.now();q("h2").style.visibility=q(".row").style.visibility="visible";play("mega");play("salute");say2();fireworks(d);const f=document.createElement("div");f.className="flash";document.body.append(f);setTimeout(()=>f.remove(),900)});
const [look,take]=d.querySelectorAll("button"),ok=()=>ready&&Date.now()-ready>500;
take.onclick=()=>{if(ok()){hush();d.remove()}};look.onclick=()=>{if(ok()){d.remove();inspect()}}}
function inspect(){const d=document.createElement("div");d.className="over eggover";d.innerHTML=`<div class="stage3"></div><div style="position:relative">Крути карточку пальцем</div><button style="position:relative">Закрыть</button>`;document.body.append(d);card3d(d.querySelector(".stage3"),false);d.querySelector("button").onclick=()=>{hush();d.remove()}}
