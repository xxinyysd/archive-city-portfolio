import * as THREE from './vendor/three.module.js';
import runArt from './art/illustration-0.png';
import run2Art from './art/illustration-1.png';
import nameArt from './art/illustration-2.png';
import modelArt from './art/model-0.png';
import constructionSign from './art/city/construction-sign.png';
import {createOC} from './art/city/character.js';
import {CITY_START,entranceFor,planRoute,routeLength,routeAt} from './art/city/navigation.js';
export const sites=[
 {id:'observation',x:-63,z:42,w:23,d:22,roof:16},
 {id:'friday',x:-21,z:42,w:26,d:18,roof:9},
 {id:'supper',x:-21,z:0,w:27,d:27,roof:10},
 {id:'map',x:21,z:42,w:26,d:25,roof:10},
 {id:'identity',x:-63,z:-42,w:29,d:28,roof:13},
 {id:'model',x:-21,z:-42,w:27,d:25,roof:14},
 {id:'scritture',x:21,z:-42,w:26,d:25,roof:16},
 {id:'game',x:63,z:-42,w:26,d:25,roof:10},
 {id:'echoes',x:-63,z:0,w:26,d:25,roof:14},
 {id:'photo',x:21,z:0,w:28,d:25,roof:9}
];
export function createCity(mount,fallback,view,{onSelect,onProjection,onState,onZoom}){
const scene=new THREE.Scene();scene.background=new THREE.Color('#171b19');scene.fog=new THREE.Fog('#171b19',330,640);
const camera=new THREE.OrthographicCamera(-55,55,55,-55,.1,820), target=new THREE.Vector3(0,0,0), cameraAnchor=new THREE.Vector3(132,252,197);let zoom=1,selected=null,renderer=null,drag=null,hover=null,w=1,h=1;
const specs=[],meshes=[],matCache=new Map();
function material(color){if(!matCache.has(color))matCache.set(color,new THREE.MeshStandardMaterial({color,roughness:.88,metalness:.04}));return matCache.get(color)}
function box(x,y,z,sx,sy,sz,color,id=null){const mesh=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material(color));mesh.position.set(x,y+sy/2,z);mesh.castShadow=sy>.08;mesh.receiveShadow=true;mesh.userData.id=id;scene.add(mesh);if(id)meshes.push(mesh);specs.push({x,y,z,sx,sy,sz,color,id});return mesh}
function cylinder(x,y,z,r,sy,color,id=null,segments=32){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,sy,segments),material(color));mesh.position.set(x,y+sy/2,z);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.id=id;scene.add(mesh);if(id)meshes.push(mesh);specs.push({x,y,z,sx:r*2,sy,sz:r*2,color,id,circle:true});return mesh}
let seed=21;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
// A real walkable ground joins the dioramas. The room geometry is unchanged.
box(0,-.97,0,180,.22,144,'#303831');
for(const x of [-84,-42,0,42,84])box(x,-.75,0,5.4,.009,134,'#424b40');
for(const z of [-63,-21,21,63])box(0,-.74,z,172,.008,5.4,'#424b40');
for(const s of sites){const entrance=entranceFor(s),street=s.z+21;box(s.x,-.74,(entrance.z+street)/2,3.8,.009,Math.abs(street-entrance.z)+.9,'#485245');box(s.x,-.735,entrance.z,2.1,.009,1.35,'#626959')}
// A collection of open, original architectural dioramas.
// Each miniature shares a square plinth, not a closed roof.
function b(s,dx,y,dz,sx,sy,sz,c){return box(s.x+dx,y,s.z+dz,sx,sy,sz,c,s.id)}
function col(s,dx,y,dz,r,h,c,n=24){return cylinder(s.x+dx,y,s.z+dz,r,h,c,s.id,n)}
function stool(s,x,z,c='#928b79'){b(s,x,1.35,z,1.9,.35,1.9,c);for(let dx of[-.65,.65])for(let dz of[-.65,.65])b(s,x+dx,.65,z+dz,.17,.7,.17,'#363a32')}
function chair(s,x,z,c='#817b6e'){b(s,x,1.75,z,1.7,.32,1.7,c);b(s,x,2.07,z-.68,1.6,1.55,.24,c);for(let dx of[-.65,.65])for(let dz of[-.65,.65])b(s,x+dx,.65,z+dz,.18,1.1,.18,'#3b3e36')}
function table(s,x,z,w,d,c='#807e6b'){b(s,x,2.8,z,w,.3,d,c);for(let dx of[-w/2+.5,w/2-.5])for(let dz of[-d/2+.4,d/2-.4])b(s,x+dx,.65,z+dz,.25,2.15,.25,'#4e5046')}
function bench(s,x,z,w,c='#807a67'){b(s,x,1.55,z,w,.38,1.7,c);for(let dx of[-w/2+.6,w/2-.6])b(s,x+dx,.65,z,.35,.9,1.4,'#54564e')}
function figure(s,x,z,c='#9f9989'){col(s,x,3.8,z,.41,.62,'#b7b2a1',12);b(s,x,1.8,z,1.05,2,.56,c);b(s,x-.26,.65,z,.39,1.15,.45,'#4f544b');b(s,x+.26,.65,z,.39,1.15,.45,'#4f544b');b(s,x-.67,2.1,z,.23,1.45,.29,c);b(s,x+.67,2.1,z,.23,1.45,.29,c)}
function screen(s,x,y,z,w,h,color='#81a59b'){b(s,x,y,z,w+.5,h+.5,.45,'#292d29');b(s,x,y+.25,z+.25,w,h,.10,color)}
const textureLoader=new THREE.TextureLoader(), images=[];
let ready=false;
function art(s,x,y,z,w,h,src){b(s,x,y,z,w+.35,h+.35,.35,'#292d28');let tex=textureLoader.load(src,()=>{if(ready)render()});tex.colorSpace=THREE.SRGBColorSpace;const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,side:THREE.FrontSide}));mesh.position.set(s.x+x,y+h/2+.175,s.z+z+.195);mesh.userData.id=s.id;scene.add(mesh);meshes.push(mesh);const img=new Image();img.onload=()=>{if(ready)render()};img.src=src;images.push({x:s.x+x,y:y+.175,z:s.z+z+.195,w,h,img})}
function room(s,floor,wall='#9c9b8c',trim='#666c60'){const w=s.w,d=s.d;let H=11;s.roof=H+.65;
 b(s,0,-.8,0,w+1.5,1.15,d+1.5,'#282e2a');b(s,0,.35,0,w,.3,d,floor);
 b(s,0,.65,-d/2+.35,w, H,.7,wall);b(s,-w/2+.35,.65,0,.7,H,d,wall);
 b(s,0,H+.65,-d/2+.35,w,.18,.77,trim);b(s,-w/2+.35,H+.65,0,.77,.18,d,trim);
 b(s,0,.65,-d/2+.78,w-.8,.22,.15,trim);b(s,-w/2+.78,.65,0,.15,.22,d-.8,trim);
 // warm, small inset light strip above the back wall
 b(s,0,H-1.0,-d/2+1.0,w*.7,.17,.30,'#e1ddc6');
 for(let i=0;i<5;i++){let x=-w/2+2+i*(w-4)/4;b(s,x,.65,-d/2+1.2,.10,.01,d-2.4,'#62645b')}
}
const A=sites[0],B=sites[1],C=sites[2],D=sites[3];
// A dark observation cell, a lone figure and a surveillance camera
room(A,'#5d625b','#858a7f','#434941');
b(A,1,.65,2,9,.04,8,'#b6b7a3');figure(A,1,1,'#b8b8a8');b(A,-8,8.5,-8,1.2,.35,2.5,'#252d28');b(A,-8,8.75,-6.8,1.4,.85,1.7,'#252d28');b(A,-8,8.95,-5.95,.55,.42,.18,'#68796e');b(A,7,.65,-7,4.7,2.5,3.3,'#696c61');
// A waiting platform: stone markers and a suspended station display
room(B,'#777c70','#777f76','#383f3d');bench(B,-3,1,10,'#969b8d');for(let [x,z,h] of [[6,-1,6],[-5,4,4],[7,4,3.5]]){b(B,x,.65,z,2.3,h,2.0,'#a5a394');b(B,x,h-.1,z+.96,1.25,.25,.12,'#51594f')};screen(B,0,6,-B.d/2+.90,9,1.6,'#a7ad80');figure(B,-4,4,'#777a70');figure(B,1,-1,'#a4a296');
// Circular banquet table, peripheral screens and seating
room(C,'#7c715d','#858775','#5b5e4d');col(C,0,.65,0,5.6,.65,'#534f43');col(C,0,1.3,0,5.8,1.7,'#a39c81');col(C,0,3,0,5.4,.17,'#d1c5a5');
for(let i=0;i<8;i++){let a=i*Math.PI/4;let x=Math.sin(a)*7.5,z=Math.cos(a)*7.5;stool(C,x,z,'#827458');col(C,Math.sin(a)*4.2,3.17,Math.cos(a)*4.2,.48,.12,'#bcbcab',16)}
screen(C,-6,5,-C.d/2+.9,7,3.4,'#575b4b');screen(C,6,5,-C.d/2+.9,7,3.4,'#6f6859');
// cartographic lab with map table
room(D,'#7f8275','#a0a395','#626b60');table(D,0,0,11,7,'#b9bca5');for(let k=-4;k<=4;k+=2)b(D,k,3.1,0,.08,.04,6,'#657261');for(let k=-2;k<=2;k+=2)b(D,0,3.1,k,10,.04,.08,'#657261');b(D,-2,3.15,-1,5,.06,.12,'#8a5548');b(D,1,3.15,0,.12,.06,3,'#8a5548');screen(D,0,5,-D.d/2+.85,13,4,'#b7c3ad');chair(D,-1,5);
for(let s of sites.slice(4)){
 const z=-s.d/2+.85;
 if(s.id==='identity'){room(s,'#615d58','#8c877d','#4b4b42');art(s,-8,4.5,z,6.8,5.4,runArt);art(s,0,4.5,z,6.8,5.4,run2Art);art(s,8,4.5,z,6,5.4,nameArt);b(s,0,.65,1,4.5,2.3,4.5,'#a09c8b');col(s,0,2.95,1,1.25,1.6,'#53574e',12);figure(s,6,5,'#777870');bench(s,-6,6,5)}
 if(s.id==='model'){room(s,'#7b766b','#9c9b8e','#656a5f');table(s,-4,0,8,5,'#7f7660');art(s,2,4.3,z,7,5.5,modelArt);col(s,-4,3.1,0,1.2,2.35,'#a3aa96',8);b(s,-4,5.45,0,1.3,.7,1.3,'#b9bcab');table(s,6,3,5,4);screen(s,6,3.1,1.5,4,2.4,'#819d92');chair(s,6,6)}
 if(s.id==='scritture'){room(s,'#6e6556','#a29b84','#625b4b');for(let i of[-5,0,5]){bench(s,-5,i,7,'#6d624e');bench(s,5,i,7,'#6d624e')}b(s,0,.65,-7,3.1,3.4,2.7,'#8e8063');b(s,0,4.05,-7,3.5,.25,3,'#b7aa8d');figure(s,0,-4,'#8f8c7c');for(let x of[-9,9])b(s,x,.65,-8,2,5,2,'#3f4339')}
 if(s.id==='game'){room(s,'#676e66','#818d82','#4a544b');for(let x of[-7,0,7]){b(s,x,.65,-6,4.4,4.7,3.2,'#454e44');screen(s,x,3.2,-4.2,3.6,2.7,'#b6b99b');b(s,x,1.1,-3.9,3.4,.35,1.4,'#818d78')}table(s,0,4,8,4,'#a4aa98');b(s,0,3.1,4,5,.08,2.5,'#5d6c5e')}
 if(s.id==='echoes'){room(s,'#505852','#747e74','#353d36');table(s,0,-4,16,5,'#656c61');for(let x of[-5,0,5])screen(s,x,3.1,-5.5,4.2,2.8,x===0?'#99b6ac':'#617d74');chair(s,0,0);b(s,-8,.65,5,2.3,6,3.1,'#3d453d');for(let i=0;i<6;i++)b(s,-8,1.1+i*.7,6.58,1.6,.23,.12,'#7a8c77')}
 if(s.id==='photo'){room(s,'#817c68','#a19d89','#635d4c');for(let x of[-7,0,7]){b(s,x,4.5,z,5.6,4.4,.35,'#494c40');b(s,x,4.7,z+.23,5.0,4,.10,'#9b9e8d')}bench(s,0,1,8,'#77735e');b(s,7,.65,6,4.4,2.5,4.4,'#5e6759');figure(s,-4,4,'#9a9987')}
}
 // wall panels for the three works in development, facing the room interior.
function constructionPanel(s){
 const width=Math.min(s.d-3,17),height=width*320/1024;
 const x=s.x-s.w/2+.735,y=9.0-height/2,z=s.z;
 const tex=textureLoader.load(constructionSign,()=>{if(ready)render()});
 tex.colorSpace=THREE.SRGBColorSpace;
 const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map:tex,side:THREE.FrontSide}));
 mesh.rotation.y=Math.PI/2;mesh.position.set(x,y+height/2,z);mesh.userData.id=s.id;scene.add(mesh);meshes.push(mesh);
 const img=new Image();img.onload=()=>{if(ready)render()};img.src=constructionSign;
 images.push({axis:'x',x,y,z,w:width,h:height,img});
}
for(const s of [A,B,D])constructionPanel(s);
const actor=createOC();let actorX=CITY_START.x,actorZ=CITY_START.z,actorHeading=0;scene.add(actor.group);actor.pose(actorX,actorZ,actorHeading);
const ambient=new THREE.HemisphereLight('#e7e9d8','#555d52',2.5);scene.add(ambient);const sun=new THREE.DirectionalLight('#fff4da',3.3);sun.position.set(45,115,35);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:1,far:230});sun.shadow.bias=-.0003;scene.add(sun);
try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;mount.appendChild(renderer.domElement);fallback.hidden=true;onState(true)}catch(e){fallback.hidden=false;onState(false)}
function resize(){w=view.clientWidth;h=view.clientHeight;if(!w||!h)return;if(renderer)renderer.setSize(w,h,false);fallback.width=w*Math.min(devicePixelRatio,1.5);fallback.height=h*Math.min(devicePixelRatio,1.5);render()}
function updateCamera(){let aspect=w/h;let size=Math.max(151,200/aspect)/zoom;camera.left=-size*aspect/2;camera.right=size*aspect/2;camera.top=size/2;camera.bottom=-size/2;camera.position.copy(cameraAnchor);camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld()}
function proj(x,y,z){let v=new THREE.Vector3(x,y,z).project(camera);return {x:(v.x+1)*w/2,y:(1-v.y)*h/2,depth:v.z}}
function rgba(hex,k){let n=parseInt(hex.slice(1),16);return 'rgb('+[16,8,0].map(shift=>Math.max(0,Math.min(255,((n>>shift)&255)*k|0))).join(',')+')'}
function fallbackDraw(){let ctx=fallback.getContext('2d');const d=fallback.width/w;ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='#171b19';ctx.fillRect(0,0,w,h);let faces=[],layer=0,elevation=0;
function face(points,color,stroke=false){let a=points.map(p=>proj(...p));faces.push({a,z:a.reduce((r,p)=>r+p.depth,0)/a.length,color,stroke,layer,elevation})}
for(let s of specs){let {x,y,z,sx,sy,sz,color,circle}=s,ux=sx/2,uz=sz/2,yt=y+sy;layer=y<.64?0:1;elevation=yt;let v=[[x-ux,y,z-uz],[x+ux,y,z-uz],[x+ux,y,z+uz],[x-ux,y,z+uz]],t=v.map(a=>[a[0],yt,a[2]]);
if(circle){let cap=[];for(let i=0;i<24;i++){let a=(i/24)*Math.PI*2;cap.push([x+ux*Math.cos(a),yt,z+uz*Math.sin(a)])}face(cap,rgba(color,1.13),true);continue}if(sy>0.15){face([v[1],v[2],t[2],t[1]],rgba(color,.63),true);face([v[2],v[3],t[3],t[2]],rgba(color,.77),true);face([v[3],v[0],t[0],t[3]],rgba(color,.90),true);face([v[0],v[1],t[1],t[0]],rgba(color,.82),true)}face(t,rgba(color,1.13),sy>.2)}
for(let a of images){if(!a.img.complete||!a.img.naturalWidth)continue;let pts=(a.axis==='x'?[[a.x,a.y+a.h,a.z+a.w/2],[a.x,a.y+a.h,a.z-a.w/2],[a.x,a.y,a.z-a.w/2],[a.x,a.y,a.z+a.w/2]]:[[a.x-a.w/2,a.y+a.h,a.z],[a.x+a.w/2,a.y+a.h,a.z],[a.x+a.w/2,a.y,a.z],[a.x-a.w/2,a.y,a.z]]).map(p=>proj(...p));faces.push({a:pts,z:pts.reduce((r,p)=>r+p.depth,0)/4,layer:1,elevation:0,img:a.img})}
layer=1;elevation=0;actor.fallbackFaces(face);
faces.sort((a,b)=>a.layer-b.layer||(a.layer===0?a.elevation-b.elevation:b.z-a.z));for(let f of faces){if(f.img){let p=f.a;ctx.save();ctx.transform(p[1].x-p[0].x,p[1].y-p[0].y,p[3].x-p[0].x,p[3].y-p[0].y,p[0].x,p[0].y);ctx.drawImage(f.img,0,0,1,1);ctx.restore();continue}ctx.beginPath();f.a.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=f.color;ctx.fill();if(f.stroke){ctx.strokeStyle='#252e2525';ctx.lineWidth=.5;ctx.stroke()}}
}
function render(){if(!w||!h)return;view.dataset.actorX=actorX.toFixed(3);view.dataset.actorZ=actorZ.toFixed(3);view.dataset.walking=String(walking);updateCamera();if(renderer)renderer.render(scene,camera);else fallbackDraw();onProjection(sites.map(s=>{let center=proj(s.x,0,s.z+s.d/2+3.1);let corners=[];for(let x of [-s.w/2,s.w/2])for(let z of [-s.d/2,s.d/2])for(let y of [0,s.roof])corners.push(proj(s.x+x,y,s.z+z));return {id:s.id,center,bounds:{left:Math.min(...corners.map(p=>p.x)),right:Math.max(...corners.map(p=>p.x)),top:Math.min(...corners.map(p=>p.y)),bottom:Math.max(...corners.map(p=>p.y))}}}));onZoom(zoom)}
// Shared camera motion for real WebGL and the projected canvas fallback.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let motionFrame=0,motionResolve=null,walking=false,followZoom=1.55;
function stopWalking(){walking=false;view.classList.remove('tracking');actor.pose(actorX,actorZ,actorHeading)}
function cancelMotion(){if(motionFrame)cancelAnimationFrame(motionFrame);motionFrame=0;stopWalking();if(motionResolve){const resolve=motionResolve;motionResolve=null;resolve(false)}}
function moveCamera(nextTarget,nextZoom,duration){
 cancelMotion();nextZoom=THREE.MathUtils.clamp(nextZoom,.72,4.2);
 if(reduceMotion.matches||!duration||(!w||!h)){target.copy(nextTarget);zoom=nextZoom;render();return Promise.resolve(true)}
 const from=target.clone(),fromZoom=zoom,start=performance.now();
 return new Promise(resolve=>{motionResolve=resolve;
  function step(now){const t=Math.min(1,(now-start)/duration);const k=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
   target.lerpVectors(from,nextTarget,k);zoom=fromZoom+(nextZoom-fromZoom)*k;render();
   if(t<1){motionFrame=requestAnimationFrame(step)}else{motionFrame=0;motionResolve=null;resolve(true)}
  }
  motionFrame=requestAnimationFrame(step);
 });
}
function zoomTo(z){if(walking){followZoom=THREE.MathUtils.clamp(z,1,2.8);return}cancelMotion();zoom=THREE.MathUtils.clamp(z,.72,4.2);render()}
function reset(){selected=null;return moveCamera(new THREE.Vector3(0,0,0),1,650)}
// Selecting from the map, the list, or the 2-D fallback follows the same
// exterior path. A cancelled walk starts the next trip from its actual position.
function select(id){
 cancelMotion();selected=id;const s=sites.find(p=>p.id===id);if(!s)return Promise.resolve(false);
 const destination=entranceFor(s),route=planRoute({x:actorX,z:actorZ},destination,sites);if(!route)return Promise.resolve(false);
 const distance=routeLength(route),duration=THREE.MathUtils.clamp(distance*30,850,4400),fromZoom=zoom;
 const finish=()=>{actorX=destination.x;actorZ=destination.z;stopWalking();render()};
 if(reduceMotion.matches||!w||!h||distance<.05){const last=routeAt(route,distance);if(distance>=.05)actorHeading=last.heading;target.set(destination.x,3,destination.z);zoom=1.55;finish();return Promise.resolve(true)}
 walking=true;followZoom=1.6;view.classList.add('tracking');const start=performance.now();let then=start,lastRender=start-50;
 return new Promise(resolve=>{motionResolve=resolve;
  function step(now){const t=Math.min(1,(now-start)/duration);
   // The viewer sees a short time-compressed transit; exact path geometry and
   // endpoint are independent of frame rate. Ease only at start/end.
   const k=t<.10?5*t*t:t>.9?1-5*(1-t)*(1-t):.05+(t-.10)*.90/.80;
   if(t===1||reduceMotion.matches){const last=routeAt(route,distance);actorHeading=last.heading;motionFrame=0;motionResolve=null;finish();resolve(true);return}
   if(now-lastRender>=30){const dt=Math.min(.09,(now-then)/1000),p=routeAt(route,distance*k);then=now;lastRender=now;actorX=p.x;actorZ=p.z;
    const angle=Math.atan2(Math.sin(p.heading-actorHeading),Math.cos(p.heading-actorHeading));actorHeading+=angle*Math.min(1,dt*12);
    const phase=(now-start)*.001*Math.PI*2*Math.min(4.5,1.8+distance/duration*32);actor.pose(actorX,actorZ,actorHeading,phase,true);
    const follow=new THREE.Vector3(actorX,3,actorZ);target.lerp(follow,1-Math.exp(-dt*5.2));zoom+=(followZoom-zoom)*(1-Math.exp(-dt*3.4));render();
   }
   motionFrame=requestAnimationFrame(step);
  }
  motionFrame=requestAnimationFrame(step);
 });
}
function zoomBy(f){if(walking){followZoom=THREE.MathUtils.clamp(followZoom*f,1,2.8);return Promise.resolve(true)}return moveCamera(target.clone(),zoom*f,220)}
const raycaster=new THREE.Raycaster();
view.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false};view.setPointerCapture(e.pointerId)});
view.addEventListener('pointermove',e=>{if(!drag)return;let dx=e.clientX-drag.lastX,dy=e.clientY-drag.lastY;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;if(drag.moved&&!walking){cancelMotion();let k=(camera.top-camera.bottom)/h;target.x-=dx*k;target.z-=dy*k;target.x=THREE.MathUtils.clamp(target.x,-85,85);target.z=THREE.MathUtils.clamp(target.z,-65,65);render()}drag.lastX=e.clientX;drag.lastY=e.clientY});
view.addEventListener('pointerup',e=>{if(!drag)return;let was=drag;drag=null;if(was.moved)return;let rect=view.getBoundingClientRect(),px=e.clientX-rect.left,py=e.clientY-rect.top;if(renderer){raycaster.setFromCamera(new THREE.Vector2(px/w*2-1,-py/h*2+1),camera);let hit=raycaster.intersectObjects(meshes,false)[0];if(hit){onSelect(hit.object.userData.id);return}}let closest=sites.map(s=>({id:s.id,p:proj(s.x,s.roof/2,s.z)})).sort((a,b)=>Math.hypot(a.p.x-px,a.p.y-py)-Math.hypot(b.p.x-px,b.p.y-py))[0];if(Math.hypot(closest.p.x-px,closest.p.y-py)<75*zoom)onSelect(closest.id)});
view.addEventListener('pointercancel',()=>drag=null);view.addEventListener('wheel',e=>{e.preventDefault();zoomTo(zoom*(e.deltaY>0?.92:1.08))},{passive:false});
new ResizeObserver(resize).observe(view);ready=true;resize();return {render,reset,select,zoomBy,resize,cancelMotion,actorPosition:()=>({x:actorX,z:actorZ,walking}),getPath:id=>{const s=sites.find(v=>v.id===id);return s&&planRoute({x:actorX,z:actorZ},entranceFor(s),sites)}};
}
