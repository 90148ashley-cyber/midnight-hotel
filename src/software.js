// 相容模式：仍使用 Three.js 的立體網格、世界矩陣和透視鏡頭，
// 只由 Canvas 2D 投影多邊形，不依賴 WebGL；可在停用 GPU 的瀏覽器使用。
import * as T from '../lib/three.module.js';
const normal=new T.Vector3(),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),center=new T.Vector3(),view=new T.Vector3(),light=new T.Vector3(.4,.8,.55).normalize(),matrix=new T.Matrix4(),inv=new T.Matrix4();
const cubePts=[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]];
const cubeFaces=[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]];
const cache=new WeakMap();
function polys(geo){if(cache.has(geo))return cache.get(geo);let data;if(geo.type==='BoxGeometry')data={pts:cubePts,faces:cubeFaces};else if(geo.type==='PlaneGeometry'){let w=geo.parameters.width/2,h=geo.parameters.height/2;data={pts:[[-w,-h,0],[w,-h,0],[w,h,0],[-w,h,0]],faces:[[0,1,2,3]]}}else{let pos=geo.attributes.position,pts=[],faces=[];for(let i=0;i<pos.count;i++)pts.push([pos.getX(i),pos.getY(i),pos.getZ(i)]);let idx=geo.index;for(let i=0;i<(idx?idx.count:pos.count);i+=3)faces.push(idx?[idx.getX(i),idx.getX(i+1),idx.getX(i+2)]:[i,i+1,i+2]);data={pts,faces}}cache.set(geo,data);return data}
export class SoftwareRenderer{
 constructor(){this.domElement=document.createElement('canvas');this.ctx=this.domElement.getContext('2d',{alpha:false});this.ratio=1;this.shadowMap={};this.isSoftware=true;this.last=0}
 setPixelRatio(r){this.ratio=Math.min(r,1)}
 setSize(w,h){this.domElement.width=Math.max(1,w*this.ratio);this.domElement.height=Math.max(1,h*this.ratio);this.domElement.style.width=w+'px';this.domElement.style.height=h+'px'}
 dispose(){}
 render(scene,camera){const now=performance.now();if(now-this.last<38)return;this.last=now;let {ctx}=this,W=this.domElement.width,H=this.domElement.height;ctx.fillStyle='#262429';ctx.fillRect(0,0,W,H);scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);camera.matrixWorldInverse.copy(camera.matrixWorld).invert();matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);let list=[];
 scene.traverseVisible(obj=>{if(!obj.isMesh||!obj.geometry||!obj.material)return;const m=obj.material,geo=obj.geometry,d=polys(geo),pts=d.pts.map(p=>new T.Vector3(...p).applyMatrix4(obj.matrixWorld)),ps=pts.map(p=>{let r=p.clone().applyMatrix4(matrix);let depth=-p.clone().applyMatrix4(camera.matrixWorldInverse).z;return [(r.x*.5+.5)*W,(-r.y*.5+.5)*H,depth]});let color=m.color?new T.Color().copy(m.color).convertLinearToSRGB():new T.Color(0xffffff);let base=[color.r*255,color.g*255,color.b*255];
 for(let f of d.faces){if(f.some(i=>ps[i][2]<.07))continue;v1.subVectors(pts[f[1]],pts[f[0]]);v2.subVectors(pts[f[2]],pts[f[0]]);normal.crossVectors(v1,v2).normalize();center.set(0,0,0);f.forEach(i=>center.add(pts[i]));center.multiplyScalar(1/f.length);view.subVectors(camera.position,center);if(normal.dot(view)<=0)continue;let coords=f.map(i=>ps[i]);if(coords.every(P=>P[0]<-20)||coords.every(P=>P[0]>W+20)||coords.every(P=>P[1]<-20)||coords.every(P=>P[1]>H+20))continue;
 let shade=.69+Math.max(0,normal.dot(light))*.34;if(m.emissive&&m.emissive.getHex())shade=1.15;let depth=coords.reduce((s,p)=>s+p[2],0)/coords.length;let tint=Math.max(0,Math.min(.35,(depth-20)/55));let rgb=base.map((x,i)=>Math.round(Math.min(255,x*shade)*(1-tint)+[40,38,43][i]*tint));list.push({coords,depth,order:obj.renderOrder||0,c:'rgb('+rgb.join(',')+')',tex:m.map?.image})}});
 list.sort((a,b)=>a.order-b.order||b.depth-a.depth);
 for(let f of list){let p=f.coords;ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();ctx.fillStyle=f.c;ctx.fill();ctx.strokeStyle=f.c;ctx.lineWidth=.55;ctx.stroke();if(f.tex){let xs=p.map(v=>v[0]),ys=p.map(v=>v[1]),x=Math.min(...xs),y=Math.min(...ys);ctx.save();ctx.clip();try{ctx.drawImage(f.tex,x,y,Math.max(...xs)-x,Math.max(...ys)-y)}catch{}ctx.restore()}}
 }
}
