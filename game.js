(function(){
'use strict';

/* =====================================================================
   ✏️  UBAH DI SINI — semua teks & nama personal ada di CONFIG ini
   ===================================================================== */
const CONFIG={
  herName:'Odi',              // nama dia (karakter yang dimainkan)
  hisName:'Ebie',              // namamu (karakter yang menunggu di puncak)
  title:'Selamat tanggal 3 yang ke-9, Sayang',
  intro:'Kumpulin semua hati, hindari lava, ada yang nungguin kamu di puncak.',
  npcSay:'Akhirnya kamu berhasil sayangg.',
  skyline:'Selamat tanggal 3!',
  checkpoints:['Kamu pasti bisa sayang!','Sayangku hebat banget udah sampe sini','Sedikit lagi cintakuu...'],
  letterTitle:'Untuk Odi 💌',
  letter:`Selamat tanggal 3 ke-9, Sayang.

Ternyata udah 9 bulan kita bareng, banyak banget hal yang kita lewati bareng-bareng, dan kalau ditanya bagaimana perasaan aku sampe hari ini? Jawabannya masih sama. Aku senang punya kamu, aku bersyukur bisa kenal kamu lebih jauh lagi, dan aku masih mau jalani banyak hal bareng kamu.

Tapi aku juga tau selama menjalin hubungan ini ga selalu mulus, ga selalu baik-baik aja. Aku tau ada hal-hal yang sampe sekarang belum selesai. Aku juga tau mungkin kamu masih nyimpen rasa kecewa karena beberapa sikap aku. Dan yang paling aku sadari, hal-hal yang buat kamu kecewa itu mungkin masih terus terulang sampe sekarang.

Aku kadang mikir, sebenernya aku pengen banget bisa buat kamu ngerasa tenang dalam hubungan ini. Aku pengen kamu ga perlu mempermasalahkan hal-hal yang seharusnya bisa kamu rasain dari sikap aku. Aku pengen kamu ga harus terus ngingetin tentang sesuatu yang sebenernya udah pernah kita bicarain. Tapi ternyata keinginan aku belum bisa terwujud kalo aku sendiri belum bisa bener-bener nunjukinnya. Aku ga akan bilang kalo setelah hari ini semuanya pasti berubah. Aku rasa kamu juga udah terlalu sering dengerin kalimat tentang aku yang mau berubah. Aku cuma pengen mulai perbaikin semua walau perubahannya mungkin ga bisa keliatan secara langsung, tapi aku bakal tetap berusaha jadi lebih baik buat kamu.

Aku minta maaf kalo selama sembilan bulan ini ada banyak hal yang buat kamu harus lebih banyak sabar buat hadapin aku. Maaf kalo terkadang cara aku menyikapi sesuatu justru buat kamu ngerasa kalo aku ga seserius itu buat jalanin hubungan ini. Padahal bukan begitu yang aku maksud.

Aku ga tau apa sekarang perasaan kamu masih sama seperti dulu atau mungkin ada bagian dari kamu yang udah mulai capek dengan keadaan kita. Aku ga mau maksain kamu buat selalu baik-baik aja. Aku cuma berharap masih ada ruang buat kita perbaiki apa yang perlu kita perbaiki.

Terima kasih karna udah jadi bagian dari hidup aku. Aku masih pengen kenal kamu lebih jauh lagi, masih pengen dengerin segala cerita kamu, masih pengen berbagi hal-hal kecil yang terjadi setiap hari, dan masih pengen terus dongengin kamu setiap malam.

Selamat sembilan bulan untuk kita, Sayang.

I love you.`,
  letterFrom:'— Ebie'
};

if(typeof THREE==='undefined'){
  document.getElementById('card').innerHTML='<h1>Oops</h1><p>Three.js gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.</p>';
  return;
}
const IS_TOUCH=('ontouchstart' in window)||(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
if(IS_TOUCH)document.body.classList.add('touch');
document.getElementById('rotateSkip').onclick=()=>document.body.classList.add('norotate');

/* ---------- Renderer, scene, kamera ---------- */
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:!IS_TOUCH});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,IS_TOUCH?1.5:2));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
(function(){ // langit senja gradien
  const c=document.createElement('canvas');c.width=4;c.height=512;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,512);
  g.addColorStop(0,'#a994ee');g.addColorStop(0.45,'#ffa9cf');g.addColorStop(0.8,'#ffd2c0');g.addColorStop(1,'#fff0d6');
  x.fillStyle=g;x.fillRect(0,0,4,512);
  scene.background=new THREE.CanvasTexture(c);
})();
scene.fog=new THREE.Fog(0xffc9dc,70,240);
const camera=new THREE.PerspectiveCamera(65,1,0.1,600);

scene.add(new THREE.HemisphereLight(0xfff0f6,0xffc4d8,0.95));
const sun=new THREE.DirectionalLight(0xffe0c4,0.7);
sun.castShadow=true;
sun.shadow.mapSize.set(IS_TOUCH?1024:2048,IS_TOUCH?1024:2048);
const sc=sun.shadow.camera;sc.left=-45;sc.right=45;sc.top=45;sc.bottom=-45;sc.near=1;sc.far=200;
sun.shadow.bias=-0.0005;
scene.add(sun);scene.add(sun.target);

function resize(){
  const w=window.innerWidth,h=window.innerHeight;
  renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.updateProjectionMatrix();
}
window.addEventListener('resize',resize);resize();
const maxAniso=renderer.capabilities.getMaxAnisotropy();

/* ---------- Helper gambar ---------- */
function heartPath(ctx,x,y,s){
  ctx.beginPath();
  ctx.moveTo(x,y+s*0.35);
  ctx.bezierCurveTo(x-s*0.9,y-s*0.2,x-s*0.5,y-s*0.9,x,y-s*0.4);
  ctx.bezierCurveTo(x+s*0.5,y-s*0.9,x+s*0.9,y-s*0.2,x,y+s*0.35);
  ctx.closePath();
}
function textSprite(text,opts){
  opts=opts||{};
  const w=opts.w||512,h=opts.h||128,fs=opts.fs||44;
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  x.font='bold '+fs+'px "Trebuchet MS",sans-serif';x.textAlign='center';x.textBaseline='middle';
  if(opts.bubble){
    x.fillStyle='rgba(255,255,255,.95)';x.strokeStyle='#ff7eb3';x.lineWidth=6;
    const r=26;x.beginPath();x.moveTo(r+4,4);x.lineTo(w-r-4,4);x.quadraticCurveTo(w-4,4,w-4,r+4);x.lineTo(w-4,h-r-18);x.quadraticCurveTo(w-4,h-14,w-r-4,h-14);
    x.lineTo(w/2+16,h-14);x.lineTo(w/2,h-4);x.lineTo(w/2-16,h-14);x.lineTo(r+4,h-14);x.quadraticCurveTo(4,h-14,4,h-r-18);x.lineTo(4,r+4);x.quadraticCurveTo(4,4,r+4,4);x.closePath();x.fill();x.stroke();
    x.fillStyle='#b8336e';x.fillText(text,w/2,h/2-8);
  }else{
    x.lineWidth=opts.stroke||8;x.strokeStyle=opts.strokeColor||'rgba(160,40,100,.85)';x.lineJoin='round';
    x.strokeText(text,w/2,h/2);x.fillStyle=opts.color||'#fff';x.fillText(text,w/2,h/2);
  }
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:opts.depthTest!==false,transparent:true}));
  s.scale.set(opts.sw||3,(opts.sw||3)*h/w,1);
  if(opts.depthTest===false)s.renderOrder=10;
  return s;
}

/* ---------- Tekstur stud ---------- */
const studBase={};
function studTexture(hex,repX,repZ){
  let base=studBase[hex];
  if(!base){
    const c=document.createElement('canvas');c.width=c.height=64;
    const x=c.getContext('2d');const col='#'+new THREE.Color(hex).getHexString();
    x.fillStyle=col;x.fillRect(0,0,64,64);
    x.strokeStyle='rgba(120,30,80,.14)';x.lineWidth=3;x.strokeRect(0,0,64,64);
    x.fillStyle='rgba(120,30,80,.16)';x.beginPath();x.arc(32,35,15,0,Math.PI*2);x.fill();
    x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(32,32,14,0,Math.PI*2);x.fill();
    x.fillStyle=col;x.beginPath();x.arc(32,32,11,0,Math.PI*2);x.fill();
    base=studBase[hex]=new THREE.CanvasTexture(c);
  }
  const t=base.clone();t.needsUpdate=true;
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repX,repZ);t.anisotropy=maxAniso;
  return t;
}

/* ---------- Dunia & benda padat ---------- */
const solids=[],movers=[];
function updateBox(s){
  const p=s.mesh.position;
  s.min.set(p.x-s.w/2,p.y-s.h/2,p.z-s.d/2);
  s.max.set(p.x+s.w/2,p.y+s.h/2,p.z+s.d/2);
}
function addSolid(x,topY,z,w,d,color,kind,h){
  kind=kind||'solid';h=h||1;
  const geo=new THREE.BoxGeometry(w,h,d);
  let mat;
  if(kind==='lava'){
    mat=new THREE.MeshBasicMaterial({color:0xff4f78});
  }else{
    const side=new THREE.MeshLambertMaterial({color:new THREE.Color(color).multiplyScalar(0.82)});
    const top=new THREE.MeshLambertMaterial({map:studTexture(color,w/2,d/2)});
    mat=[side,side,top,side,side,side];
  }
  const mesh=new THREE.Mesh(geo,mat);
  mesh.position.set(x,topY-h/2,z);
  mesh.castShadow=kind!=='lava';mesh.receiveShadow=true;
  scene.add(mesh);
  const s={mesh,w,h,d,kind,min:new THREE.Vector3(),max:new THREE.Vector3(),dx:0,dz:0};
  updateBox(s);solids.push(s);return s;
}
function addMover(x,topY,z,w,d,color,axis,amp,speed,phase){
  const s=addSolid(x,topY,z,w,d,color,'solid',1);
  s.axis=axis;s.base=s.mesh.position[axis];s.amp=amp;s.speed=speed;s.t=phase||0;
  movers.push(s);return s;
}

// Taman rumput pastel
addSolid(0,0,0,170,170,0xa6dfae,'solid',2);

// Rintangan (palet pastel)
addSolid(0,1.5,-10,5,5,0xff9fbf);
addSolid(6,3,-14,4,4,0xffc29a);
addSolid(12,4.5,-18,4,4,0xffe08a);   // checkpoint 1
addSolid(18,6,-22,4,4,0xa3e4b0);
addSolid(28,0.6,-30,20,20,0xff4f78,'lava',1);
addSolid(23,7.5,-27,3,3,0x9ad5ff);
addSolid(28,9,-30,3,3,0xb9a8ff);
addSolid(34,10.5,-34,5,5,0xe0a8ff);  // checkpoint 2
addSolid(34,0.6,-50,12,24,0xff4f78,'lava',1);
addMover(34,10.5,-46,4,4,0x8fe3d0,'z',6,0.9,0);
addSolid(34,12,-60,6,6,0xff9fbf);    // checkpoint 3
addSolid(27,13.5,-62,3,3,0xffc29a);
addSolid(21,15,-62,3,3,0xffe08a);
addSolid(15,16.5,-62,3,3,0xa3e4b0);
addSolid(7,18,-60,8,8,0xffd9e8);     // puncak

// Pohon sakura
function tree(x,z,hh){
  addSolid(x,hh,z,1.2,1.2,0x9a6a50,'solid',hh);
  const l1=new THREE.Mesh(new THREE.BoxGeometry(5,4,5),new THREE.MeshLambertMaterial({color:0xffa6c9}));
  l1.position.set(x,hh+1.6,z);l1.castShadow=true;l1.receiveShadow=true;scene.add(l1);
  const l2=new THREE.Mesh(new THREE.BoxGeometry(3,2.4,3),new THREE.MeshLambertMaterial({color:0xffc2d9}));
  l2.position.set(x,hh+4.1,z);l2.castShadow=true;scene.add(l2);
}
[[-14,-4,4],[-20,6,5],[-10,12,4],[15,10,5],[22,2,4],[-24,-18,5],[-6,-26,4],[40,-4,5],[-32,0,4],[-16,-34,5],[48,-20,4]].forEach(a=>tree(a[0],a[1],a[2]));

// Pad spawn + tulisan besar
addSolid(0,0.2,6,5,5,0xfff0f6,'solid',0.2);
(function(){
  const s=textSprite(CONFIG.skyline,{w:1024,h:256,fs:110,sw:16,stroke:14});
  s.position.set(0,7,-2);scene.add(s);
})();

// Awan
const clouds=[];
for(let i=0;i<14;i++){
  const g=new THREE.Group();const n=2+Math.floor(Math.random()*3);
  for(let j=0;j<n;j++){
    const b=new THREE.Mesh(new THREE.BoxGeometry(6+Math.random()*6,2+Math.random()*1.5,4+Math.random()*3),new THREE.MeshBasicMaterial({color:0xfff1f6}));
    b.position.set(j*5-n*2.5,Math.random()*1.2,Math.random()*3);g.add(b);
  }
  g.position.set((Math.random()-0.5)*220,45+Math.random()*25,(Math.random()-0.5)*220);
  scene.add(g);clouds.push(g);
}

// Hati melayang (dekorasi)
const heartTex=(function(){
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.fillStyle='#ff5c9d';heartPath(x,32,34,26);x.fill();
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(21,22,6,4,-0.6,0,Math.PI*2);x.fill();
  return new THREE.CanvasTexture(c);
})();
const floaters=[];
for(let i=0;i<28;i++){
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:heartTex,transparent:true,opacity:0.75,depthWrite:false}));
  const sz=0.8+Math.random()*1.2;s.scale.set(sz,sz,1);
  s.position.set(-30+Math.random()*90,Math.random()*40,-70+Math.random()*90);
  s.userData={vy:0.6+Math.random()*0.8,ph:Math.random()*6};
  scene.add(s);floaters.push(s);
}
// Kelopak jatuh
const PET=IS_TOUCH?70:130;
const petGeo=new THREE.BufferGeometry();
const petPos=new Float32Array(PET*3);
for(let i=0;i<PET;i++){petPos[i*3]=(Math.random()-0.5)*60;petPos[i*3+1]=Math.random()*25;petPos[i*3+2]=6+(Math.random()-0.5)*60;}
petGeo.setAttribute('position',new THREE.BufferAttribute(petPos,3));
const petals=new THREE.Points(petGeo,new THREE.PointsMaterial({color:0xffb3cf,size:0.4,transparent:true,opacity:0.9}));
petals.frustumCulled=false;scene.add(petals);

/* ---------- Hati kenangan (koleksi) ---------- */
const heartShape=new THREE.Shape();
heartShape.moveTo(0,-0.6);
heartShape.bezierCurveTo(-0.15,-0.4,-0.6,-0.15,-0.6,0.2);
heartShape.bezierCurveTo(-0.6,0.5,-0.25,0.65,0,0.35);
heartShape.bezierCurveTo(0.25,0.65,0.6,0.5,0.6,0.2);
heartShape.bezierCurveTo(0.6,-0.15,0.15,-0.4,0,-0.6);
const coinGeo=new THREE.ExtrudeGeometry(heartShape,{depth:0.22,bevelEnabled:true,bevelSize:0.06,bevelThickness:0.06,bevelSegments:2});
coinGeo.center();
const coinMat=new THREE.MeshLambertMaterial({color:0xff4f93,emissive:0x8a1e4f});
const coins=[];
[[-5,1.4,0],[5,1.4,0],[0,2.9,-10],[6,4.4,-14],[12,5.9,-18],[18,7.4,-22],[23,8.9,-27],[28,10.4,-30],
 [34,11.9,-34],[34,13.6,-46],[34,13.4,-60],[27,14.9,-62],[21,16.4,-62],[15,17.9,-62],[9,19.4,-58],[9,19.4,-62]
].forEach((p,i)=>{
  const m=new THREE.Mesh(coinGeo,coinMat);
  m.position.set(p[0],p[1],p[2]);m.castShadow=true;
  m.userData={baseY:p[1],got:false,ph:Math.random()*6,idx:i};
  scene.add(m);coins.push(m);
});

/* ---------- Checkpoint ---------- */
const checkpoints=[];
[[12,4.5,-18],[34,10.5,-34],[34,12,-60]].forEach((p,i)=>{
  const g=new THREE.Group();
  const padMat=new THREE.MeshLambertMaterial({color:0xcfc0c8});
  const pad=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,0.12,20),padMat);pad.position.y=0.06;g.add(pad);
  const pole=new THREE.Mesh(new THREE.BoxGeometry(0.12,2.6,0.12),new THREE.MeshLambertMaterial({color:0xffffff}));pole.position.y=1.3;g.add(pole);
  const flagMat=new THREE.MeshLambertMaterial({color:0xcfc0c8});
  const flag=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.55,0.05),flagMat);flag.position.set(0.5,2.3,0);g.add(flag);
  const lbl=textSprite(CONFIG.checkpoints[i]||'Checkpoint',{w:512,h:96,fs:38,sw:4.2});lbl.position.y=3.6;g.add(lbl);
  g.position.set(p[0],p[1],p[2]);scene.add(g);
  checkpoints.push({pos:new THREE.Vector3(p[0],p[1],p[2]),padMat,flagMat,active:false,name:CONFIG.checkpoints[i]||'Checkpoint'});
});
function setCheckpointColor(cp,on){const c=on?0xff5c9d:0xcfc0c8;cp.padMat.color.setHex(c);cp.flagMat.color.setHex(c);}

/* ---------- Karakter ala Roblox ---------- */
const SKIN=0xf3c99b;
function faceTexture(girl){
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.fillStyle='#'+new THREE.Color(SKIN).getHexString();x.fillRect(0,0,64,64);
  x.fillStyle='#3a2230';x.fillRect(17,24,6,10);x.fillRect(41,24,6,10);
  x.fillStyle='#fff';x.fillRect(18,25,2,3);x.fillRect(42,25,2,3);
  if(girl){x.strokeStyle='#3a2230';x.lineWidth=2;x.beginPath();x.moveTo(15,24);x.lineTo(19,22);x.moveTo(49,24);x.lineTo(45,22);x.stroke();}
  x.fillStyle='rgba(255,110,150,.5)';x.beginPath();x.arc(12,41,5,0,7);x.arc(52,41,5,0,7);x.fill();
  x.strokeStyle='#b0344f';x.lineWidth=3.5;x.lineCap='round';
  x.beginPath();x.arc(32,38,11,0.2*Math.PI,0.8*Math.PI);x.stroke();
  return new THREE.CanvasTexture(c);
}
function makeChar(o){
  const g=new THREE.Group();
  const skin=new THREE.MeshLambertMaterial({color:SKIN});
  const hairM=new THREE.MeshLambertMaterial({color:o.hair});
  function limb(w,h,d,mat,x,y){
    const geo=new THREE.BoxGeometry(w,h,d);geo.translate(0,-h/2,0);
    const m=new THREE.Mesh(geo,mat);m.position.set(x,y,0);m.castShadow=true;g.add(m);return m;
  }
  const legMat=o.girl?skin:o.pantsMat;
  const legL=limb(0.44,0.9,0.5,legMat,-0.23,0.9),legR=limb(0.44,0.9,0.5,legMat,0.23,0.9);
  const shoeM=new THREE.MeshLambertMaterial({color:o.girl?0xffffff:0x5a4a58});
  [legL,legR].forEach(l=>{const s=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.22,0.62),shoeM);s.position.set(0,-0.8,0.06);l.add(s);});
  const armMat=o.girl?skin:o.shirt;
  const armL=limb(0.38,0.95,0.4,armMat,-0.66,1.85),armR=limb(0.38,0.95,0.4,armMat,0.66,1.85);
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.9,1.0,0.5),o.shirt);torso.position.y=1.4;torso.castShadow=true;g.add(torso);
  if(o.girl){
    const sg=new THREE.CylinderGeometry(0.5,0.8,0.6,4,1);sg.rotateY(Math.PI/4);
    const sk=new THREE.Mesh(sg,o.shirt);sk.position.y=0.85;sk.castShadow=true;g.add(sk);
  }
  const headMats=[skin,skin,skin,skin,new THREE.MeshLambertMaterial({map:faceTexture(o.girl)}),skin];
  const head=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.75,0.75),headMats);head.position.y=2.275;head.castShadow=true;g.add(head);
  const add=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),hairM);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m;};
  add(0.84,0.26,0.84,0,2.56,0);            // topi rambut
  add(0.84,0.14,0.12,0,2.47,0.4);          // poni
  if(o.tomboy){                            // tomboy: rambut pendek + kuncir kecil
    add(0.84,0.45,0.12,0,2.3,-0.4);
    add(0.18,0.5,0.18,0,2.25,-0.55);
  }
  if(o.girl){
    add(0.86,1.1,0.22,0,2.1,-0.4);         // rambut panjang belakang
    add(0.1,0.85,0.5,-0.43,2.2,-0.08);add(0.1,0.85,0.5,0.43,2.2,-0.08);
    const bow=new THREE.MeshLambertMaterial({color:0xff4f93});
    const b1=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.2,0.1),bow);b1.position.set(0.36,2.55,0.42);g.add(b1);
  }else{
    add(0.1,0.4,0.78,-0.4,2.35,0);add(0.1,0.4,0.78,0.4,2.35,0);
  }
  return {g,legL,legR,armL,armR};
}

// Pemain = dia
const shirtMat=new THREE.MeshLambertMaterial({color:0xff7eb3});
const her=makeChar({girl:true,shirt:shirtMat,hair:0x3b2417});
her.g.add((function(){const t=textSprite(CONFIG.herName,{w:384,h:96,fs:44,sw:2.8,depthTest:false});t.position.y=3.3;return t;})());
scene.add(her.g);

// NPC = kamu (cewek tomboy: rambut pendek, hoodie, celana kargo), menunggu di puncak dengan buket
const NPC_POS=new THREE.Vector3(4.2,18,-60);
const him=makeChar({girl:false,tomboy:true,shirt:new THREE.MeshLambertMaterial({color:0x6a8dff}),pantsMat:new THREE.MeshLambertMaterial({color:0x3b4468}),hair:0x1e1612});
him.armL.rotation.x=-1.0;him.armR.rotation.x=-1.0;
const bouquet=new THREE.Group();him.g.add(bouquet);
(function(){
  const stem=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.5,0.1),new THREE.MeshLambertMaterial({color:0x3fa35a}));stem.position.set(0,1.1,0.78);stem.rotation.x=0.3;bouquet.add(stem);
  [[0,1.45,0.82,0xff4f93],[-0.18,1.38,0.8,0xffffff],[0.18,1.38,0.8,0xff89b8],[0,1.32,0.88,0xffd34a]].forEach(f=>{
    const m=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.22,0.22),new THREE.MeshLambertMaterial({color:f[3]}));m.position.set(f[0],f[1],f[2]);m.rotation.y=0.6;bouquet.add(m);
  });
  const t=textSprite(CONFIG.hisName,{w:384,h:96,fs:44,sw:2.8,depthTest:false});t.position.y=3.3;him.g.add(t);
})();
const bubble=textSprite(CONFIG.npcSay,{w:640,h:150,fs:40,sw:5.2,bubble:true,depthTest:false});
bubble.position.set(0,4.5,0);bubble.visible=false;him.g.add(bubble);
const npcHeart=new THREE.Sprite(new THREE.SpriteMaterial({map:heartTex,transparent:true,depthTest:false}));npcHeart.scale.set(1,1,1);npcHeart.position.set(0,3.9,0);npcHeart.renderOrder=11;him.g.add(npcHeart);
him.g.position.copy(NPC_POS);him.g.rotation.y=Math.PI/2;scene.add(him.g);

/* ---------- Status pemain & fisika ---------- */
const R=0.4,H=2.65,SPEED=10,JUMP=16,GRAV=42;
const P={pos:new THREE.Vector3(0,0.2,6),vel:new THREE.Vector3(),onGround:false,ground:null,coyote:0,jumpBuf:0,face:0,anim:0};
const spawn=new THREE.Vector3(0,0.3,6);
let yaw=0,pitch=0.35,dist=14;
let started=false,won=false,time=0,deaths=0,collected=0,allHeartsToast=false;

function overlaps(s,pad){
  pad=pad||0;
  return P.pos.x+R>s.min.x-pad&&P.pos.x-R<s.max.x+pad&&
         P.pos.z+R>s.min.z-pad&&P.pos.z-R<s.max.z+pad&&
         P.pos.y+H>s.min.y-pad&&P.pos.y<s.max.y+pad;
}

/* ---------- Kucing pengikut, pelukan, kembang api ---------- */
let hug=null,lastGY=0.3;
function makeCat(){
  const g=new THREE.Group();
  const fur=new THREE.MeshLambertMaterial({color:0xffb86b}),cream=new THREE.MeshLambertMaterial({color:0xfff1dc});
  const dark=new THREE.MeshLambertMaterial({color:0x3a2230}),pink=new THREE.MeshLambertMaterial({color:0xff8fb0});
  const box=(w,h,d,x,y,z,m,par)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=true;(par||g).add(b);return b;};
  box(0.5,0.4,0.9,0,0.45,0,fur);
  box(0.3,0.2,0.5,0,0.38,0.05,cream);
  box(0.46,0.4,0.4,0,0.72,0.55,fur);
  box(0.12,0.14,0.08,-0.15,0.99,0.55,fur);box(0.12,0.14,0.08,0.15,0.99,0.55,fur);
  box(0.07,0.08,0.02,-0.11,0.76,0.76,dark);box(0.07,0.08,0.02,0.11,0.76,0.76,dark);
  box(0.07,0.05,0.02,0,0.68,0.76,pink);
  [[-0.16,-0.3],[0.16,-0.3],[-0.16,0.3],[0.16,0.3]].forEach(p=>box(0.12,0.3,0.12,p[0],0.15,p[1],fur));
  const tail=new THREE.Group();tail.position.set(0,0.55,-0.45);tail.rotation.x=-0.5;g.add(tail);
  box(0.1,0.5,0.1,0,0.25,0,fur,tail);
  return {g,tail};
}
const cat=makeCat();scene.add(cat.g);
const catPos=new THREE.Vector3();let catFace=0,catMoving=false;
function resetCat(){catPos.set(spawn.x-1.5,spawn.y,spawn.z+1.5);lastGY=spawn.y;}
resetCat();
function updateCat(dt,now){
  const dx=P.pos.x-catPos.x,dz=P.pos.z-catPos.z,d=Math.hypot(dx,dz);
  if(d>18)catPos.set(P.pos.x-1.5,lastGY,P.pos.z-1.5);
  catMoving=false;
  if(d>2.4){
    const sp=Math.min(12,(d-1.6)*3.5);
    catPos.x+=dx/d*sp*dt;catPos.z+=dz/d*sp*dt;catMoving=true;
    catFace=lerpAngle(catFace,Math.atan2(dx,dz),Math.min(1,dt*10));
  }
  catPos.y+=(lastGY-catPos.y)*Math.min(1,dt*8);
  const hop=catMoving?Math.abs(Math.sin(now*14))*0.14:0;
  cat.g.position.set(catPos.x,catPos.y+hop,catPos.z);cat.g.rotation.y=catFace;
  cat.tail.rotation.z=Math.sin(now*(catMoving?10:3))*0.5;
}

const bursts=[];
function heartBurst(pos,n){
  for(let i=0;i<n;i++){
    const m=new THREE.SpriteMaterial({map:heartTex,transparent:true,depthWrite:false,depthTest:false});
    const sp=new THREE.Sprite(m);const sz=0.5+Math.random()*0.6;sp.scale.set(sz,sz,1);sp.renderOrder=12;sp.position.copy(pos);
    const a=Math.random()*Math.PI*2;
    sp.userData={vx:Math.cos(a)*(1+Math.random()*2),vy:2+Math.random()*3,vz:Math.sin(a)*(1+Math.random()*2),life:0,max:1.6+Math.random()*0.8};
    scene.add(sp);bursts.push(sp);
  }
}
function updateBursts(dt){
  for(let i=bursts.length-1;i>=0;i--){
    const sp=bursts[i],u=sp.userData;u.life+=dt;
    sp.position.x+=u.vx*dt;sp.position.y+=u.vy*dt;sp.position.z+=u.vz*dt;u.vy-=1.2*dt;
    sp.material.opacity=Math.max(0,1-u.life/u.max);
    if(u.life>=u.max){scene.remove(sp);sp.material.dispose();bursts.splice(i,1);}
  }
}
const fireworks=[];
const FW_COLORS=[0xff4f93,0xffd34a,0xffffff,0xc9a8ff,0xff8a6b,0x7ee0ff];
function spawnFirework(c){
  const N=46,pos=new Float32Array(N*3),vel=new Float32Array(N*3);
  for(let i=0;i<N;i++){
    const th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1),sp=6+Math.random()*3;
    pos[i*3]=c.x;pos[i*3+1]=c.y;pos[i*3+2]=c.z;
    vel[i*3]=sp*Math.sin(ph)*Math.cos(th);vel[i*3+1]=sp*Math.cos(ph);vel[i*3+2]=sp*Math.sin(ph)*Math.sin(th);
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const mat=new THREE.PointsMaterial({color:FW_COLORS[Math.floor(Math.random()*FW_COLORS.length)],size:0.8,transparent:true,opacity:1,depthWrite:false});
  const pts=new THREE.Points(geo,mat);pts.frustumCulled=false;scene.add(pts);
  fireworks.push({pts,vel,life:0,max:1.9});
}
function updateFireworks(dt){
  for(let i=fireworks.length-1;i>=0;i--){
    const f=fireworks[i];f.life+=dt;
    const a=f.pts.geometry.attributes.position.array,n=a.length/3;
    for(let j=0;j<n;j++){f.vel[j*3+1]-=6*dt;a[j*3]+=f.vel[j*3]*dt;a[j*3+1]+=f.vel[j*3+1]*dt;a[j*3+2]+=f.vel[j*3+2]*dt;}
    f.pts.geometry.attributes.position.needsUpdate=true;
    f.pts.material.opacity=Math.max(0,1-f.life/f.max);
    if(f.life>=f.max){scene.remove(f.pts);f.pts.geometry.dispose();f.pts.material.dispose();fireworks.splice(i,1);}
  }
}
function clearFx(){
  while(fireworks.length){const f=fireworks.pop();scene.remove(f.pts);f.pts.geometry.dispose();f.pts.material.dispose();}
  while(bursts.length){const b=bursts.pop();scene.remove(b);b.material.dispose();}
}

const hugBtn=document.getElementById('hugBtn');
function nearNPC(){const dx=NPC_POS.x-P.pos.x,dz=NPC_POS.z-P.pos.z;return dx*dx+dz*dz<36&&Math.abs(NPC_POS.y-P.pos.y)<3;}
function startHug(ending){
  if(hug||won)return;
  let dx=P.pos.x-NPC_POS.x,dz=P.pos.z-NPC_POS.z;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
  hug={t:0,dur:ending?6.5:2.4,ending:!!ending,dir:{x:dx,z:dz},start:P.pos.clone(),burst:false,fw:0,hb:0};
  jumpHeld=false;P.vel.set(0,0,0);hugBtn.classList.remove('show');
  if(ending)toast('💖 Kamu berhasil menemukannya!','#fff');
  [523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,0.5,'sine',0.05),i*120));
}
function updateHug(dt){
  const h=hug;h.t+=dt;
  const k=Math.min(1,h.t/0.7),e=k*k*(3-2*k);
  const hx=NPC_POS.x+h.dir.x*1.05,hz=NPC_POS.z+h.dir.z*1.05;
  P.pos.set(h.start.x+(hx-h.start.x)*e,h.start.y+(NPC_POS.y-h.start.y)*e,h.start.z+(hz-h.start.z)*e);
  P.vel.set(0,0,0);P.onGround=true;P.ground=null;
  const mid=new THREE.Vector3((P.pos.x+NPC_POS.x)/2,NPC_POS.y+2.6,(P.pos.z+NPC_POS.z)/2);
  if(!h.burst&&h.t>0.7){h.burst=true;heartBurst(mid,16);}
  if(h.ending){
    h.hb-=dt;if(h.hb<=0&&h.t>0.7){h.hb=0.5;heartBurst(mid,6);}
    h.fw-=dt;
    if(h.fw<=0&&h.t>0.4){
      h.fw=0.42;
      spawnFirework(new THREE.Vector3(NPC_POS.x+(Math.random()-0.5)*14,NPC_POS.y+9+Math.random()*6,NPC_POS.z+(Math.random()-0.5)*14));
      beep(180+Math.random()*120,0.25,'sawtooth',0.02,60);
    }
  }
  if(h.t>=h.dur){const was=h.ending;hug=null;if(was)win();}
}
hugBtn.addEventListener('pointerdown',e=>{e.preventDefault();if(started&&!won&&nearNPC())startHug(false);});

/* ---------- Input ---------- */
const keys={};const joy={x:0,y:0};let jumpHeld=false;
window.addEventListener('keydown',e=>{
  keys[e.code]=true;if(e.code==='Space')jumpHeld=true;
  if(e.code==='KeyF'&&started&&!won&&!hug&&nearNPC())startHug(false);
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
});
window.addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='Space')jumpHeld=false;});
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;jumpHeld=false;});

let dragId=null,lx=0,ly=0;
canvas.addEventListener('pointerdown',e=>{dragId=e.pointerId;lx=e.clientX;ly=e.clientY;try{canvas.setPointerCapture(e.pointerId);}catch(_){}});
canvas.addEventListener('pointermove',e=>{
  if(e.pointerId!==dragId)return;
  const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;
  yaw-=dx*0.006;pitch=Math.max(-0.15,Math.min(1.35,pitch+dy*0.005));
});
const endDrag=e=>{if(e.pointerId===dragId)dragId=null;};
canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(5,Math.min(30,dist+e.deltaY*0.01));},{passive:false});

const stick=document.getElementById('stick'),knob=document.getElementById('knob');
let stickId=null;
function stickMove(e){
  const r=stick.getBoundingClientRect();
  let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
  const max=50,len=Math.hypot(dx,dy);
  if(len>max){dx=dx/len*max;dy=dy/len*max;}
  knob.style.transform='translate('+dx+'px,'+dy+'px)';
  joy.x=dx/max;joy.y=-dy/max;
}
stick.addEventListener('pointerdown',e=>{stickId=e.pointerId;try{stick.setPointerCapture(e.pointerId);}catch(_){}stickMove(e);e.preventDefault();});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickId)stickMove(e);});
const stickEnd=e=>{if(e.pointerId!==stickId)return;stickId=null;joy.x=joy.y=0;knob.style.transform='';};
stick.addEventListener('pointerup',stickEnd);stick.addEventListener('pointercancel',stickEnd);
const jb=document.getElementById('jumpBtn');
jb.addEventListener('pointerdown',e=>{jumpHeld=true;e.preventDefault();});
const jbEnd=()=>{jumpHeld=false;};
jb.addEventListener('pointerup',jbEnd);jb.addEventListener('pointercancel',jbEnd);jb.addEventListener('pointerleave',jbEnd);

/* ---------- Suara & musik ---------- */
let ac=null,musicOn=true,mStep=0,mTimer=null;
function beep(f,d,type,v,f2){
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state==='suspended')ac.resume();
    const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
    o.type=type||'square';o.frequency.setValueAtTime(f,t);
    if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
    g.gain.setValueAtTime(v||0.05,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d);
  }catch(_){}
}
// Kotak musik lembut (C – Am – F – G)
const CHORDS=[[523.25,659.25,783.99],[440,523.25,659.25],[349.23,440,523.25],[392,493.88,587.33]];
const PATT=[0,1,2,1,2,1,0,1];
function musicTick(){
  if(!musicOn||!started)return;
  const ch=CHORDS[Math.floor(mStep/8)%4];
  beep(ch[PATT[mStep%8]],1.1,'sine',0.035);
  if(mStep%8===0)beep(ch[0]/2,1.6,'sine',0.03);
  if(Math.random()<0.25)beep(ch[2]*2,0.8,'sine',0.018);
  mStep++;
}
const muteBtn=document.getElementById('muteBtn');
muteBtn.onclick=()=>{musicOn=!musicOn;muteBtn.textContent=musicOn?'🔊':'🔇';};

/* ---------- HUD ---------- */
const coinTxt=document.getElementById('coinTxt'),timeTxt=document.getElementById('timeTxt'),deathTxt=document.getElementById('deathTxt');
const toastEl=document.getElementById('toast'),flashEl=document.getElementById('flash'),memEl=document.getElementById('memory');
let toastT=null,memT=null;
function toast(msg,color){
  toastEl.textContent=msg;toastEl.style.color=color||'#fff';toastEl.style.opacity=1;
  clearTimeout(toastT);toastT=setTimeout(()=>{toastEl.style.opacity=0;},2000);
}
function showMemory(i){
  memEl.innerHTML='';
  const s=document.createElement('small');s.textContent='💖 KENANGAN '+(i+1)+' / '+coins.length;
  const t=document.createElement('span');t.textContent=CONFIG.hearts[i]||'';
  memEl.appendChild(s);memEl.appendChild(t);memEl.classList.add('show');
  clearTimeout(memT);memT=setTimeout(()=>memEl.classList.remove('show'),5200);
}
function fmt(t){const m=Math.floor(t/60),s=Math.floor(t%60);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
function updateHud(){coinTxt.textContent=collected+' / '+coins.length;timeTxt.textContent=fmt(time);deathTxt.textContent=deaths;}

/* ---------- Confetti hati ---------- */
const fx=document.getElementById('fx'),fctx=fx.getContext('2d');
let confetti=[],confettiOn=false;
function fxResize(){fx.width=window.innerWidth;fx.height=window.innerHeight;}
window.addEventListener('resize',fxResize);fxResize();
function startConfetti(){
  confetti=[];confettiOn=true;
  const cols=['#ff4f93','#ff89b8','#ffd34a','#ffffff','#c9a8ff','#ff7e6b'];
  for(let i=0;i<110;i++)confetti.push({x:Math.random()*fx.width,y:-Math.random()*fx.height,s:8+Math.random()*16,v:50+Math.random()*110,w:Math.random()*6,c:cols[i%cols.length]});
}
function stopConfetti(){confettiOn=false;fctx.clearRect(0,0,fx.width,fx.height);}
function drawConfetti(dt){
  if(!confettiOn)return;
  fctx.clearRect(0,0,fx.width,fx.height);
  for(const p of confetti){
    p.y+=p.v*dt;p.w+=dt*2;p.x+=Math.sin(p.w)*30*dt;
    if(p.y>fx.height+30){p.y=-30;p.x=Math.random()*fx.width;}
    fctx.fillStyle=p.c;heartPath(fctx,p.x,p.y,p.s);fctx.fill();
  }
}

/* ---------- Game logic ---------- */
function respawn(){
  P.pos.copy(spawn);P.vel.set(0,0,0);P.ground=null;resetCat();
  flashEl.style.transition='none';flashEl.style.opacity=0.5;
  requestAnimationFrame(()=>{flashEl.style.transition='opacity .5s';flashEl.style.opacity=0;});
}
function die(){
  if(won)return;
  deaths++;beep(330,0.35,'sine',0.06,110);
  toast('Ups, jatuh! Coba lagi ya 💕','#fff');respawn();updateHud();
}
let typeTimer=null;
function win(){
  won=true;hugBtn.classList.remove('show');
  [660,880,1100,1320].forEach((f,i)=>setTimeout(()=>beep(f,0.3,'triangle',0.06),i*140));
  const card=document.getElementById('card');
  card.innerHTML='';
  const h1=document.createElement('h1');h1.textContent=CONFIG.letterTitle;
  const p=document.createElement('p');p.id='letterTxt';
  const sig=document.createElement('p');sig.style.cssText='text-align:right;font-weight:700;color:#b8336e';sig.textContent='';
  const stat=document.createElement('p');stat.style.cssText='font-size:13px;opacity:.8';stat.textContent='Waktu '+fmt(time)+' · jatuh '+deaths+'×';
  const btn=document.createElement('button');btn.className='btn';btn.textContent='MAIN LAGI';btn.onclick=resetGame;btn.style.display='none';
  card.appendChild(h1);card.appendChild(p);card.appendChild(sig);card.appendChild(stat);card.appendChild(btn);
  document.getElementById('overlay').classList.remove('hidden');
  startConfetti();
  let i=0;clearInterval(typeTimer);
  typeTimer=setInterval(()=>{
    i++;p.textContent=CONFIG.letter.slice(0,i);
    if(i>=CONFIG.letter.length){clearInterval(typeTimer);sig.textContent=CONFIG.letterFrom;btn.style.display='';}
  },38);
}
function buildStartCard(){
  const card=document.getElementById('card');
  // dipulihkan oleh reload ringan: sederhana, mulai ulang langsung
}
function resetGame(){
  clearInterval(typeTimer);stopConfetti();
  won=false;time=0;deaths=0;collected=0;allHeartsToast=false;hug=null;clearFx();bouquet.visible=true;dist=14;pitch=0.35;
  coins.forEach(c=>{c.userData.got=false;c.visible=true;});
  checkpoints.forEach(cp=>{cp.active=false;setCheckpointColor(cp,false);});
  spawn.set(0,0.3,6);respawn();updateHud();
  document.getElementById('overlay').classList.add('hidden');
  started=true;
}

function getInput(){
  let ix=0,iy=0;
  if(keys.KeyD||keys.ArrowRight)ix+=1;if(keys.KeyA||keys.ArrowLeft)ix-=1;
  if(keys.KeyW||keys.ArrowUp)iy+=1;if(keys.KeyS||keys.ArrowDown)iy-=1;
  ix+=joy.x;iy+=joy.y;
  const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l;}
  return [ix,iy];
}

function physics(dt){
  for(const m of movers){
    const ox=m.mesh.position.x,oz=m.mesh.position.z;
    m.t+=dt;m.mesh.position[m.axis]=m.base+Math.sin(m.t*m.speed)*m.amp;
    m.dx=m.mesh.position.x-ox;m.dz=m.mesh.position.z-oz;updateBox(m);
  }
  if(P.ground&&P.ground.dx!==undefined){P.pos.x+=P.ground.dx;P.pos.z+=P.ground.dz;}

  const steps=2,h=dt/steps;
  const [ix,iy]=getInput();
  const sy=Math.sin(yaw),cy=Math.cos(yaw);
  const wx=-sy*iy+cy*ix, wz=-cy*iy-sy*ix;
  for(let n=0;n<steps;n++){
    const k=Math.min(1,(P.onGround?16:7)*h);
    P.vel.x+=(wx*SPEED-P.vel.x)*k;P.vel.z+=(wz*SPEED-P.vel.z)*k;

    P.coyote=P.onGround?0.1:P.coyote-h;
    P.jumpBuf=jumpHeld?0.12:P.jumpBuf-h;
    if(P.jumpBuf>0&&P.coyote>0){P.vel.y=JUMP;P.jumpBuf=0;P.coyote=0;P.onGround=false;P.ground=null;beep(520,0.12,'sine',0.05,820);}
    P.vel.y-=GRAV*h;if(P.vel.y<-70)P.vel.y=-70;

    P.pos.x+=P.vel.x*h;
    for(const s of solids){if(s.kind==='lava')continue;
      if(overlaps(s)){P.pos.x=P.pos.x<(s.min.x+s.max.x)/2?s.min.x-R-0.001:s.max.x+R+0.001;P.vel.x=0;}}
    P.pos.z+=P.vel.z*h;
    for(const s of solids){if(s.kind==='lava')continue;
      if(overlaps(s)){P.pos.z=P.pos.z<(s.min.z+s.max.z)/2?s.min.z-R-0.001:s.max.z+R+0.001;P.vel.z=0;}}
    P.pos.y+=P.vel.y*h;P.onGround=false;P.ground=null;
    for(const s of solids){if(s.kind==='lava')continue;
      if(overlaps(s)){
        if(P.vel.y<=0){P.pos.y=s.max.y;P.vel.y=0;P.onGround=true;P.ground=s;}
        else{P.pos.y=s.min.y-H;P.vel.y=0;}
      }}
    for(const s of solids){if(s.kind==='lava'&&overlaps(s,0.05)){die();return;}}
  }
  if(P.onGround)lastGY=P.pos.y;
  if(P.pos.y<-30)die();
}

function gameplay(dt,now){
  for(const c of coins){
    if(c.userData.got)continue;
    c.rotation.y+=dt*2.5;
    c.position.y=c.userData.baseY+Math.sin(now*2+c.userData.ph)*0.15;
    const dx=c.position.x-P.pos.x,dy=c.position.y-(P.pos.y+1.3),dz=c.position.z-P.pos.z;
    if(dx*dx+dy*dy+dz*dz<1.8*1.8){
      c.userData.got=true;c.visible=false;collected++;
      beep(988,0.1,'triangle',0.06);setTimeout(()=>beep(1480,0.16,'triangle',0.06),80);
      showMemory(c.userData.idx);updateHud();
    }
  }
  if(collected===coins.length&&!allHeartsToast){allHeartsToast=true;toast('Semua kenangan terkumpul! Temui dia di puncak 💖','#fff');}
  for(const cp of checkpoints){
    if(cp.active)continue;
    const dx=cp.pos.x-P.pos.x,dz=cp.pos.z-P.pos.z,dy=cp.pos.y-P.pos.y;
    if(dx*dx+dz*dz<2.2*2.2&&Math.abs(dy)<3){
      checkpoints.forEach(o=>{if(o!==cp&&o.active)setCheckpointColor(o,false);o.active=o===cp;});
      setCheckpointColor(cp,true);spawn.copy(cp.pos).y+=0.3;
      toast('💗 Checkpoint: '+cp.name,'#fff');beep(620,0.12,'triangle',0.06);setTimeout(()=>beep(930,0.18,'triangle',0.06),110);
    }
  }
  // Bertemu dia
  const nx=NPC_POS.x-P.pos.x,nz=NPC_POS.z-P.pos.z,ny=NPC_POS.y-P.pos.y;
  bubble.visible=(nx*nx+nz*nz<14*14&&Math.abs(ny)<6);
  if(collected===coins.length&&nx*nx+nz*nz<3.8*3.8&&Math.abs(ny)<3){startHug(true);return;}
  hugBtn.classList.toggle('show',nx*nx+nz*nz<36&&Math.abs(ny)<3&&!hug);
}

function lerpAngle(a,b,t){const d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*t;}
function animateAvatar(dt,now){
  const sp=Math.hypot(P.vel.x,P.vel.z);
  if(sp>0.6)P.face=lerpAngle(P.face,Math.atan2(P.vel.x,P.vel.z),Math.min(1,dt*14));
  her.g.position.copy(P.pos);her.g.rotation.y=P.face;
  if(!P.onGround){
    her.legL.rotation.x=0.4;her.legR.rotation.x=-0.3;her.armL.rotation.x=-2.7;her.armR.rotation.x=-2.7;
  }else{
    P.anim+=dt*sp*1.3;
    const sw=Math.sin(P.anim)*Math.min(1,sp/6)*0.95;
    her.legL.rotation.x=sw;her.legR.rotation.x=-sw;her.armL.rotation.x=-sw;her.armR.rotation.x=sw;
  }
  // NPC: menghadap dia & bergoyang manis
  const nx=P.pos.x-NPC_POS.x,nz=P.pos.z-NPC_POS.z;
  if(nx*nx+nz*nz<20*20)him.g.rotation.y=lerpAngle(him.g.rotation.y,Math.atan2(nx,nz),Math.min(1,dt*5));
  him.g.position.y=NPC_POS.y+Math.abs(Math.sin(now*3))*0.12;
  npcHeart.position.y=3.9+Math.sin(now*3)*0.15;
  const ps=1+Math.sin(now*5)*0.12;npcHeart.scale.set(ps,ps,1);
  const hugging=!!hug;
  bouquet.visible=!hugging;
  const ua=hugging?-1.75:-1.0;him.armL.rotation.x=ua;him.armR.rotation.x=ua;
  if(hugging){
    const fa=Math.atan2(-hug.dir.x,-hug.dir.z);
    P.face=fa;her.g.rotation.y=fa;
    him.g.rotation.y=Math.atan2(hug.dir.x,hug.dir.z);
    her.armL.rotation.x=-1.75;her.armR.rotation.x=-1.75;her.legL.rotation.x=0;her.legR.rotation.x=0;
  }
}

function updateCamera(){
  const tx=P.pos.x,ty=P.pos.y+2.0,tz=P.pos.z,cp=Math.cos(pitch);
  camera.position.set(tx+Math.sin(yaw)*cp*dist,Math.max(0.4,ty+Math.sin(pitch)*dist),tz+Math.cos(yaw)*cp*dist);
  camera.lookAt(tx,ty,tz);
  sun.target.position.copy(P.pos);
  sun.position.set(P.pos.x+30,P.pos.y+50,P.pos.z+20);
}

function ambient(dt,now){
  for(const c of clouds){c.position.x+=dt*1.2;if(c.position.x>130)c.position.x=-130;}
  for(const s of floaters){
    s.position.y+=s.userData.vy*dt;
    s.position.x+=Math.sin(now+s.userData.ph)*dt*0.6;
    if(s.position.y>45)s.position.y=-2;
  }
  const a=petGeo.attributes.position.array;
  for(let i=0;i<PET;i++){
    a[i*3+1]-=dt*1.4;a[i*3]+=Math.sin(now*1.3+i)*dt*0.8;
    if(a[i*3+1]<P.pos.y-6||Math.abs(a[i*3]-P.pos.x)>32||Math.abs(a[i*3+2]-P.pos.z)>32){
      a[i*3]=P.pos.x+(Math.random()-0.5)*60;a[i*3+1]=P.pos.y+8+Math.random()*18;a[i*3+2]=P.pos.z+(Math.random()-0.5)*60;
    }
  }
  petGeo.attributes.position.needsUpdate=true;
}

/* ---------- Loop ---------- */
let last=performance.now();
function frame(nowMs){
  requestAnimationFrame(frame);
  const dt=Math.min(0.033,(nowMs-last)/1000);last=nowMs;
  const now=nowMs/1000;
  if(started&&!won){
    if(hug){
      updateHug(dt);
      if(hug&&hug.ending){yaw+=dt*0.35;dist+=(10-dist)*Math.min(1,dt*2);pitch+=(0.22-pitch)*Math.min(1,dt*2);}
    }else{
      if(keys.KeyQ)yaw-=dt*2;if(keys.KeyE)yaw+=dt*2;
      physics(dt);gameplay(dt,now);
      time+=dt;timeTxt.textContent=fmt(time);
    }
  }else if(!started){yaw+=dt*0.25;}
  else if(won){yaw+=dt*0.2;}
  updateCat(dt,now);updateBursts(dt);updateFireworks(dt);
  animateAvatar(dt,now);updateCamera();ambient(dt,now);drawConfetti(dt);
  renderer.render(scene,camera);
}

/* ---------- Menu ---------- */
document.getElementById('introTitle').textContent=CONFIG.title;
document.getElementById('introSub').textContent=CONFIG.subtitle;
document.getElementById('introText').textContent=CONFIG.intro;
document.title=CONFIG.title.replace(/[^\w\s\-ke]/g,'').trim()||'Happy Mensive';
const swWrap=document.getElementById('swatches');
[0xff7eb3,0xe53968,0xb79cff,0x7ec8ff,0xffffff,0xffb26b].forEach((c,i)=>{
  const d=document.createElement('div');d.className='sw'+(i===0?' sel':'');
  d.style.background='#'+new THREE.Color(c).getHexString();
  d.onclick=()=>{shirtMat.color.setHex(c);[...swWrap.children].forEach(x=>x.classList.remove('sel'));d.classList.add('sel');};
  swWrap.appendChild(d);
});
document.getElementById('startBtn').onclick=()=>{
  document.getElementById('overlay').classList.add('hidden');
  started=true;beep(660,0.12,'triangle',0.05);
  clearInterval(mTimer);mTimer=setInterval(musicTick,300);
};
updateHud();
requestAnimationFrame(frame);
})();
