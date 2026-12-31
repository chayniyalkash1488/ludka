let model=null,why="";
const fit=[.945,.785,.95];
function loadModel(){return new Promise(done=>{if(!window.THREE||!THREE.GLTFLoader){why="не загрузился GLTFLoader (открой один раз с интернетом)";return done()}new THREE.GLTFLoader().load("case.glb",file=>{const get=n=>file.scene.getObjectByName(n);const parts={body:get("Case_Btm_CSGO_Case_Btm_0"),lid:get("Case_Top_CSGO_Case_Top_0"),latch:get("Fastener_CSGO_Case_Btm_0"),lock:get("Lock_CSGO_Case_Top_0")};if(parts.body&&parts.lid&&parts.latch&&parts.lock){file.scene.updateMatrixWorld(true);const local=n=>{const g=parts[n].geometry.clone();g.applyMatrix4(parts[n].parent.matrix);return g};parts.latchGeo=local("latch");parts.lockGeo=local("lock");model=parts}else why="в case.glb нет нужных деталей";done()},undefined,e=>{why="не открылся файл case.glb"+(e&&e.message?" ("+e.message+")":"");done()})})}
function paintCase(src,hue,gold){const m=src.material.clone();if(m.map){m.map.encoding=THREE.LinearEncoding}m.emissiveMap=null;m.metalnessMap=null;m.roughnessMap=null;m.aoMap=null;m.metalness=gold?.5:.25;m.roughness=gold?.35:.6;
const tint=new THREE.Color(gold?0xffc44d:`hsl(${hue},62%,48%)`),mix=gold?.95:.6;m.onBeforeCompile=s=>{s.uniforms.tint={value:tint};s.uniforms.amount={value:mix};s.fragmentShader="uniform vec3 tint;uniform float amount;\n"+s.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\nfloat lum=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,tint*(lum*1.7+.04),amount);")};return m}
function nameTag(name,width){const c=document.createElement("canvas");c.width=512;c.height=110;const x=c.getContext("2d");x.fillStyle="#0b0c0ee6";x.fillRect(0,0,512,110);x.strokeStyle="#ffffff55";x.lineWidth=6;x.strokeRect(3,3,506,104);x.fillStyle="#fff";x.textAlign="center";x.textBaseline="middle";let f=54;do x.font=`800 ${f--}px sans-serif`;while(f>14&&x.measureText(name.toUpperCase()).width>480);x.fillText(name.toUpperCase(),256,57);return new THREE.Mesh(new THREE.PlaneGeometry(width,width*110/512),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}))}
function foamSheet(w,d,depth,mat){const g=new THREE.PlaneGeometry(w,d,Math.ceil(w*34),Math.ceil(d*34)),p=g.attributes.position,col=[];for(let i=0;i<p.count;i++){const q=(Math.sin(p.getX(i)*17.5)*Math.sin(p.getY(i)*17.5)+1)/2,v=.07+q*q*.3;p.setZ(i,depth*Math.pow(q,1.3));col.push(v,v,v*1.08)}g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return new THREE.Mesh(g,mat)}
// внутренние размеры case.glb: дно -.916, стенки x ±1.508, z -.825…+.952, потолок крышки .375
function fitFoam(b){[b.g,b.lid].forEach(p=>p.children.forEach(o=>{if(o.isMesh&&o.material===b.foam)o.visible=false}));
const add=(parent,w,d,depth,x,y,z,rx,ry)=>{const o=foamSheet(w,d,depth,b.foam);o.position.set(x,y,z);o.rotation.set(rx,ry,0);parent.add(o);return o},H=Math.PI/2;
const floor=add(b.g,3.015,1.775,.09,0,-.914,.063,-H,0).geometry,p=floor.attributes.position;
// передние углы кейса скошены: подрезаем дно под них
for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))>1.36)p.setY(i,Math.max(p.getY(i),.063-.825));
add(b.g,2.92,1.03,.05,0,-.4,-.823,0,0);add(b.g,2.72,1.03,.05,0,-.4,.95,0,Math.PI);
for(const side of[-1,1])add(b.g,1.59,.72,.05,side*1.505,-.555,.015,0,-side*H);
add(b.lid,3.015,1.775,.06,0,.073,.95,H,0)}
const plainBuild=build;
build=function(name,price=0){const b=plainBuild(name,price);if(!model)return b;const gold=luxury.some(x=>x[0]==name);
const keep=new Set();[b.lock,...b.arcs].forEach(o=>o.traverse(q=>keep.add(q)));
b.g.traverse(o=>{if(!o.isMesh||keep.has(o)||o.material===b.foam)return;const jewel=gold&&(o.material.flatShading||o.geometry.parameters&&o.geometry.parameters.radius==.05);if(!jewel)o.visible=false});
const part=(src,parent,x,y,z)=>{const o=new THREE.Mesh(src.geometry,paintCase(src,b.hue,gold));o.scale.set(...fit);o.position.set(x,y,z);parent.add(o);return o};
if(price)fitFoam(b);
if(gold)b.lid.children.forEach(o=>{if(!o.isMesh||!o.visible||o.material===b.foam)return;if(o.position.z>1.8){o.position.y*=.42;o.position.z=1.89}else if(o.position.y>.45)o.position.y=.24});
part(model.body,b.g,0,-.97,0);part(model.lid,b.lid,0,0,0);
// защёлки: поза из модели, ось вращения у нижнего края
const bake=(src,pivot)=>{const g=model[src+"Geo"].clone();g.scale(...fit);g.translate(-pivot.x,-.97-pivot.y,-pivot.z);return g};
const hinge=new THREE.Vector3(0,.06,1.08),latch=new THREE.Group();latch.position.copy(hinge);b.g.add(latch);latch.add(new THREE.Mesh(bake("latch",hinge),paintCase(model.latch,b.hue,gold)));b.latches=[latch];b.swing=2.3;
// замок: родной из модели, в проушине справа
const hang=new THREE.Vector3(1.49,.33,1.044),mat=model.lock.material.clone();if(mat.map)mat.map.encoding=THREE.LinearEncoding;mat.metalnessMap=mat.roughnessMap=mat.aoMap=mat.emissiveMap=null;mat.metalness=.35;mat.roughness=.55;
b.lock.clear();b.lock.scale.setScalar(1);b.lock.position.copy(hang);b.lock.add(new THREE.Mesh(bake("lock",hang),mat));b.arcs.forEach(a=>b.g.remove(a));b.arcs=[];b.lockAt=hang;b.lockBox=[-.108,.12,.134,.068];
const tag=nameTag(name,1.2);tag.position.set(0,-.52,.975);b.g.add(tag);
return b};
const plainDraw=draw;
draw=function(){plainDraw();const v=$("#m .view");if(tab=="cases"&&v&&why&&$("#cs")&&!$("#why"))v.insertAdjacentHTML("afterbegin",'<p id="why" style="color:#ef5b5b;font-size:12px;margin-bottom:8px">Новая модель кейса: '+why.replace(/[<>&]/g,"")+"</p>");if(tab=="more"&&v&&!$("#credit"))v.insertAdjacentHTML("beforeend",'<p id="credit" style="font-size:11px;opacity:.6;margin-top:16px">3D-модель кейса: «CS:GO Case», artfreex (sketchfab.com/artfreex), лицензия CC BY 4.0. Изменены цвета и пропорции.</p>')};
