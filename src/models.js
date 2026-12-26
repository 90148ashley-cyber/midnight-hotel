import * as T from '../lib/three.module.js';
const mats=new Map(), cube=new T.BoxGeometry(1,1,1), sphere=new T.SphereGeometry(1,12,8);
export const palette={wood:0x63442e,wood2:0x8c6240,trim:0x382b23,brass:0xc3a163,cream:0xcab58c,wine:0x773c44,green:0x435d52,blue:0x344454};
export function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.85,metalness:0}));return mats.get(c)}
export function box(p,x,y,z,w,h,d,c){const m=new T.Mesh(cube,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);m.castShadow=true;m.receiveShadow=true;return m}
function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function cyl(p,x,y,z,r,h,c,segments=12){const m=new T.Mesh(new T.CylinderGeometry(r,r,h,segments),mat(c));m.position.set(x,y,z);p.add(m);m.castShadow=true;return m}
function glass(p,x,y,z,w,h,d){const m=box(p,x,y,z,w,h,d,0xffdd97);m.material=new T.MeshStandardMaterial({color:0xffd48e,emissive:0xd69138,emissiveIntensity:.75,roughness:.5});return m}
export const defaults={name:'小偵探',body:'a',skin:'#e5b08b',hair:'#493026',style:'short',shirt:'vest',color:'#765040',pants:'trousers',shoes:'boots',eyes:'#3d3127',makeup:'none',acc:'none'};
const presets={
 ellie:{...defaults,name:'艾莉',body:'b',style:'bun',hair:'#6b402b',shirt:'uniform',color:'#623c44',pants:'skirt',acc:'bow'},
 noah:{...defaults,name:'諾亞',style:'short',hair:'#493b2d',shirt:'coat',color:'#927451',acc:'detective',pants:'trousers'},
 oscar:{...defaults,name:'奧斯卡',skin:'#d1aa8b',style:'short',hair:'#b0aaa0',shirt:'vest',color:'#456458',acc:'glasses'},
 guest:{...defaults,style:'bob',body:'b',shirt:'coat',color:'#415d64',pants:'skirt',hair:'#37291f',acc:'hat'}
};
export function character(p,kind='player',config={}) {
 const a={...defaults,...(presets[kind]||{}),...config};const root=group(p),body=group(root),skin=a.skin,hair=a.hair,col=a.color,shirt=a.shirt,skirt=a.pants==='skirt';
 const torso=group(body,0,.92,0), head=group(body,0,1.78,0);
 // Small block segments form a stepped, sculpted voxel silhouette.
 box(torso,0,0,0,.72,.65,.40,col); box(torso,0,.30,.02,.61,.15,.42,col);
 box(torso,0,.15,.225,.25,.48,.055,0xe7d8b7);box(torso,0,.24,.27,.11,.18,.04,0x6e343b);
 for(let i=0;i<3;i++)box(torso,.025,-.02-i*.12,.25,.045,.045,.04,palette.brass);
 if(shirt==='coat'||shirt==='uniform'||shirt==='royal'){box(torso,-.25,-.38,.005,.28,.45,.46,col);box(torso,.25,-.38,.005,.28,.45,.46,col);box(torso,-.20,.12,.26,.14,.35,.04,0x3d2923);box(torso,.20,.12,.26,.14,.35,.04,0x3d2923)}
 box(torso,0,-.27,0,.76,.09,.44,0x3f2c24);box(torso,0,-.27,.24,.12,.09,.04,palette.brass);
 if(skirt){box(body,0,.48,0,.88,.46,.48,col);box(body,0,.28,0,.98,.12,.54,col);for(let i=-2;i<=2;i++)box(body,i*.16,.48,.247,.045,.35,.025,0x513640)}
 const arms=[],legs=[];
 for(const s of [-1,1]){
  const arm=group(body,s*.47,1.17,0);box(arm,0,-.15,0,.24,.33,.27,shirt==='vest'?0xe1d4ba:col);box(arm,0,-.36,0,.22,.22,.23,shirt==='vest'?0xe1d4ba:col);box(arm,0,-.50,0,.21,.18,.22,skin);box(arm,0,-.38,.127,.21,.07,.03,0xc5b49b);arms.push(arm);
  const leg=group(body,s*.20,.57,0);box(leg,0,-.16,0,.28,.35,.29,skirt?0x493c32:0x423b34);box(leg,0,-.39,0,.26,.18,.28,a.shoes==='shoes'?0x392d2a:0x463025);box(leg,0,-.49,.065,.32,.15,.40,0x30251f);legs.push(leg)
 }
 box(head,0,0,0,.83,.76,.75,skin);box(head,0,-.37,.02,.68,.11,.65,skin);box(head,0,.38,-.03,.86,.15,.81,hair);
 box(head,0,.14,-.36,.88,.46,.13,hair);box(head,-.43,.13,-.03,.12,.46,.70,hair);box(head,.43,.13,-.03,.12,.46,.70,hair);
 box(head,-.23,.27,.36,.36,.18,.12,hair);box(head,.21,.32,.36,.32,.12,.12,hair);
 if(a.style==='bob'||a.style==='long'||a.style==='bun'||a.style==='pony'){box(head,0,-.17,-.37,.9,a.style==='long'?.90:.53,.18,hair);box(head,-.42,-.14,.02,.14,.5,.66,hair);box(head,.42,-.14,.02,.14,.5,.66,hair)}
 if(a.style==='bun')box(head,0,.56,-.23,.5,.35,.5,hair);
 if(a.style==='pony')box(head,0,-.35,-.54,.32,.62,.3,hair);
 const eyes=[];for(const s of [-1,1]){box(head,s*.47,-.04,.02,.13,.22,.19,skin);const e=box(head,s*.18,.01,.389,.12,.17,.035,a.eyes);eyes.push(e);box(head,s*.18+.025,.06,.412,.035,.045,.015,0xffffff);box(head,s*.18,.14,.39,.14,.035,.027,hair);if(a.makeup!=='none')box(head,s*.29,-.13,.39,.12,.06,.017,0xcc8588)}
 box(head,0,-.10,.398,.09,.10,.09,skin);box(head,0,-.24,.391,.14,.035,.03,a.makeup==='lip'?0x984a57:0x744a3d);
 if(a.acc==='glasses'||kind==='oscar'){for(const s of [-1,1]){for(const t of [-1,1]){box(head,s*.20+t*.115,.015,.43,.04,.24,.04,palette.brass);box(head,s*.20,.015+t*.10,.43,.23,.04,.04,palette.brass)}}box(head,0,.04,.43,.14,.03,.04,palette.brass)}
 if(kind==='oscar'){box(head,0,-.17,.432,.33,.075,.09,0xbbb4a8)}
 if(a.acc==='detective'||a.acc==='hat'||a.acc==='topHat'){box(head,0,.46,0,1.0,.09,.85,col);box(head,0,.56,-.04,.75,a.acc==='topHat'?.42:.23,.68,col);box(head,0,.48,.47,.68,.075,.28,col);if(a.acc==='detective'){box(head,0,.48,-.47,.68,.075,.28,col);box(head,0,.69,-.04,.055,.07,.68,0x503b2e);for(let i=-2;i<=2;i++)box(head,i*.15,.675,-.03,.03,.025,.66,0xa78b63)}}
 if(a.acc==='bow'){box(head,.35,.24,.37,.2,.14,.12,0x98616b);box(head,.35,.24,.44,.06,.09,.03,0xdbb77a)}
 if(kind==='noah'){box(arms[1],.1,-.52,.15,.09,.08,.34,0x563a28);box(arms[1],.1,-.46,.31,.16,.15,.16,0x816044)}
 if(kind==='player'){box(torso,0,-.02,-.32,.5,.48,.24,0x946e40);box(torso,0,.15,-.46,.43,.14,.05,0xbc9359);box(torso,0,.02,-.48,.08,.07,.04,palette.brass)}
 if(a.body==='b'){torso.scale.x=.88;head.scale.x=.95;for(const arm of arms)arm.position.x*=.90}if(shirt==='royal'){box(torso,0,.27,.26,.67,.11,.06,palette.brass);for(const s of [-1,1])box(torso,s*.31,-.10,.26,.035,.51,.035,palette.brass);box(torso,0,-.38,-.15,.80,.52,.18,0x713d42)}root.userData={body,head,arms,legs,eyes,kind,phase:0};return root
}
export function animateCharacter(r,dt,speed=0,action=''){const d=r.userData;d.phase+=dt*(speed?speed*3.2+4:2);const w=speed?Math.sin(d.phase)*Math.min(.68,speed*.19):0;d.arms[0].rotation.x=w;d.arms[1].rotation.x=-w;d.legs[0].rotation.x=-w;d.legs[1].rotation.x=w;d.body.position.y=speed?Math.abs(Math.sin(d.phase))*.065:Math.sin(d.phase)*.018;d.body.rotation.x=speed>4?.09:0;d.head.rotation.z=action==='think'?.12:0;if(action==='pickup'){d.body.rotation.x=.32;d.arms[1].rotation.x=-1.1}if(action==='celebrate'){d.arms[0].rotation.x=-2.4;d.arms[1].rotation.x=-2.4;d.body.position.y=Math.abs(Math.sin(d.phase*3))*.5}if(action==='read'){d.arms[0].rotation.x=-.9;d.arms[1].rotation.x=-.9;d.head.rotation.x=.18}else d.head.rotation.x=0;let blink=Math.sin(d.phase*.51)>0.997;d.eyes.forEach(e=>e.scale.y=blink?.025:.17)}
export function cat(p,upright=false){if(upright){const r=group(p),b=group(r);box(b,0,.72,0,.47,.67,.35,0x292a2f);box(b,0,.73,.19,.29,.47,.04,0x8b6b42);box(b,0,1.31,0,.64,.59,.57,0x25262d);for(let s of [-1,1]){box(b,s*.23,1.67,-.01,.19,.24,.20,0x25262d);box(b,s*.23,1.66,.12,.10,.14,.03,0xbb868a);box(b,s*.17,1.35,.30,.13,.14,.035,0xe5b755);box(b,s*.17,1.35,.326,.04,.1,.03,0x28211b);box(b,s*.36,.75,0,.17,.49,.20,0x292a2f);box(b,s*.15,.25,.03,.22,.30,.24,0x292a2f);box(b,s*.15,.10,.10,.26,.15,.36,0x25262d)}box(b,0,1.21,.32,.1,.07,.06,0x9e666c);box(b,0,1.02,.15,.48,.12,.46,0x813d48);box(b,0,.98,.39,.11,.13,.07,palette.brass);box(b,0,1.65,0,.77,.08,.65,0x9c7a4f);box(b,0,1.77,0,.59,.18,.52,0x81633e);box(b,0,1.67,.37,.53,.06,.19,0x9c7a4f);const tail=group(b,0,.44,-.2);box(tail,0,.16,-.27,.15,.20,.52,0x292a2f);r.userData={b,legs:[],tail,t:0,upright:true};return r}const r=group(p),b=group(r);box(b,0,.35,0,.43,.38,.76,0x292a2f);box(b,0,.57,.39,.55,.49,.46,0x25262d);for(const s of [-1,1]){box(b,s*.18,.86,.38,.17,.23,.19,0x292a30);box(b,s*.18,.86,.49,.09,.14,.035,0xbb868a);box(b,s*.145,.62,.63,.12,.13,.035,0xe5b755);box(b,s*.145,.62,.653,.035,.1,.015,0x28211b)}box(b,0,.51,.649,.09,.07,.05,0x9e666c);box(b,0,.42,.23,.45,.1,.49,0x813d48);box(b,0,.39,.48,.12,.15,.1,palette.brass);box(b,0,.82,.42,.62,.07,.55,0x9c7a4f);box(b,0,.9,.4,.45,.12,.4,0x81633e);box(b,0,.83,.72,.39,.05,.16,0x9c7a4f);const legs=[];for(const x of [-.15,.15])for(const z of [-.23,.23]){const l=group(b,x,.24,z);box(l,0,-.11,0,.13,.25,.14,0x24252a);legs.push(l)}const tail=group(b,0,.39,-.38);box(tail,0,.13,-.15,.13,.13,.48,0x292a2f);box(tail,0,.25,-.37,.13,.24,.13,0x292a2f);r.userData={b,legs,tail,t:0};return r}
export function animateCat(r,dt,speed,stand=false){const d=r.userData;d.t+=dt*5;d.tail.rotation.z=Math.sin(d.t)*.3;d.legs.forEach((l,i)=>l.rotation.x=speed?Math.sin(d.t*2+i*Math.PI/2)*.65:0);d.b.rotation.x=d.upright?0:stand?-1.05:0;d.b.position.y=d.upright?Math.sin(d.t*.6)*.022:stand?.35:0}
export function textTexture(text,color='#e8c78f',bg='#32271d'){const c=document.createElement('canvas');c.width=512;c.height=128;let x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,512,128);x.strokeStyle='#a98b58';x.lineWidth=6;x.strokeRect(8,8,496,112);x.fillStyle=color;x.textAlign='center';x.textBaseline='middle';x.font='bold 47px serif';x.fillText(text,256,65,475);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function sign(p,x,y,z,text,w=2){const m=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map:textTexture(text)}));m.position.set(x,y,z);p.add(m)}
function lamp(p,x,z,y=0){box(p,x,y+.05,z,.46,.1,.46,palette.trim);cyl(p,x,y+.80,z,.06,1.5,palette.brass);box(p,x,y+1.54,z,.5,.08,.5,palette.brass);glass(p,x,y+1.76,z,.39,.42,.39);box(p,x,y+2.0,z,.56,.09,.56,palette.brass)}
function wallLamp(p,x,z){box(p,x,2.7,z,.2,.52,.2,palette.brass);glass(p,x,2.95,z+.22,.33,.39,.3);box(p,x,3.19,z+.22,.43,.07,.38,palette.brass)}
function bookshelf(p,x,z,w=2.6){box(p,x,1.55,z,w,3.1,.55,palette.wood);for(let y of [.32,1.1,1.9,2.7]){box(p,x,y,z+.02,w-.1,.1,.67,palette.trim);for(let j=0;j<Math.floor(w/.19)-1;j++){let h=.38+((j*7)%5)*.04;box(p,x-w/2+.2+j*.18,y+.06+h/2,z+.17,.14,h,.34,[palette.wine,palette.green,palette.blue,0xa08355,0x695b3e][j%5])}}}
function table(p,x,z,w=2,d=1.2){box(p,x,.87,z,w,.15,d,palette.wood2);for(let sx of [-1,1])for(let sz of [-1,1])box(p,x+sx*(w/2-.19),.4,z+sz*(d/2-.16),.15,.8,.15,palette.trim)}
function couch(p,x,z,w=2.6){box(p,x,.28,z,w,.5,1.05,palette.trim);box(p,x,.6,z,w-.3,.35,.84,palette.wine);box(p,x,.95,z-.44,w,1,.21,palette.wine);for(let s of [-1,1])box(p,x+s*(w/2-.12),.77,z,.30,.56,1.03,0x68323b);for(let i=-1;i<=1;i++)box(p,x+i*.72,.81,z-.2,.54,.11,.49,0x9c615d)}
function rug(p,x,z,w,d){box(p,x,.028,z,w,.045,d,0x713d42).renderOrder=-20;box(p,x,.054,z,w-.20,.02,d-.20,0xb38d55).renderOrder=-19;box(p,x,.07,z,w-.43,.02,d-.43,0x753e44).renderOrder=-18;for(let i=0;i<4;i++)box(p,x+(i-1.5)*w/5,.085,z,.12,.013,d*.75,0x98604f).renderOrder=-17}
function plant(p,x,z){cyl(p,x,.24,z,.3,.46,0x865c40,8);for(let i=0;i<8;i++){const a=i*Math.PI/4;const l=box(p,x+Math.cos(a)*.23,.69+(i%3)*.19,z+Math.sin(a)*.23,.28,.55,.16,i%2?0x405a40:0x647c4c);l.rotation.z=Math.cos(a)*.6;l.rotation.x=Math.sin(a)*.6}}
function picture(p,x,y,z){box(p,x,y,z,1.1,.9,.12,palette.brass);box(p,x,y,z+.075,.94,.74,.04,0x343f37);box(p,x-.18,y-.04,z+.11,.26,.38,.03,0x998967);box(p,x+.18,y+.06,z+.11,.18,.48,.03,0x7f6547)}
function door(p,x,z,title){box(p,x,1.5,z,1.8,3,.2,palette.trim);box(p,x,1.5,z+.12,1.48,2.74,.13,palette.wood2);for(let y of [.7,1.95]){box(p,x,y,z+.20,1.20,.85,.05,palette.trim);box(p,x,y,z+.23,1.02,.65,.04,palette.wood)}box(p,x+.53,1.36,z+.27,.12,.12,.15,palette.brass);sign(p,x,2.55,z+.23,title,1.1)}
function gear(p,x,y,z,r){let g=group(p,x,y,z);let disc=cyl(g,0,0,0,r,.15,palette.brass,24);disc.rotation.x=Math.PI/2;for(let i=0;i<12;i++){let a=i*Math.PI/6;let b=box(g,Math.cos(a)*r,Math.sin(a)*r,0,r*.24,r*.24,.18,palette.brass);b.rotation.z=a}let c=cyl(g,0,0,.12,r*.34,.16,palette.trim,12);c.rotation.x=Math.PI/2;return g}
export const coords={1:{ellie:[-5,-5],register:[-8,0],ledger:[7.3,0.5],portrait:[1.9,-7.1],mail:[5,-6],shard1:[4,-3],exit:[0,-7.0],side1:[-7,5],fish:[5,5],guest:[-3,5]},2:{noah:[-5,-4],room:[0,-7],letter1:[-7,-1],letter2:[1,0],letter3:[7,2],safe:[5,-5],shard2:[6,-2],side2:[-7,5],fish:[-2,6],guest:[3,5]},3:{oscar:[-5,-4],gear1:[-7,1],gear2:[1,4],gear3:[7,1],manual:[-2.5,1.3],clock:[1,-6],shard3:[4,-3],secret:[-8,-6],zero:[-4.2,-7],fish:[6,6],side3:[-6,5]},0:{boss:[0,-4],photo:[-6,0],hidden:[6,-7],exit0:[0,7]}};
export function floorScene(p,floor){
 const g=group(p),coll=[],walls=[],moving=[];const addColl=(x,z,w,d)=>coll.push({x,z,w,d});
 // Continuous planked floor, paneled walls, brass trim and shared staircase/elevator.
 box(g,0,-.18,0,22,.35,18,0x533c2b).renderOrder=-30;
 for(let z=-8.75;z<9;z+=.5){for(let x=-10.5;x<11;x+=2.1)box(g,x+(Math.round(z*2)%2)*.18,.003,z,2.08,.04,.47,[0x775338,0x825c40,0x6a4b34,0x8c6344][Math.abs(Math.round((x+z)*3))%4]).renderOrder=-25}
 const wall=(x,z,w,d)=>{let a=group(g,x,0,z);box(a,0,1.9,0,w,3.8,d,0x695b48);box(a,0,.55,0,w+.04,1.1,d+.08,palette.wood);box(a,0,1.15,0,w+.08,.13,d+.13,palette.trim);box(a,0,3.65,0,w+.13,.22,d+.13,palette.trim);for(let i=0;i<Math.floor(Math.max(w,d)/1.2);i++){if(w>d)box(a,-w/2+.6+i*1.2,2.3,.14,.055,2.2,.04,0x8a7659);else box(a,.14,2.3,-d/2+.6+i*1.2,.04,2.2,.055,0x8a7659)}walls.push(a);return a}
 wall(0,-9,22,.28);wall(-11,0,.28,18);wall(11,0,.28,18);wall(0,9,22,.28);
 for(let x of [-8,-4,0,4,8])wallLamp(g,x,-8.7);
 for(let x of [-7,-2,3,7])picture(g,x,2.4,-8.78);
 for(let z of [-4.7,1.7,6.4])for(let x of [-10.76,10.76]){const win=group(g,x,2.3,z);win.rotation.y=x<0?Math.PI/2:-Math.PI/2;box(win,0,0,0,1.64,1.74,.12,palette.trim);box(win,0,0,.08,1.42,1.52,.06,0x36495e);for(let j of [-1,1])box(win,j*.55,0,.15,.22,1.58,.12,0x713d42);box(win,0,0,.13,.055,1.45,.06,palette.brass);box(win,0,0,.13,1.39,.06,.06,palette.brass);box(win,0,-.83,.15,1.75,.12,.28,palette.wood2)}
 rug(g,0,2,5.0,9);plant(g,-9,-7.6);plant(g,9,7);
 if(floor!==0){
  // The door leads to a separate, physically walkable two-landing stairwell.
  door(g,-9.1,-8.72,'樓梯');sign(g,-9.1,3.45,-8.62,'STAIRWELL',2.0);
  box(g,-9.1,.08,-7.3,2.0,.15,2.1,palette.wood2);
  for(let i=0;i<2;i++){box(g,-9.1,.06+i*.055,-6.12-i*.32,2.0,.12+i*.11,.32,palette.wood2)}
  // Bronze lintel, railing and carpet make the stairwell entry readable.
  for(let x of [-10.15,-8.05]){box(g,x,.65,-7.2,.10,1.28,2.6,palette.trim);box(g,x,1.32,-7.2,.13,.13,2.70,palette.brass)}
  const e=group(g,8.4,0,-8.52);box(e,0,1.7,0,2.6,3.4,.35,palette.trim);box(e,0,1.6,.22,2.18,3.0,.2,0x29302e);const dl=box(e,-.53,1.61,.36,1.03,2.76,.13,0x98774a),dr=box(e,.53,1.61,.36,1.03,2.76,.13,0x98774a);for(let s of [-1,1])for(let i=0;i<3;i++)box(e,s*(.18+i*.35),1.64,.45,.045,2.65,.05,0x4d4030);sign(g,8.4,3.55,-8.25,'LIFT • '+floor,2.2);g.userData.lift=[dl,dr];
 }
 if(floor===1){rug(g,-5,-3,6,5);table(g,-5,-6.6,5,1.35);addColl(-5,-6.6,5,1.35);box(g,-5,.45,-6.6,4.9,.86,1.2,palette.wood);sign(g,-5,1.25,-5.87,'RECEPTION',3.2);lamp(g,-7,-6.6,.9);box(g,-3,.97,-6.6,.7,.07,.5,0xe8d5ae);bookshelf(g,4.9,-8.32,4.1);addColl(4.9,-8.32,4.1,.65);couch(g,-7.7,4);addColl(-7.7,4,2.6,1.1);table(g,-7.7,5.8,1.7,.85);addColl(-7.7,5.8,1.7,.85);couch(g,7.8,4);addColl(7.8,4,2.6,1.1);table(g,6,5.9,1.6,.85);lamp(g,9,4.5);lamp(g,-9,3);door(g,0,-8.78,'大門');sign(g,0,3.3,-8.6,'MIDNIGHT HOTEL',4.5);}
 if(floor===2){for(let x of [-6,0,6])door(g,x,-8.75,String(203+x/6));rug(g,-6,-2,5,5);rug(g,5,-2,5,5); // furnished guest suites in an open cutaway
 for(let x of [-7,7]){box(g,x,.32,-3.4,2.7,.6,2.5,palette.wood);box(g,x,.67,-3.4,2.5,.22,2.3,0xe0ceb0);box(g,x,.83,-3.0,2.51,.17,1.5,palette.green);box(g,x,.85,-4.3,1.7,.24,.66,0xece0c7);box(g,x,1,-4.72,2.7,1.5,.22,palette.wood2);addColl(x,-3.4,2.7,2.5)}
 table(g,-1.8,-3.5,2,1);addColl(-1.8,-3.5,2,1);bookshelf(g,-7.7,7.9,4);addColl(-7.7,7.9,4,.7);table(g,3,-.5,2.2,1.0);addColl(3,-.5,2.2,1);couch(g,6,6.7);addColl(6,6.7,2.6,1.1);lamp(g,9,1.7);lamp(g,-9,2.6);box(g,5,0.68,-6.1,1.1,1.35,.95,0x37413b);box(g,5,.73,-5.60,.88,1.05,.12,0x7c8468);cyl(g,5,.73,-5.50,.16,.12,palette.brass).rotation.x=Math.PI/2;addColl(5,-6.1,1.2,1);}
 if(floor===3){rug(g,0,-3,7,6);table(g,-6,-6.4,3.6,1.3);addColl(-6,-6.4,3.6,1.3);bookshelf(g,6.6,-8.3,3.1);addColl(6.6,-8.3,3.1,.7);table(g,7,3,2.5,1.1);addColl(7,3,2.5,1.1);lamp(g,-9,4);lamp(g,9,3);box(g,0,2,-8.52,4.2,3.9,.5,palette.trim);let c=cyl(g,0,2.05,-8.15,1.75,.18,palette.brass,40);c.rotation.x=Math.PI/2;let face=cyl(g,0,2.05,-8.01,1.55,.12,0xe1cf9f,40);face.rotation.x=Math.PI/2;for(let i=0;i<12;i++){let a=i*Math.PI/6;let b=box(g,Math.sin(a)*1.32,2.05+Math.cos(a)*1.32,-7.93,.10,.25,.06,palette.trim);b.rotation.z=-a}let hand=group(g,0,2.05,-7.85);box(hand,0,.55,0,.09,1.1,.05,palette.trim);box(hand,0,.42,.02,.13,.84,.04,palette.wood);moving.push(hand);gear(g,-3.3,1.8,-8.4,.87);gear(g,3.25,1.8,-8.4,.83);table(g,1,-5.8,2.5,.9);addColl(1,-5.8,2.5,.9);door(g,-4.2,-8.74,'000');door(g,-7.3,-8.74,'檔案');}
 if(floor===0){rug(g,0,0,9,10);bookshelf(g,-7.8,-8.3,4);bookshelf(g,7.7,-8.3,4);table(g,-5,-1,3,1.8);addColl(-5,-1,3,1.8);lamp(g,-6,-1,.9);couch(g,5,-1);addColl(5,-1,2.6,1.1);door(g,0,8.65,'出口');door(g,6,-8.7,'回憶');picture(g,0,2.7,-8.76);sign(g,0,3.45,-8.7,'ROOM 000',3.6)}
 g.userData={...g.userData,coll,walls,moving};return g
}
export function prop(p,id,x,z){const r=group(p,x,.22,z);if(id.startsWith('shard')){const m=new T.Mesh(new T.OctahedronGeometry(.32),new T.MeshStandardMaterial({color:0xefd68e,emissive:0xb68c23,emissiveIntensity:.8,roughness:.3}));m.position.y=.45;r.add(m)}
 else if(id.startsWith('gear')){gear(r,0,.23,0,.30)}
 else if(id==='fish'){box(r,0,.15,0,.48,.15,.22,0xc28c57);box(r,.3,.15,0,.19,.16,.31,0xc28c57);box(r,-.17,.23,.04,.035,.03,.035,0x302b24)}
 else if(id==='portrait'){box(r,0,.38,0,1.05,.82,.16,palette.brass);box(r,0,.38,.10,.88,.66,.08,0x3a453e);for(let i=-1;i<=1;i++)box(r,i*.24,.38,.165,.16,.25,.04,0xddc18d)}
 else if(id.startsWith('letter')||id==='register'||id==='photo'||id==='ledger'||id==='manual'){box(r,0,.1,0,.73,.09,.50,0xe8d5ad);for(let i=0;i<3;i++)box(r,0,.153,-.12+i*.12,.48,.012,.018,0x80664b);box(r,.18,.16,.12,.11,.025,.11,palette.wine)}
 else if(id.startsWith('side')){box(r,0,.22,0,.65,.38,.43,0x99633e);box(r,0,.44,0,.23,.1,.15,palette.brass);box(r,0,.22,.223,.08,.15,.025,palette.brass)}
 else{box(r,0,.11,0,.56,.12,.4,palette.brass)}
 return r}

// Dedicated architectural stairwell: each tread begins at the previous riser.
// The movement controller uses stairHeight, exactly matching each mesh top.
export const STAIR={count:14,run:.47,rise:.25,width:3.1,start:3.29,end:-3.29,low:5.4,high:-5.4,top:3.5};
export function stairHeight(z){const a=STAIR;if(z>=a.start)return 0;if(z<=a.end)return a.top;return Math.min(a.top,(Math.floor((a.start-z)/a.run)+1)*a.rise)}
export function stairScene(p,lower,upper){
 const g=group(p),a=STAIR,walls=[],coll=[];
 // Lower and upper landings end at the first/last riser, with real wooden nosings.
 const wood=0x805838, dark=0x4c3325;
 box(g,0,-.20,(a.low+a.start)/2,a.width+.5,.4,a.low-a.start+.32,wood);
 box(g,0,a.top-.20,(a.high+a.end)/2,a.width+.5,.4,a.end-a.high+.32,wood);
 for(let i=0;i<a.count;i++){
  let z=a.start-a.run*(i+.5),h=(i+1)*a.rise;
  box(g,0,h/2-.03,z,a.width,h+.06,a.run+.004,wood);
  box(g,0,h-.035,z+a.run/2-.025,a.width+.04,.07,.05,0xc39c61);
  box(g,0,h+.007,z,a.width-.55,.014,a.run-.055,0x783f43);
  for(let sign of [-1,1]){
   const x=sign*(a.width/2+.02);
   box(g,x,h+.45,z,.11,.9,.12,palette.brass);
   box(g,x,h+.02,z,.21,.07,.35,palette.trim);
  }
 }
 for(let sign of [-1,1]){
  let rail=box(g,sign*(a.width/2+.02),a.top/2+.92,0,.16,.14,Math.hypot(a.count*a.run,a.top),palette.trim);
  rail.rotation.x=Math.atan2(a.top,a.count*a.run);
  for(let z of [a.low-.3,a.high+.3]){const h=stairHeight(z);box(g,sign*(a.width/2+.02),h+.55,z,.16,1.1,.16,palette.brass)}
  // Side walls are deliberately cut away so camera never intersects a ceiling or full wall.
  box(g,sign*2.1,-.4,0,.22,.35,11.6,0x443126);
 }
 // Victorian stairwell paneling follows the risers; camera-facing side is cut away
 // when orbiting outside the corridor, rather than obscuring the player.
 const stairSides=[];
 for(let side of [-1,1]){
  const wall=group(g,side*1.91,0,0);stairSides.push({side,wall});
  const panel=(z,len,h)=>{
   box(wall,0,(h+2.95)/2,z,.23,h+2.95,len,0x6b5a44);
   box(wall,-side*.14,h+.51,z,.075,1.02,len-.015,0x68472f);
   box(wall,-side*.19,h+1.04,z,.1,.095,len+.015,palette.brass);
   box(wall,-side*.12,h+2.78,z,.13,.18,len+.015,palette.trim);
   box(wall,-side*.19,h+1.89,z,.045,1.47,.047,0x9a7a50);
  };
  for(let i=0;i<a.count;i++)panel(a.start-a.run*(i+.5),a.run,(i+1)*a.rise);
  panel((a.low+a.start)/2,a.low-a.start+.03,0);
  panel((a.high+a.end)/2,a.end-a.high+.03,a.top);
  // Art, brass sconces, ornamental panel on the interior face.
  for(let z of [2.25,-1.8]){let h=stairHeight(z);let f=group(wall,-side*.22,h+1.88,z);f.rotation.y=side===-1?Math.PI/2:-Math.PI/2;box(f,0,0,0,.56,.75,.085,palette.brass);box(f,0,0,.055,.44,.63,.045,0x3a4c44);box(f,.05,-.06,.09,.16,.35,.035,0xb6a17c)}
 }
 // Doorways use opposite facing fronts, and a sign on each landing.
 const l=group(g,0,0,5.58);l.rotation.y=Math.PI;door(l,0,0,lower+'F');sign(l,0,3.35,.28,'FLOOR '+lower,2.1);
 const u=group(g,0,a.top,-5.58);door(u,0,0,upper+'F');sign(u,0,3.35,.28,'FLOOR '+upper,2.1);
 lamp(g,-1.35,4.55);lamp(g,1.35,-4.55,a.top);
 // A dark background below the steps; no plane intersects the treads.
 box(g,0,-.65,0,9,.2,14,0x30261e).renderOrder=-30;
 g.userData={coll,walls,moving:[],stairs:true,stairSides};return g;
}
