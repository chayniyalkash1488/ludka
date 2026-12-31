let model=null,why="";
const fit=[.945,.785,.95];
function loadModel(){return new Promise(done=>{if(!window.THREE||!THREE.GLTFLoader){why="не загрузился GLTFLoader (открой один раз с интернетом)";return done()}new THREE.GLTFLoader().load("case.glb",file=>{const get=n=>file.scene.getObjectByName(n);const parts={body:get("Case_Btm_CSGO_Case_Btm_0"),lid:get("Case_Top_CSGO_Case_Top_0"),latch:get("Fastener_CSGO_Case_Btm_0")};if(parts.body&&parts.lid&&parts.latch){model=parts;lockZ=1.2}else why="в case.glb нет нужных деталей";done()},undefined,e=>{why="не открылся файл case.glb"+(e&&e.message?" ("+e.message+")":"");done()})})}
function paintCase(src,hue,gold){const m=src.material.clone();if(m.map){m.map.encoding=THREE.LinearEncoding}m.emissiveMap=null;m.metalnessMap=null;m.roughnessMap=null;m.aoMap=null;m.metalness=gold?.5:.25;m.roughness=gold?.35:.6;
const tint=new THREE.Color(gold?0xffc44d:`hsl(${hue},62%,48%)`),mix=gold?.95:.6;m.onBeforeCompile=s=>{s.uniforms.tint={value:tint};s.uniforms.amount={value:mix};s.fragmentShader="uniform vec3 tint;uniform float amount;\n"+s.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\nfloat lum=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,tint*(lum*1.7+.04),amount);")};return m}
function nameTag(name,width){const c=document.createElement("canvas");c.width=512;c.height=110;const x=c.getContext("2d");x.fillStyle="#0b0c0ee6";x.fillRect(0,0,512,110);x.strokeStyle="#ffffff55";x.lineWidth=6;x.strokeRect(3,3,506,104);x.fillStyle="#fff";x.textAlign="center";x.textBaseline="middle";let f=54;do x.font=`800 ${f--}px sans-serif`;while(f>14&&x.measureText(name.toUpperCase()).width>480);x.fillText(name.toUpperCase(),256,57);return new THREE.Mesh(new THREE.PlaneGeometry(width,width*110/512),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}))}
const plainBuild=build;
build=function(name,price=0){const b=plainBuild(name,price);if(!model)return b;const gold=luxury.some(x=>x[0]==name);
const keep=new Set();[b.lock,...b.arcs].forEach(o=>o.traverse(q=>keep.add(q)));
b.g.traverse(o=>{if(!o.isMesh||keep.has(o)||o.material===b.foam)return;const jewel=gold&&(o.material.flatShading||o.geometry.parameters&&o.geometry.parameters.radius==.05);if(!jewel)o.visible=false});
const part=(src,parent,x,y,z)=>{const o=new THREE.Mesh(src.geometry,paintCase(src,b.hue,gold));o.scale.set(...fit);o.position.set(x,y,z);parent.add(o);return o};
b.lid.children.forEach(o=>{if(!o.isMesh||o.material!==b.foam)return;if(Math.abs(o.rotation.x-Math.PI/2)<.01){o.position.y=-.06;o.scale.set(.93,.9,.6)}else o.visible=false});
if(gold)b.lid.children.forEach(o=>{if(!o.isMesh||!o.visible||o.material===b.foam)return;if(o.position.z>1.8){o.position.y*=.42;o.position.z=1.89}else if(o.position.y>.45)o.position.y=.24});
part(model.body,b.g,0,-.97,0);part(model.lid,b.lid,0,0,0);
const latch=new THREE.Group();latch.position.set(0,.216,1.04);b.g.add(latch);part(model.latch,latch,0,0,0);b.latches=[latch];
const tag=nameTag(name,1.5);tag.position.set(0,-.52,1.06);b.g.add(tag);
return b};
const plainDraw=draw;
draw=function(){plainDraw();const v=$("#m .view");if(tab=="cases"&&v&&why&&$("#cs")&&!$("#why"))v.insertAdjacentHTML("afterbegin",'<p id="why" style="color:#ef5b5b;font-size:12px;margin-bottom:8px">Новая модель кейса: '+why.replace(/[<>&]/g,"")+"</p>");if(tab=="more"&&v&&!$("#credit"))v.insertAdjacentHTML("beforeend",'<p id="credit" style="font-size:11px;opacity:.6;margin-top:16px">3D-модель кейса: «CS:GO Case», artfreex (sketchfab.com/artfreex), лицензия CC BY 4.0. Изменены цвета и пропорции.</p>')};
