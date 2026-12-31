import * as THREE from '../../vendor/three.module.js';
// Low-poly translation of the user's clerical OC: compact curls, pale choir
// oversmock, dark high collar/trousers and a small cross on the upper back.
// Inspired by the two original OC drawings do9.png and e772f7...png; not an
// assertion of a recovered rig or exact face. All geometry is new and tiny.
export function createOC(){
 const group=new THREE.Group(), rig=new THREE.Group();group.name='OC / archive walker';group.add(rig);
 const cloth=new THREE.MeshStandardMaterial({color:'#b8b8aa',roughness:.95,flatShading:true});
 const mantle=new THREE.MeshStandardMaterial({color:'#c6c5b8',roughness:.96,flatShading:true});
 const dark=new THREE.MeshStandardMaterial({color:'#38403b',roughness:.95,flatShading:true});
 const skin=new THREE.MeshStandardMaterial({color:'#b8ad96',roughness:.95,flatShading:true});
 const hair=new THREE.MeshStandardMaterial({color:'#6e6252',roughness:.98,flatShading:true});
 const mats=[cloth,mantle,dark,skin,hair];
 function mesh(g,m,p,x,y,z){const obj=new THREE.Mesh(g,m);obj.position.set(x,y,z);obj.castShadow=true;obj.receiveShadow=true;p.add(obj);return obj}
 function oval(p,x,y,z,sx,sy,sz,m,detail=0){const obj=mesh(new THREE.IcosahedronGeometry(1,detail),m,p,x,y,z);obj.scale.set(sx,sy,sz);return obj}
 function box(p,x,y,z,sx,sy,sz,m){return mesh(new THREE.BoxGeometry(sx,sy,sz),m,p,x,y,z)}
 function rings(levels,n=8){const v=[],idx=[];for(const [y,x,z] of levels){for(let i=0;i<n;i++){const a=i/n*Math.PI*2;v.push(Math.cos(a)*x,y,Math.sin(a)*z)}}for(let j=0;j<levels.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;idx.push(a,c,b,b,c,d)}const bot=v.length/3,top=bot+1;v.push(0,levels[0][0],0,0,levels.at(-1)[0],0);for(let i=0;i<n;i++){idx.push(bot,i,(i+1)%n);const k=(levels.length-1)*n;idx.push(top,k+(i+1)%n,k+i)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals();return geo}
 // Height is 3.75 scene units (the existing room's seated and standing figures
 // use the same approximately human scale). Feet contact the exterior street.
 mesh(rings([[1.1,.55,.31],[1.55,.48,.29],[2.12,.34,.23],[2.75,.41,.25],[2.92,.36,.19]]),cloth,rig,0,0,0);
 mesh(rings([[2.43,.50,.29],[2.62,.58,.30],[2.85,.49,.23],[3.02,.18,.15]]),mantle,rig,0,0,0);
 mesh(new THREE.CylinderGeometry(.13,.15,.25,8),dark,rig,0,3.04,0);
 // The face is deliberately featureless in the simulated CCTV feed.
 oval(rig,0,3.35,.03,.24,.31,.23,skin,1);
 oval(rig,0,3.53,-.075,.28,.22,.25,hair,1);
 for(const [x,y,z,s] of [[-.19,3.61,.10,.13],[0,3.68,.04,.14],[.17,3.61,.1,.13],[-.23,3.48,-.07,.12],[.23,3.48,-.07,.12],[-.1,3.58,-.26,.12],[.1,3.58,-.26,.12]])oval(rig,x,y,z,s,s*.86,s,hair,0);
 // Insignia on the back of the draped oversmock, as visible in do9.png.
 box(rig,0,2.50,-.302,.069,.42,.025,dark);box(rig,0,2.63,-.315,.27,.065,.025,dark);
 const legs=[],arms=[];
 for(const sign of [-1,1]){
  const leg=new THREE.Group();leg.position.set(sign*.18,1.63,0);rig.add(leg);
  mesh(new THREE.CylinderGeometry(.115,.145,.75,6),dark,leg,0,-.375,0);
  const lower=new THREE.Group();lower.position.y=-.75;leg.add(lower);
  mesh(new THREE.CylinderGeometry(.095,.12,.65,6),dark,lower,0,-.325,0);
  box(lower,0,-.75,.105,.23,.22,.43,dark);legs.push({upper:leg,lower});
  const arm=new THREE.Group();arm.position.set(sign*.45,2.73,0);arm.rotation.z=sign*.12;rig.add(arm);
  mesh(rings([[-.77,.16,.17],[-.49,.21,.23],[-.15,.22,.21],[.04,.12,.13]]),mantle,arm,0,0,0);
  oval(arm,0,-.92,.012,.09,.16,.105,skin,0);arms.push(arm);
 }
 function pose(x,z,heading,phase=0,walking=false){
  group.position.set(x,-.75,z);group.rotation.y=heading;rig.position.y=walking?.036*Math.abs(Math.sin(phase*2)):0;
  legs.forEach(({upper,lower},i)=>{const a=walking?Math.sin(phase+i*Math.PI):0;upper.rotation.x=a*.51;lower.rotation.x=walking?Math.max(0,-a)*.68:0});
  arms.forEach((a,i)=>{a.rotation.x=walking?-Math.sin(phase+i*Math.PI)*.30:0});
  group.updateMatrixWorld(true);
 }
 function fallbackFaces(face){
  group.traverse(o=>{if(!o.isMesh)return;const attr=o.geometry.getAttribute('position'),index=o.geometry.getIndex(),count=index?index.count:attr.count,color='#'+o.material.color.getHexString();const a=new THREE.Vector3();
  for(let i=0;i<count;i+=3){const p=[];for(let j=i;j<i+3;j++){a.fromBufferAttribute(attr,index?index.getX(j):j).applyMatrix4(o.matrixWorld);p.push([a.x,a.y,a.z])}face(p,color,false)}
  });
 }
 return {group,pose,fallbackFaces};
}