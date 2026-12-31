// Walkable paths use a visibility grid of exterior paths around room footprints.
// A path may start midway along another path when the visitor changes targets.
export const ENTRY_CLEARANCE = 2.35;
export const CITY_START = Object.freeze({x:0,z:21});
export const entranceFor = s => ({x:s.x,z:s.z+s.d/2+ENTRY_CLEARANCE});
const uniq = xs => [...new Set(xs)].sort((a,b)=>a-b);
const eps=.0001;
const footprints = sites => sites.map(s=>({l:s.x-s.w/2-1.6,r:s.x+s.w/2+1.6,t:s.z-s.d/2-1.6,b:s.z+s.d/2+1.6}));
function inside(x,z,b){return x>b.l+eps&&x<b.r-eps&&z>b.t+eps&&z<b.b-eps}
export function clearSegment(a,b,sites){
 const fp=footprints(sites);
 if(Math.abs(a.x-b.x)<eps){const t=Math.min(a.z,b.z),d=Math.max(a.z,b.z);return !fp.some(o=>a.x>o.l+eps&&a.x<o.r-eps&&t<o.b-eps&&d>o.t+eps)}
 if(Math.abs(a.z-b.z)<eps){const l=Math.min(a.x,b.x),r=Math.max(a.x,b.x);return !fp.some(o=>a.z>o.t+eps&&a.z<o.b-eps&&l<o.r-eps&&r>o.l+eps)}
 return false;
}
export function planRoute(start,dest,sites){
 if(Math.hypot(start.x-dest.x,start.z-dest.z)<eps)return [{...start}];
 const xs=uniq([-84,-42,0,42,84,start.x,dest.x,...sites.map(s=>s.x)]),zs=uniq([-63,-21,21,63,start.z,dest.z]);
 const fp=footprints(sites),nodes=[];
 for(const x of xs)for(const z of zs)if(!fp.some(b=>inside(x,z,b)))nodes.push({x,z});
 const key=p=>`${p.x},${p.z}`, map=new Map(nodes.map((p,i)=>[key(p),i])),startIndex=map.get(key(start)),endIndex=map.get(key(dest));
 if(startIndex===undefined||endIndex===undefined)return null;
 const distances=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),seen=new Set();distances[startIndex]=0;
 while(seen.size<nodes.length){let i=-1;for(let j=0;j<nodes.length;j++)if(!seen.has(j)&&(i===-1||distances[j]<distances[i]))i=j;
 if(i<0||!Number.isFinite(distances[i]))return null;
 if(i===endIndex)break;seen.add(i);
 const a=nodes[i];for(let j=0;j<nodes.length;j++){if(seen.has(j)||j===i)continue;const b=nodes[j];if(!clearSegment(a,b,sites))continue;const v=distances[i]+Math.hypot(a.x-b.x,a.z-b.z);if(v+eps<distances[j]){distances[j]=v;prev[j]=i}}
 }
 const route=[];for(let i=endIndex;i>=0;i=prev[i])route.unshift(nodes[i]);
 if(key(route[0])!==key(start))return null;
 for(let i=route.length-2;i>0;i--){const a=route[i-1],b=route[i],c=route[i+1];if((a.x===b.x&&b.x===c.x)||(a.z===b.z&&b.z===c.z))route.splice(i,1)}
 return route;
}
export function routeLength(route){return route.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-route[i].x,p.z-route[i].z),0)}
export function routeAt(route,distance){
 if(route.length===1)return {...route[0],heading:0};
 let left=Math.max(0,distance);
 for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);
 if(left<=len||i===route.length-1){const k=Math.max(0,Math.min(1,left/Math.max(len,eps)));return {x:a.x+dx*k,z:a.z+dz*k,heading:Math.atan2(dx,dz)}}left-=len;
 }
 return {...route[0],heading:0};
}