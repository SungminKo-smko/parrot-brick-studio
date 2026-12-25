'use strict';
const $=id=>document.getElementById(id), C={cream:'#f0d9a4',mint:'#96c9ac',blue:'#91bddc',coral:'#eaa49b',wood:'#c79870',white:'#fff1d6',glass:'#94d3da'};
const baseTypes=[
 {name:'바닥 브릭',w:2,d:4,c:C.cream,n:4},{name:'민트 벽돌',w:1,d:2,c:C.mint,n:6},{name:'창문 브릭',w:2,d:1,c:C.glass,n:2},{name:'나무 벽돌',w:1,d:2,c:C.wood,n:2},{name:'지붕 플레이트',w:2,d:4,c:C.coral,n:2},{name:'작은 장식',w:1,d:1,c:C.blue,n:3},{name:'꽃잎 블록',w:1,d:1,c:'#f1b4c3',n:0},{name:'잎사귀 블록',w:1,d:1,c:'#7aaa76',n:0},{name:'몸통 브릭',w:2,d:2,c:'#94c6af',n:0},{name:'노란 부리',w:1,d:1,c:'#efc374',n:0},{name:'눈동자 블록',w:1,d:1,c:'#454c52',n:0},{name:'아이보리 브릭',w:2,d:2,c:'#f5e9cd',n:0},{name:'라벤더 장식',w:1,d:1,c:'#b7a6d9',n:0},{name:'살구 장식',w:1,d:1,c:'#f2ad7c',n:0},{name:'코랄 벽돌',w:1,d:2,c:'#eaa49b',n:0},{name:'파랑 벽돌',w:1,d:2,c:'#82b9d8',n:0},{name:'보라 벽돌',w:1,d:2,c:'#b4a3d5',n:0},{name:'노란 정사각 브릭',w:2,d:2,c:'#eec770',n:0},{name:'파랑 정사각 브릭',w:2,d:2,c:'#90b9d5',n:0},{name:'분홍 정사각 브릭',w:2,d:2,c:'#e7a7bc',n:0},{name:'연보라 플레이트',w:2,d:4,c:'#b8aad2',n:0},{name:'연두 플레이트',w:2,d:4,c:'#a5caa3',n:0}];
const house=[
 [0,2,2,0,0],[0,4,2,0,0],[0,2,2,1,0],[0,4,2,1,0],
 [1,2,2,2,0],[1,2,4,2,0],[1,5,2,2,0],[1,5,4,2,0],
 [2,3,2,2,0],[2,3,5,2,0],
 [1,2,2,3,0],[1,5,2,3,0],[3,2,4,3,0],[3,5,4,3,0],
 [4,2,2,4,0],[4,4,2,4,0]];
const sets=[
 {name:'구름이의 작은 집',desc:'포근한 민트색 집',recipe:house},
 {name:'밀크의 꽃 정원',desc:'꽃과 벤치가 있는 작은 정원',recipe:[
 [0,1,2,0,0],[0,3,2,0,0],[0,5,2,0,0],
 [3,2,3,1,0],[3,5,3,1,0],[4,2,3,2,1],[1,2,3,3,1],[1,4,3,3,1],
 [7,1,2,1,0],[7,1,5,1,0],[7,6,2,1,0],[7,6,5,1,0],
 [6,1,2,2,0],[6,1,5,2,0],[6,6,2,2,0],[6,6,5,2,0],[5,1,3,1,0],[5,6,4,1,0]]},
 {name:'치즈의 미니 베이커리',desc:'큼직한 창문과 분홍 지붕',recipe:[
 [0,1,2,0,0],[0,3,2,0,0],[0,5,2,0,0],
 [3,1,2,1,0],[3,1,4,1,0],[3,6,2,1,0],[3,6,4,1,0],
 [2,2,2,1,0],[2,4,2,1,0],[1,2,5,1,1],[1,4,5,1,1],
 [1,1,2,2,0],[1,1,4,2,0],[1,6,2,2,0],[1,6,4,2,0],
 [2,2,2,2,0],[2,4,2,2,0],[11,3,3,1,0],
 [4,1,2,3,0],[4,3,2,3,0],[4,5,2,3,0],[6,3,2,4,0],[6,4,2,4,0],[5,3,3,4,0],[5,4,3,4,0]]},
 {name:'스카이의 앵무새 조각상',desc:'부리와 날개까지 조립하는 앵무새',recipe:[
 [0,2,2,0,0],[0,4,2,0,0],[9,3,4,1,0],[9,4,4,1,0],
 [8,3,2,1,0],[8,3,3,2,0],[8,3,3,3,0],
 [1,2,3,1,0],[1,5,3,1,0],[1,2,3,2,0],[1,5,3,2,0],[1,2,3,3,0],[1,5,3,3,0],[5,2,4,4,0],[5,5,4,4,0],
 [11,3,3,4,0],[11,3,3,5,0],[11,3,3,6,0],
 [10,3,4,7,0],[10,4,4,7,0],[9,3,3,7,0],[9,4,3,7,0],[5,3,2,2,0]]}
];
// Endless sets are deterministic: the same stage number always regenerates the same kit.
const generatedSets=new Map();
function rawSetAt(index){
 if(!Number.isSafeInteger(index)||index<0)throw new Error('Invalid set index');
 if(index<sets.length)return sets[index];
 if(generatedSets.has(index))return generatedSets.get(index);
 const n=index-sets.length, kind=n%8, cycle=Math.floor(n/8);
 let seed=(Math.imul(index+1,0x9e3779b1)^0x83db58a7)>>>0;
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
 const pick=list=>list[Math.floor(rand()*list.length)];
 const friends=['밀크','치즈','민트','버터','코코아','스카이','구름이'];
 const moods=['작은','반짝이는','포근한','달콤한','꿈꾸는','동화 속','햇살 가득','무지개'];
 const accent=pick([5,6,7,9,12,13]),wall=pick([1,3,14,15,16]),square=pick([8,11,17,18,19]),roof=pick([0,4,20,21]);
 const parts=[],cells=new Set();
 function dims(t,r){let b=baseTypes[t];return r%2?[b.d,b.w]:[b.w,b.d]}
 function put(t,x,z,y,r=0,optional=false){
  let [w,d]=dims(t,r); if(x<0||z<0||x+w>8||z+d>8||y<0||y>8)return false;
  let supported=y===0;for(let a=x;a<x+w;a++)for(let b=z;b<z+d;b++){if(cells.has(a+','+b+','+y))return false;if(cells.has(a+','+b+','+(y-1)))supported=true}
  if(!supported)return false;
  parts.push([t,x,z,y,r]);for(let a=x;a<x+w;a++)for(let b=z;b<z+d;b++)cells.add(a+','+b+','+y);return true
 }
 function drop(t,x,z,r=0){let [w,d]=dims(t,r),y=0;for(let a=x;a<x+w;a++)for(let b=z;b<z+d;b++)for(let k=0;k<9;k++)if(cells.has(a+','+b+','+k))y=Math.max(y,k+1);return y<=7&&put(t,x,z,y,r)}
 // A six-by-four tiled foundation. Colour choices and orientation alter each model.
 const base=pick([0,20,21]);[1,3,5].forEach(x=>put(base,x,2,0));
 let object,desc;
 if(kind===0){object='분수 광장';desc='중앙 분수와 꽃이 피어 있는 광장';
  put(2,2,2,1);put(2,4,2,1);put(2,2,5,1);put(2,4,5,1);put(2,1,3,1,1);put(2,6,3,1,1);
  put(square,3,3,1);put(8,3,3,2);put(2,3,3,3);put(5,3,3,4);put(5,4,3,4);
  [[1,2],[6,2],[1,5],[6,5]].forEach(([x,z])=>{drop(7,x,z);drop(accent,x,z)});
 }else if(kind===1){object='미니 기차';desc='기관차와 작은 객차를 연결하는 세트';
  [[1,2],[1,5],[3,2],[3,5],[5,2],[5,5]].forEach(([x,z])=>put(10,x,z,1));
  put(roof,1,3,1,1);put(square,5,3,1);
  put(14,1,3,2,1);put(14,1,4,2,1);put(8,3,3,2);
  put(2,1,4,3);put(2,3,4,3);put(square,1,3,4);put(9,4,3,3);put(5,4,3,4);
  put(wall,5,3,2);put(wall,6,3,2);put(accent,5,3,3);put(accent,6,4,3);
 }else if(kind===2){object='구름 다리';desc='두 기둥을 잇는 공중 다리와 난간';
  put(square,1,3,1);put(square,5,3,1);put(square,1,3,2);put(square,5,3,2);
  put(roof,2,3,3,1);put(2,1,3,3,1);put(2,6,3,3,1);
  put(wall,2,3,4,1);put(wall,4,3,4,1);put(wall,2,4,4,1);put(wall,4,4,4,1);
  [[1,2],[6,2],[1,5],[6,5]].forEach(([x,z])=>{drop(7,x,z);drop(accent,x,z)});
 }else if(kind===3){object=pick(['디저트 가게','아이스크림 가게','과일 주스 가게']);desc='창문과 카운터가 달린 작은 가게';
  [1,6].forEach(x=>[2,4].forEach(z=>{put(wall,x,z,1);put(wall,x,z,2)}));
  put(2,2,2,1);put(2,4,2,1);put(2,2,2,2);put(2,4,2,2);
  put(square,3,4,1);put(roof,1,2,3);put(roof,3,2,3);put(roof,5,2,3);
  [2,3,4,5].forEach(x=>put(accent,x,5,4));
  put(9,3,3,4);put(6,4,3,4);put(13,3,3,5);
 }else if(kind===4){object=pick(['등대','전망대','종탑']);desc='층층이 쌓아 올리는 높은 탑';
  put(roof,2,2,1);put(roof,4,2,1);
  put(square,3,3,2);put(square,3,3,3);put(11,3,3,4);put(2,3,3,5);put(2,3,4,5);put(square,3,3,6);
  put(9,3,3,7);put(accent,4,4,7);
  [[2,2],[5,2],[2,5],[5,5]].forEach(([x,z])=>{drop(7,x,z);drop(accent,x,z)});
 }else if(kind===5){object=pick(['꼬마 배','보물선','구름 유람선']);desc='선체와 돛, 작은 선실을 조립하는 배';
  put(roof,1,3,1,1);put(square,5,3,1);
  put(14,1,3,2,1);put(14,1,4,2,1);put(14,3,3,2,1);put(14,3,4,2,1);
  put(11,5,3,2);put(2,5,3,3);put(2,5,4,3);put(square,5,3,4);
  put(3,3,3,3);put(3,3,3,4);put(3,3,3,5);put(2,3,3,6);put(2,3,4,6);put(accent,4,3,7);
  put(9,1,3,3);put(9,1,4,3);
 }else if(kind===6){object=pick(['생일 케이크','딸기 케이크','파티 케이크']);desc='예쁜 색 블록과 장식으로 만드는 케이크';
  put(roof,2,2,1);put(roof,4,2,1);
  put(square,2,2,2);put(square,4,2,2);put(square,2,4,2);put(square,4,4,2);
  put(11,3,3,3);put(11,3,3,4);
  [[2,2],[5,2],[2,5],[5,5]].forEach(([x,z])=>{drop(accent,x,z);drop(6,x,z)});
  put(9,3,3,5);put(9,3,3,6);put(13,3,3,7);put(6,4,4,5);
 }else{object=pick(['미니 비행기','구름 비행선','꼬마 구조 비행기']);desc='몸체와 양 날개, 조종석을 만드는 비행기';
  put(square,3,2,1);put(square,3,4,1);put(square,1,3,1);put(square,5,3,1);
  put(roof,1,3,2,1);put(square,5,3,2);put(roof,3,2,3);
  put(2,3,2,4);put(2,3,3,4);put(5,3,2,5);put(5,4,2,5);
  put(wall,3,5,4,1);put(wall,3,5,5,1);put(accent,3,5,6);
  [[1,3],[6,3],[1,4],[6,4]].forEach(([x,z])=>drop(accent,x,z));
 }
 // Seeded decorations increase variety and gradually increase complexity without requiring a larger table.
 const extras=Math.min(14,2+Math.floor(cycle/2)+Math.floor(rand()*6));
 const positions=[];for(let x=1;x<=6;x++)for(let z=2;z<=5;z++)positions.push([x,z]);
 for(let i=positions.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[positions[i],positions[j]]=[positions[j],positions[i]]}
 for(let i=0;i<extras;i++){let [x,z]=positions[i];let top=0;for(let k=0;k<9;k++)if(cells.has(x+','+z+','+k))top=k+1;if(top<5)drop(pick([5,6,7,9,12,13,accent]),x,z)}
 const friend=n===0?'민트':friends[(n+Math.floor(rand()*friends.length))%friends.length],mood=n===0?'작은':pick(moods);
 const result={name:friend+'의 '+mood+' '+object,desc,recipe:parts};
 generatedSets.set(index,result);if(generatedSets.size>48)generatedSets.delete(generatedSets.keys().next().value);
 return result;
}

// Every kit has a decorated foundation plus a full model built from individual pieces.
const tinyOf=baseTypes.map((type,i)=>{
 if(type.w===1&&type.d===1)return i;
 let same=baseTypes.findIndex(t=>t.w===1&&t.d===1&&t.c===type.c);
 if(same>=0)return same;
 baseTypes.push({name:type.name.replace(/ 브릭$| 벽돌$| 플레이트$/,'')+' 미니',w:1,d:1,c:type.c,n:0});return baseTypes.length-1;
});
const pathTypes=[baseTypes.push({name:'아이보리 바닥 타일',w:1,d:1,c:'#e9ddc2',n:0})-1,
 baseTypes.push({name:'모래색 바닥 타일',w:1,d:1,c:'#cfb88e',n:0})-1,
 baseTypes.push({name:'민트 바닥 타일',w:2,d:1,c:'#9bbfa5',n:0})-1,
 baseTypes.push({name:'아이보리 긴 타일',w:2,d:1,c:'#e9ddc2',n:0})-1];
const largeKits=new Map();
function classicSetAt(index){
 if(largeKits.has(index))return largeKits.get(index);
 const raw=rawSetAt(index),parts=[],prefix=[0];
 // Tile the eight-by-eight base: half small tiles, half two-stud tiles.
 for(let z=0;z<8;z++){
  if(z%2===0)for(let x=0;x<8;x++)parts.push([pathTypes[(x+Math.floor(z/2)+index)%2],x,z,0,0]);
  else for(let x=0;x<8;x+=2)parts.push([pathTypes[2+((x/2+z+index)%2)],x,z,0,0]);
 }
 // Build a low perimeter, leaving an open entrance for the miniature.
 let edgeColor=[7,5,6,9,12,13][index%6];
 for(let z=0;z<8;z++)for(let x=0;x<8;x++){
  if(x!==0&&x!==7&&z!==0&&z!==7)continue;
  if(z===7&&(x===3||x===4))continue;
  parts.push([(x+z)%2?7:edgeColor,x,z,1,0]);
 }
 for(const [x,z] of [[0,0],[7,0],[0,7],[7,7]])parts.push([index%2?6:9,x,z,2,0]);
 let needed=Math.max(0,105-parts.length-raw.recipe.length);
 // Keep the big bricks where possible; subdivide a few matching-colour pieces
 // into real individual one-stud bricks to reach the minimum piece count.
 raw.recipe.forEach((p,i)=>{
  let [type,x,z,y,r]=p,t=baseTypes[type],w=r%2?t.d:t.w,d=r%2?t.w:t.d;
  let split=needed>0&&w*d>1&&i>1;
  if(split){for(let dx=0;dx<w;dx++)for(let dz=0;dz<d;dz++)parts.push([tinyOf[type],x+dx,z+dz,y+1,0]);needed-=w*d-1;}
  else parts.push([type,x,z,y+1,r]);
  prefix.push(parts.length);
 });
 // All provided models fit the decorated foundation; the result has at least 105 pieces.
 const result={...raw,recipe:parts,legacyPrefix:prefix,legacyLength:raw.recipe.length,bagBreak:Math.ceil(parts.length/2)};
 largeKits.set(index,result);if(largeKits.size>48)largeKits.delete(largeKits.keys().next().value);return result;
}

// Original miniature collection: each visible detail is a real, counted piece.
const detailTypes={};
function detail(name,c,shape='brick',w=1,d=1){
 const key=[name,c,shape,w,d].join('/');
 if(detailTypes[key]!==undefined)return detailTypes[key];
 const i=baseTypes.length;baseTypes.push({name,c,shape,w,d,n:0});return detailTypes[key]=i
}
const palettes=[
 ['#ead6b5','#4f9380','#c47364','#f7eee1','#859f70','#ae8863'],
 ['#f1e2ca','#83aa91','#b77b98','#fff4df','#719c6b','#b98a61'],
 ['#f3d0ac','#c28070','#864b57','#fff2d5','#8daa77','#986849'],
 ['#d3e6dc','#478c90','#e4ac63','#fff1d6','#6e9d73','#997451'],
 ['#d9d9e8','#6c82a8','#d498ac','#fff0d3','#7d9a74','#a48363'],
 ['#e5cfb5','#ad8065','#4d8f87','#fdf2cf','#829b62','#865a44']
];
// Allocate fixed type IDs so saved block numbers remain valid on every device.
const paletteParts=palettes.map(([cream,wall,roof,white,green,wood])=>({
 floor:detail('돌길 타일',cream,'tile'),grass:detail('잔디 플레이트',green,'plate'),water:detail('물결 타일','#76b9c7','tile'),sand:detail('모래 타일','#ddc498','tile'),
 wall:detail('벽돌',wall),wall2:detail('긴 벽돌',wall,'brick',2,1),trim:detail('크림 몰딩',cream,'brick'),trim2:detail('긴 몰딩',cream,'brick',2,1),
 tile:detail('매끈한 장식 타일',white,'tile'),roof:detail('경사 지붕',roof,'slope'),ridge:detail('지붕 마루',roof,'tile'),roof2:detail('지붕 벽돌',roof),roofSpan:detail('긴 지붕 연결판',roof,'brick',4,1),headSpan:detail('머리 연결 브릭',cream,'brick',1,2),
 glass:detail('창틀 유리','#82c3d3','window'),door:detail('나무 출입문',wood,'door'),wood:detail('나무 브릭',wood),wood2:detail('긴 나무 브릭',wood,'brick',2,1),
 leaf:detail('나뭇잎',green,'foliage'),flower:detail('꽃송이',roof,'flower'),flower2:detail('하얀 꽃송이',white,'flower'),pot:detail('화분',wood,'round'),
 lamp:detail('유리 조명','#f4db8a','lamp'),post:detail('기둥',cream,'round'),round:detail('원통 블록',wall,'round'),round2:detail('원통 블록',roof,'round'),
 wheel:detail('바퀴','#30383e','wheel'),dark:detail('검정 브릭','#424b4d'),gold:detail('금빛 장식','#e9b651','round'),eye:detail('눈동자','#263638','eye'),
 sign:detail('가게 간판',roof,'sign'),cake:detail('케이크 크림',white,'round'),berry:detail('딸기 장식','#d96c79','round'),beak:detail('앵무새 부리','#f2bb68','slope')
}));
const legacyIndexes=new Set();
try{const saved=JSON.parse(localStorage.getItem('parrotbrick-v1'));if(saved){for(const [i,s] of Object.entries(saved.snapshots||{}))if(s.kitVersion!==3&&((s.step||0)>0||s.opened||s.boxOpened||s.complete||s.blocks?.length))legacyIndexes.add(+i);if(saved.kitVersion!==3&&((saved.step||0)>0||saved.opened||saved.boxOpened||saved.blocks?.length))legacyIndexes.add(saved.setIndex||0);for(const i of saved.legacyIndexes||[])legacyIndexes.add(i)}}catch(e){}
const premiumKits=new Map();
function premiumSetAt(index){
 if(premiumKits.has(index))return premiumKits.get(index);
 const raw=rawSetAt(index),kind=index<4?['house','garden','bakery','bird'][index]:['fountain','train','bridge','bakery','tower','boat','cake','plane'][(index-4)%8];
 const t=paletteParts[index%paletteParts.length],parts=[],occupied=new Map();
 const key=(x,z,y)=>x+','+z+','+y;
 function put(id,x,z,y,r=0){
  const a=baseTypes[id],w=r%2?a.d:a.w,d=r%2?a.w:a.d;
  if(x<0||z<0||x+w>8||z+d>8||y<0||y>13)return false;
  let support=y===0;
  for(let dx=0;dx<w;dx++)for(let dz=0;dz<d;dz++){if(occupied.has(key(x+dx,z+dz,y)))return false;if(occupied.has(key(x+dx,z+dz,y-1)))support=true}
  if(!support)return false;
  parts.push([id,x,z,y,r]);for(let dx=0;dx<w;dx++)for(let dz=0;dz<d;dz++)occupied.set(key(x+dx,z+dz,y),id);return true
 }
 function top(x,z){for(let y=13;y>=0;y--)if(occupied.has(key(x,z,y)))return y+1;return 0}
 function drop(id,x,z,r=0){const a=baseTypes[id],w=r%2?a.d:a.w,d=r%2?a.w:a.d;let y=0;for(let i=0;i<w;i++)for(let j=0;j<d;j++)y=Math.max(y,top(x+i,z+j));return put(id,x,z,y,r)}
 function ring(x1,z1,x2,z2,y,fn){for(let z=z1;z<=z2;z++)for(let x=x1;x<=x2;x++)if(x===x1||x===x2||z===z1||z===z2){let v=fn(x,z);if(v!==null)put(v,x,z,y)}}
 function rect(x1,z1,x2,z2,y,id){for(let z=z1;z<=z2;z++)for(let x=x1;x<=x2;x++)put(id,x,z,y)}
 function plant(x,z,flower=t.flower){drop(t.pot,x,z);drop(t.leaf,x,z);drop(flower,x,z)}
 function tree(x,z){drop(t.wood,x,z);drop(t.wood,x,z);drop(t.leaf,x,z);drop(t.leaf,x,z);for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){let a=x+dx,b=z+dz;if(a>=0&&b>=0&&a<8&&b<8&&top(a,b)<3){drop(t.leaf,a,b);drop(t.leaf,a,b)}}}
 function lamp(x,z){drop(t.post,x,z);drop(t.lamp,x,z)}
 // A detailed landscaped foundation, rather than a generic raised brick fence.
 for(let z=0;z<8;z++)for(let x=0;x<8;x++){
  let watery=kind==='boat'||kind==='bridge',track=kind==='train'&&(z===3||z===5);
  let path=x===3||x===4||z===7||(index>=4&&((index>>>2)%3===1?z===0:(index>>>2)%3===2?x===0:false));
  let type=watery?(x===0||x===7?t.sand:t.water):track?t.dark:path?t.floor:(kind==='cake'?t.tile:t.grass);
  put(type,x,z,0)
 }
 if(kind==='house'||kind==='bakery'){
  const bakery=kind==='bakery';rect(1,1,6,5,1,t.floor);
  // A five-storey façade with a proper door, picture windows and corner pilasters.
  for(let y=2;y<=5;y++)ring(1,1,6,5,y,(x,z)=>{
   if((x===1||x===6)&&(z===1||z===5))return t.trim;
   if(z===5&&x===3&&y<5)return t.door;
   if(z===5&&(x===2||x===4||x===5)&&y>=3&&y<=4)return t.glass;
   if((x===1||x===6)&&z===3&&y>=3&&y<=4)return t.glass;
   if(z===1&&x>=3&&x<=4&&y===3)return t.glass;
   return y===5?t.trim:t.wall
  });
  // Roof pieces form a pitched, tiled roof; the upper ridgeline is supported.
  for(let y=2;y<=5;y++)for(let z=2;z<=4;z++)put(t.wall,3,z,y);
  for(let z=1;z<=5;z++){put(t.roof,1,z,6);put(t.roofSpan,2,z,6);put(t.roof,6,z,6,2)}
  for(let z=1;z<=5;z++)for(let x=2;x<=5;x++)put(x===2||x===5?t.roof:t.roof2,x,z,7,x===5?2:0);
  for(let z=1;z<=5;z++)for(let x=3;x<=4;x++)put(t.ridge,x,z,8);
  drop(t.wood,5,2);drop(t.wood,5,2);drop(t.trim,5,2);
  // Windowsill pots, doorstep, outdoor lanterns and bakery awning.
  put(t.floor,3,6,1);put(t.floor,4,6,1);
  plant(1,6);plant(6,6,t.flower2);lamp(0,5);lamp(7,5);
  if(bakery){for(let x=2;x<=5;x++){drop(x%2?t.roof:t.trim,x,6);drop(x%2?t.trim:t.roof,x,6)}drop(t.sign,4,5)}
  else{plant(0,2,t.flower2);plant(7,2)}
 }else if(kind==='garden'||kind==='fountain'){
  // Water basin, fountain column, a pergola and benches.
  rect(2,2,5,5,1,t.water);ring(1,1,6,6,1,()=>t.trim);
  ring(2,2,5,5,2,()=>t.round);rect(3,3,4,4,2,t.water);
  rect(3,3,4,4,3,t.post);rect(3,3,4,4,4,t.water);drop(t.lamp,3,3);
  for(const [x,z] of [[1,1],[6,1],[1,6],[6,6]])plant(x,z,(x+z)%2?t.flower:t.flower2);
  for(const x of [1,6]){drop(t.wood,x,3);drop(t.wood,x,4);drop(t.wood,x,3);drop(t.wood,x,4);drop(t.trim,x,3)}
  if(kind==='garden'){tree(0,2);tree(7,2)}else{lamp(0,3);lamp(7,3);lamp(0,6);lamp(7,6)}
 }else if(kind==='bird'){
  // Parrot with rounded shoulders, two wings and individually assembled face.
  rect(2,2,5,5,1,t.trim);rect(3,3,4,4,2,t.wood);
  for(let x=3;x<=4;x++)put(t.gold,x,4,3);
  rect(3,3,4,3,3,t.wall);rect(3,3,4,4,4,t.wall);
  rect(3,3,4,4,5,t.wall);rect(3,3,4,4,6,t.wall);
  for(let z=2;z<=4;z++){put(t.wall,2,z,1);put(t.wall,5,z,1);for(let y=2;y<=5;y++){put(t.wall,2,z,y);put(t.wall,5,z,y)}}
  for(let z=2;z<=4;z++){put(t.roof,2,z,6,2);put(t.roof,5,z,6,0)}
  for(let x=2;x<=5;x++)put(t.trim,x,3,7);
  for(let x=2;x<=5;x++)put(t.headSpan,x,3,8);
  for(let x=2;x<=5;x++)put(x===2||x===5?t.eye:t.beak,x,4,9);
  for(let x=2;x<=5;x++)put(t.trim,x,3,9);
  put(t.trim,3,3,10);put(t.trim,4,3,10);
  put(t.roof,3,3,11);put(t.roof,4,3,11,2);
  plant(0,2);plant(7,2,t.flower2);plant(0,6);plant(7,6);
 }else if(kind==='train'){
  for(let x=0;x<8;x++){put(t.wood,x,3,1);put(t.wood,x,5,1)}
  for(let x of [1,2,4,5,6])for(let z of [3,5])put(t.wheel,x,z,2);
  for(let x=1;x<=6;x++)for(let z=3;z<=5;z++)put(t.dark,x,z,3);
  for(let x=1;x<=3;x++)for(let z=3;z<=5;z++)put(t.round,x,z,4);
  for(let x=1;x<=3;x++)for(let z=3;z<=5;z++)put(t.round,x,z,5);
  for(let x=4;x<=6;x++)for(let z=3;z<=5;z++)put(t.wall,x,z,4);
  for(let x=4;x<=6;x++)for(let z=3;z<=5;z++)put(z===4?t.trim:t.glass,x,z,5);
  rect(4,3,6,5,6,t.roof2);drop(t.round2,2,4);drop(t.dark,2,4);drop(t.lamp,1,4);plant(0,0);plant(7,7);lamp(0,7);
 }else if(kind==='bridge'){
  for(let x of [0,1,6,7])for(let z=2;z<=5;z++){put(t.trim,x,z,1);put(t.wall,x,z,2);put(t.trim,x,z,3)}
  for(let x=1;x<=6;x++)for(let z=3;z<=4;z++){if(x>1&&x<6){put(t.post,x,z,1);put(t.post,x,z,2);put(t.post,x,z,3)}put(t.wood,x,z,4)}
  for(let x=1;x<=6;x++)for(let z of [2,5]){if(x>1&&x<6){put(t.post,x,z,1);put(t.post,x,z,2);put(t.post,x,z,3)}put(t.trim,x,z,4);put(t.post,x,z,5)}
  for(let x of [0,7])for(let z of [0,7])plant(x,z);lamp(0,1);lamp(7,6);
 }else if(kind==='tower'){
  rect(2,2,5,5,1,t.trim);for(let y=2;y<=7;y++)ring(2,2,5,5,y,(x,z)=>y===4||y===6?t.trim:(x===3||x===4)&&z===5&&y===3?t.glass:t.wall);
  rect(2,2,5,5,8,t.trim);ring(2,2,5,5,9,(x,z)=>(x+z)%2?t.glass:t.post);
  rect(2,2,5,5,10,t.roof2);rect(3,3,4,4,11,t.roof);drop(t.lamp,3,3);
  for(let x of [0,7])for(let z of [1,6])plant(x,z);lamp(1,6);lamp(6,6);
 }else if(kind==='boat'){
  rect(1,3,6,4,1,t.wood);rect(2,2,5,5,1,t.wood);rect(2,2,5,5,2,t.trim);
  for(let x=1;x<=6;x++)for(let z of [3,4])put(t.wall,x,z,2);
  ring(2,2,5,5,3,(x,z)=>t.wood);rect(4,3,5,4,3,t.wood);rect(4,3,5,4,4,t.glass);rect(4,3,5,4,5,t.roof2);
  for(let y=3;y<=8;y++)put(t.wood,3,3,y);
  for(let y=3;y<=7;y++)put(t.trim,3,4,y);
  for(let y=4;y<=6;y++)put(t.trim,2,3,y); // supported from the deck edge
  drop(t.roof,3,3);drop(t.lamp,5,4);drop(t.gold,1,3);drop(t.gold,6,4);
  for(let x of [0,7])for(let z of [1,6])plant(x,z);
 }else if(kind==='cake'){
  rect(1,1,6,6,1,t.trim);rect(1,1,6,6,2,t.roof2);
  for(let y=3;y<=5;y++)rect(2,2,5,5,y,y===4?t.roof2:t.trim);
  rect(3,3,4,4,6,t.cake);rect(3,3,4,4,7,t.berry);drop(t.lamp,3,3);
  for(let x of [1,6])for(let z=2;z<=5;z++){drop(t.cake,x,z);drop(t.berry,x,z)}
  for(let x=2;x<=5;x++)for(let z of [1,6])drop(t.cake,x,z);
 }else{ // Plane with a runway, fuselage, cockpit, engine pods and tail.
  for(let x=1;x<=6;x++)put(x%2?t.trim:t.dark,x,0,1);
  rect(3,1,4,6,1,t.dark);rect(3,1,4,6,2,t.wall);rect(3,1,4,6,3,t.wall);
  rect(1,3,6,4,1,t.trim);rect(1,3,6,4,2,t.roof2);
  for(let x of [1,6]){drop(t.round,x,3);drop(t.round,x,4)}
  rect(3,2,4,3,4,t.glass);rect(3,4,4,5,4,t.trim);
  rect(3,5,4,6,4,t.roof2);rect(3,5,4,6,5,t.roof2);drop(t.roof,3,6);drop(t.roof,4,6);
  rect(3,1,4,1,4,t.roof);for(let x of [0,7])for(let z of [1,6])lamp(x,z);
 }
 // Distinct seasonal planting details; fill any low-count kit with supported décor.
 const corners=[[0,0],[7,0],[0,7],[7,7],[0,3],[7,4],[1,7],[6,7]];
 if(index>=4){let k=(Math.imul(index+1,0x9e3779b1)>>>0);for(let i=0;i<4;i++){let [x,z]=corners[(k>>>(i*4))%corners.length];if(top(x,z)===1){if((k>>>(i*3))&1)plant(x,z,i%2?t.flower:t.flower2);else lamp(x,z)}}}
 for(let i=0;parts.length<112&&i<corners.length;i++){let [x,z]=corners[(i+index)%corners.length];plant(x,z,i%2?t.flower:t.flower2)}
 const result={...raw,recipe:parts,legacyPrefix:[0],legacyLength:parts.length,bagBreak:Math.ceil(parts.length/2),premium:true};
 premiumKits.set(index,result);if(premiumKits.size>48)premiumKits.delete(premiumKits.keys().next().value);return result
}
function setAt(index){return legacyIndexes.has(index)?classicSetAt(index):premiumSetAt(index)}

let setIndex=0,recipe=setAt(0).recipe,types=baseTypes.map(x=>({...x})),completed=[],snapshots={};
function useSet(index){setIndex=index;recipe=setAt(index).recipe;types=baseTypes.map((t,i)=>({...t,n:recipe.filter(p=>p[0]===i).length}));}
useSet(0);
const H=.62;
function piece(t,x,z,y,r=0){const a=types[t];return {t,x,z,y,r,w:r%2?a.d:a.w,d:r%2?a.w:a.d}}
const target=i=>recipe[i]?piece(...recipe[i]):null;
let blocks=[],opened=false,bagOpened=[false,false],boxOpened=false,mode='guide',selected=-1,rot=0,step=0,page=0,yaw=.66,pitch=.58,zoom=1,hover=null,removeMode=false,tear=0,spilled=false,pet=0,petTime=0;
function bagBreak(){return setAt(setIndex).bagBreak}
function bagParts(n){return n===1?recipe.slice(0,bagBreak()):recipe.slice(bagBreak())}
function stepBag(n=step){return n<bagBreak()?1:2}
function requiredBag(){if(mode==='free')return bagOpened[0]?(bagOpened[1]?0:2):1;return step>=recipe.length?0:stepBag()}
function canBuild(){return mode==='free'?bagOpened.some(Boolean):step>=recipe.length||bagOpened[stepBag()-1]}
function loadProgress(s={}){
 let kit=setAt(setIndex);mode=s.mode||'guide';
 if(s.kitVersion===2||s.kitVersion===3){step=Math.max(0,Math.min(recipe.length,s.complete?recipe.length:s.step||0));blocks=s.complete?recipe.map(p=>piece(...p)):(s.blocks||[]).map(b=>({...b}));bagOpened=Array.isArray(s.bagOpened)?[!!s.bagOpened[0],!!s.bagOpened[1]]:[!!s.opened,!!s.complete];boxOpened=!!s.boxOpened||bagOpened.some(Boolean)}
 else{
  let oldStep=Math.max(0,Math.min(kit.legacyLength,s.step||0)),finished=s.complete||oldStep===kit.legacyLength;
  if(mode==='guide'){step=finished?recipe.length:oldStep?kit.legacyPrefix[oldStep]:0;blocks=recipe.slice(0,step).map(p=>piece(...p))}
  else{blocks=(s.blocks||[]).map(b=>({...b}));step=0}
  bagOpened=[!!s.opened||!!finished,!!finished];boxOpened=!!s.boxOpened||bagOpened.some(Boolean);
 }
 opened=bagOpened.some(Boolean);page=Math.min(step,recipe.length-1);if(mode==='guide'&&step===recipe.length&&!completed.includes(setIndex))completed.push(setIndex)
}
try{let s=JSON.parse(localStorage.getItem('parrotbrick-v1'));if(s){completed=Array.isArray(s.completed)?s.completed.filter(i=>Number.isSafeInteger(i)&&i>=0):[];snapshots=s.snapshots||{};useSet(Number.isSafeInteger(s.setIndex)&&s.setIndex>=0?s.setIndex:0);loadProgress(s)}}catch(e){}
function remember(){const exact=mode==='guide'&&step===recipe.length&&blocks.length===recipe.length&&blocks.every((b,i)=>{let t=target(i);return b.t===t.t&&b.x===t.x&&b.z===t.z&&b.y===t.y&&b.r===t.r});const common={kitVersion:3,opened,bagOpened:[...bagOpened],boxOpened,step,mode,page};snapshots[setIndex]=exact?{...common,complete:true}:{...common,blocks:blocks.map(b=>({...b}))};}
const save=()=>{remember();try{localStorage.setItem('parrotbrick-v1',JSON.stringify({kitVersion:3,legacyIndexes:[...legacyIndexes],blocks,opened,bagOpened,boxOpened,step,mode,setIndex,completed,snapshots}))}catch(e){}};
function unlocked(i){return Number.isSafeInteger(i)&&i>=0&&(i===0||completed.includes(i-1)||completed.includes(i))}
function openSet(i){if(!unlocked(i)){toast('앞 세트를 먼저 완성해 줘!');return}if(i===setIndex){$('setOverlay').classList.remove('show');return}remember();useSet(i);loadProgress(snapshots[i]||{kitVersion:3});selected=-1;rot=0;hover=null;tear=0;spilled=false;removeMode=false;yaw=.66;zoom=1;$('setOverlay').classList.remove('show');$('finishOverlay').classList.remove('show');refresh();toast(setAt(i).name+' 조립을 시작해 봐!')}
let collectionPage=0;
function maxUnlocked(){return completed.reduce((max,i)=>Math.max(max,i+1),Math.max(0,setIndex))}
function showSets(p=Math.floor(setIndex/6)){let last=Math.max(3,maxUnlocked()+1);collectionPage=Math.max(0,Math.min(Math.floor(last/6),p));let grid=$('setGrid');grid.replaceChildren();let first=collectionPage*6,end=Math.min(last,first+5);
 for(let i=first;i<=end;i++){let set=setAt(i),button=document.createElement('button');button.className='setcard'+(i===setIndex?' currentset':'');button.disabled=!unlocked(i);let state=completed.includes(i)?'✓ 완성':i===setIndex?'조립 중':unlocked(i)?'조립 가능':'🔒 잠김';if(i===setIndex&&completed.includes(i))state='✓ 완성 · 현재';button.innerHTML='<canvas></canvas><span class="setcard-info"><b>세트 '+(i+1)+' · '+set.name+'</b><small>'+set.desc+' · '+set.recipe.length+'단계</small><span class="setstate">'+state+'</span></span>';button.onclick=()=>openSet(i);grid.appendChild(button)}
 $('collectionPrev').disabled=collectionPage===0;$('collectionNext').disabled=end>=last;$('collectionLabel').textContent=(first+1)+'–'+(end+1)+'번 세트 · 완성 '+completed.length+'개';$('setOverlay').classList.add('show');grid.querySelectorAll('canvas').forEach((c,j)=>renderModel(c,setAt(first+j).recipe.map(p=>piece(...p))));}
let exhibitYaw=.66,exhibitDrag=null,exhibitList=[];
function drawExhibit(){if(!$('finishOverlay').classList.contains('show'))return;renderModel($('finishCanvas'),exhibitList,{a:exhibitYaw,p:.54});}
function showExhibit(preview=false){exhibitYaw=.66;let kit=preview?premiumSetAt(setIndex):setAt(setIndex);exhibitList=preview?kit.recipe.map(p=>piece(...p)):[...blocks];$('exhibitHeading').textContent=preview?'완성 모습 미리보기':'완성!';$('finishName').textContent=kit.name;$('finishCount').textContent=exhibitList.length+'개 부품'+(preview?' · 완성 예상 모습':'으로 완성한 작품');$('finishMessage').textContent='작품을 잡고 좌우로 돌려 보세요.';$('finishNext').hidden=preview||!completed.includes(setIndex);$('finishContinue').hidden=preview;$('finishNext').textContent='다음 세트: '+setAt(setIndex+1).name;$('upgradeKit').hidden=!preview||!legacyIndexes.has(setIndex);$('finishOverlay').classList.add('show');drawExhibit()}
function finishSet(){if(!completed.includes(setIndex))completed.push(setIndex);refresh();showExhibit();pet=1;petTime=Date.now();drawBird()}
const available=t=>[1,2].reduce((n,b)=>n+(bagOpened[b-1]?bagParts(b).filter(p=>p[0]===t).length:0),0);
const qty=t=>Math.max(0,available(t)+(mode==='free'&&opened&&(t<pathTypes.at(-1)+1||Object.values(paletteParts[setIndex%paletteParts.length]).includes(t))?12:0)-blocks.filter(b=>b.t===t).length);
function resize(canvas){let r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}return {ctx:canvas.getContext('2d'),w:r.width||1,h:r.height||1,d}}
function shade(hex,m){let n=parseInt(hex.slice(1),16),f=x=>Math.max(0,Math.min(255,Math.round(x*m)));return 'rgb('+f(n>>16)+','+f((n>>8)&255)+','+f(n&255)+')'}
function renderer(canvas,options={}){let {ctx,w,h,d}=resize(canvas);ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 let a=options.a??yaw,p=options.p??pitch,cs=Math.cos(a),sn=Math.sin(a),cp=Math.cos(p),sp=Math.sin(p),s=options.s??Math.min(w/12.9,h/9.7)*zoom,ox=options.ox??w/2,oy=options.oy??h*.57,center=options.center??4;
 if(options.fit!==undefined){let height=options.fit,vs=[],us=[];for(let x of [-.2,8.2])for(let z of [-.2,8.2])for(let y of [-.24,height]){let u=(x-4)*cs-(z-4)*sn,v=(x-4)*sn+(z-4)*cs;us.push(u);vs.push(v*sp-y*cp)}
  s=Math.min(w*.87/(Math.max(...us)-Math.min(...us)),h*.79/(Math.max(...vs)-Math.min(...vs)))*(options.zoom??1);
  oy=h*.51-(Math.min(...vs)+Math.max(...vs))*s/2;
 }
 const proj=(x,y,z)=>{x-=center;z-=center;let u=x*cs-z*sn,v=x*sn+z*cs;return [ox+u*s,oy+(v*sp-y*cp)*s,v*cp+y*sp]};
 let faces=[];
 function face(pts,col,alpha=1,stroke=true){let vv=pts.map(q=>proj(...q));let dep=vv.reduce((sum,q)=>sum+q[2],0)/vv.length;faces.push({vv,dep,col,alpha,stroke})}
 function box(x,y,z,wid,hei,dep,c,alpha=1){let x2=x+wid,y2=y+hei,z2=z+dep;
 face([[x,y2,z],[x2,y2,z],[x2,y2,z2],[x,y2,z2]],shade(c,1.10),alpha);
 if(sn>0)face([[x2,y,z],[x2,y,z2],[x2,y2,z2],[x2,y2,z]],shade(c,.70),alpha);else face([[x,y,z2],[x,y,z],[x,y2,z],[x,y2,z2]],shade(c,.70),alpha);
 if(cs>0)face([[x,y,z2],[x2,y,z2],[x2,y2,z2],[x,y2,z2]],shade(c,.87),alpha);else face([[x2,y,z],[x,y,z],[x,y2,z],[x2,y2,z]],shade(c,.87),alpha);
 }
 function stud(x,y,z,col,rad=.29,hei=.14,alpha=1){const n=20,top=[],bottom=[];for(let i=0;i<n;i++){let a=i*2*Math.PI/n;top.push([x+Math.cos(a)*rad,y+hei,z+Math.sin(a)*rad]);bottom.push([x+Math.cos(a)*rad,y,z+Math.sin(a)*rad])}
 for(let i=0;i<n;i++){let j=(i+1)%n,aa=(i+.5)*2*Math.PI/n;if(Math.cos(aa)*sn+Math.sin(aa)*cs>-.1)face([bottom[i],bottom[j],top[j],top[i]],shade(col,.81+.12*Math.sin(aa)),alpha,false)}face(top,shade(col,1.12),alpha,true)}
 function brick(b,alpha=1,ghost=false){
  const info=types[b.t],c=ghost?'#79cba5':info.c,shape=ghost?'brick':(info.shape||'brick'),by=.24+b.y*H,x=b.x+.025,z=b.z+.025,w=b.w-.05,d=b.d-.05,hh=H-.025;
  if(shape==='slope'&&b.w===1&&b.d===1){
   let low=hh*.27,high=hh;const raw=[[0,0],[1,0],[1,1],[0,1]],rot=b.r%4;
   const pt=(i,y)=>{let [u,v]=raw[(i+rot)%4];return[x+u*w,by+y,z+v*d]};
   const hi=[low,high,high,low];face([pt(0,hi[0]),pt(1,hi[1]),pt(2,hi[2]),pt(3,hi[3])],shade(c,1.12),alpha);
   for(let i=0;i<4;i++){let j=(i+1)%4;face([pt(i,0),pt(j,0),pt(j,hi[j]),pt(i,hi[i])],shade(c,.78+i*.045),alpha)}return
  }
  if(['round','foliage','flower','lamp','eye'].includes(shape)){
   const cx=b.x+.5,cz=b.z+.5;
   if(shape==='flower'){stud(cx,by,cz,'#6d965c',.27,hh*.60,alpha);for(let i=0;i<5;i++){let a=i*2*Math.PI/5;stud(cx+Math.cos(a)*.24,by+hh*.50,cz+Math.sin(a)*.24,c,.19,hh*.45,alpha)}stud(cx,by+hh*.78,cz,'#f6cf74',.14,.13,alpha);return}
   if(shape==='foliage'){stud(cx,by,cz,c,.35,hh*.66,alpha);for(let i=0;i<4;i++){let a=i*Math.PI/2;stud(cx+Math.cos(a)*.16,by+hh*.40,cz+Math.sin(a)*.16,c,.27,hh*.55,alpha)}return}
   if(shape==='lamp'){stud(cx,by,cz,'#786d57',.34,.12,alpha);stud(cx,by+.12,cz,c,.36,hh*.65,alpha);stud(cx,by+hh*.74,cz,'#786d57',.28,.13,alpha);return}
   if(shape==='eye'){box(x,by,z,w,hh,d,'#f3e8ca',alpha);box(x+.17,by+.06,z+d-.07,w-.34,hh-.12,.09,c,alpha);box(x+.24,by+.34,z+d+.014,.13,.12,.025,'#fffaf0',alpha);return}
   stud(cx,by,cz,c,.43,hh,alpha);stud(cx,by+hh,cz,c,.26,.10,alpha);return;
  }
  if(shape==='window'||shape==='door'||shape==='sign'||shape==='wheel'){
   const frame=shape==='window'?'#f0dec0':shape==='wheel'?'#353c40':c;box(x,by,z,w,hh,d,frame,alpha);
   if(shape==='window'){box(x+.10,by+.095,z+d-.035,w-.20,hh-.18,.045,c,alpha);box(x+.10,by+.095,z+.0,w-.20,hh-.18,.045,c,alpha);box(x+w*.47,by+.08,z+d-.02,.05,hh-.15,.05,frame,alpha);box(x+w-.035,by+.095,z+.10,.045,hh-.18,d-.20,c,alpha);box(x-.01,by+.095,z+.10,.045,hh-.18,d-.20,c,alpha);}
   else if(shape==='door'){box(x+.10,by+.05,z+d-.02,w-.20,hh-.10,.04,'#815d46',alpha);box(x+.60,by+.25,z+d+.02,.09,.09,.04,'#e7c17b',alpha)}
   else if(shape==='sign'){box(x+.08,by+.12,z+d-.015,w-.16,hh-.24,.04,'#fff0d6',alpha);for(let k=0;k<3;k++)box(x+.16+k*.20,by+.28,z+d+.028,.12,.055,.02,c,alpha)}
   else{box(x+.14,by+.12,z+d-.02,w-.28,hh-.24,.04,'#b8bfc0',alpha);box(x+.34,by+.23,z+d+.025,.24,.17,.025,'#777f83',alpha)}
   stud(b.x+.5,by+hh,b.z+.5,frame,.27,.10,alpha);return
  }
  box(x,by,z,w,hh,d,c,alpha);
  if(shape==='tile'){box(x+.035,by+hh-.02,z+.035,w-.07,.035,d-.07,c,alpha);return}
  for(let i=0;i<b.w;i++)for(let j=0;j<b.d;j++)stud(b.x+i+.5,by+hh,b.z+j+.5,c,.29,.12,alpha)
 }
 function board(){box(-.12,-.22,-.12,8.24,.46,8.24,'#9ab99d');render();for(let x=0;x<8;x++)for(let z=0;z<8;z++)stud(x+.5,.24,z+.5,'#9ab99d',.27,.115);render()}
 function render(){faces.sort((a,b)=>a.dep-b.dep);for(let f of faces){ctx.globalAlpha=f.alpha;ctx.fillStyle=f.col;let minY=Math.min(...f.vv.map(v=>v[1])),maxY=Math.max(...f.vv.map(v=>v[1]));if(maxY-minY>11&&f.stroke){let g=ctx.createLinearGradient(0,minY,0,maxY);let rgb=f.col.match(/\d+/g);if(rgb&&rgb.length===3){let adjust=k=>'rgb('+rgb.map(v=>Math.min(255,Math.round(Number(v)*k))).join(',')+')';g.addColorStop(0,adjust(1.13));g.addColorStop(.32,f.col);g.addColorStop(1,adjust(.91));ctx.fillStyle=g}}ctx.beginPath();ctx.moveTo(f.vv[0][0],f.vv[0][1]);for(let v of f.vv.slice(1))ctx.lineTo(v[0],v[1]);ctx.closePath();ctx.fill();if(f.stroke){ctx.strokeStyle='#28352833';ctx.lineWidth=.65;ctx.stroke()}}ctx.globalAlpha=1;faces=[]}
 return {ctx,w,h,proj,box,stud,brick,board,render,s}
}
function modelHeight(list){return Math.max(.6,...list.map(b=>.24+(b.y+1)*H+.18))}
function renderModel(canvas,list,options={}){
 let r=renderer(canvas,{a:.66,p:.56,fit:modelHeight(list),...options});let {ctx,w,h}=r;
 ctx.save();ctx.translate(w*.5,h*.77);ctx.scale(1,.31);let g=ctx.createRadialGradient(0,0,4,0,0,w*.47);g.addColorStop(0,'#363c3055');g.addColorStop(1,'#363c3000');ctx.fillStyle=g;ctx.fillRect(-w,-h,w*2,h*2);ctx.restore();
 r.board();[...list].sort((a,b)=>a.y-b.y||r.proj(a.x+a.w/2,0,a.z+a.d/2)[2]-r.proj(b.x+b.w/2,0,b.z+b.d/2)[2]).forEach(b=>{r.brick(b);r.render()});return r
}
function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.z<b.z+b.d&&a.z+a.d>b.z&&a.y===b.y}
function support(b){if(b.y===0)return true;return blocks.some(q=>q.y===b.y-1&&overlap({...b,y:q.y},q))}
function valid(b){return b.x>=0&&b.z>=0&&b.x+b.w<=8&&b.z+b.d<=8&&!blocks.some(q=>overlap(b,q))&&support(b)}
function highest(x,z,w,d){let y=0;for(let q of blocks){if(overlap({x,z,w,d,y:q.y},q))y=Math.max(y,q.y+1)}return y}
let sceneR;
function drawStage(){let fitBlocks=blocks.concat(mode==='guide'&&target(step)?[target(step)]:[]);let r=renderer($('stage'),{fit:modelHeight(fitBlocks),zoom});sceneR=r;
 let {ctx,w,h}=r;
 ctx.save();ctx.translate(w*.5,h*.65);ctx.scale(1,.46);let g=ctx.createRadialGradient(0,0,0,0,0,Math.min(w,h)*.52);g.addColorStop(0,'#4c462646');g.addColorStop(1,'#4c462600');ctx.fillStyle=g;ctx.fillRect(-w,-h,2*w,2*h);ctx.restore();
 r.board();[...blocks].sort((a,b)=>a.y-b.y||r.proj(a.x+a.w/2,0,a.z+a.d/2)[2]-r.proj(b.x+b.w/2,0,b.z+b.d/2)[2]).forEach(b=>{r.brick(b);r.render()});
 let t=mode==='guide'&&canBuild()?target(step):null;if(t){const snapped=!!trayDrag?.snapping&&selected===t.t;r.brick(t,snapped?1:.87,!snapped);}
 if(hover&&mode==='free'&&valid(hover))r.brick(hover,.48,true);r.render();
 if(t){let p=r.proj(t.x+t.w/2,.24+(t.y+1)*H+.32,t.z+t.d/2);ctx.fillStyle='#477d58';ctx.beginPath();ctx.moveTo(p[0]-7,p[1]-10);ctx.lineTo(p[0]+7,p[1]-10);ctx.lineTo(p[0],p[1]);ctx.fill();}
}
function drawManual(){let c=$('manual'),t=target(Math.min(page,recipe.length-1));let r=renderer(c,{a:.7,p:.55,fit:modelHeight(recipe.slice(0,page+1).map(p=>piece(...p)))});r.board();for(let i=0;i<page;i++){r.brick(target(i),1);r.render()}if(t){r.brick(t,1);r.render();let p=r.proj(t.x+t.w/2,.24+(t.y+1)*H+.2,t.z+t.d/2);r.ctx.fillStyle='#467957';r.ctx.beginPath();r.ctx.moveTo(p[0]-4,p[1]-6);r.ctx.lineTo(p[0]+4,p[1]-6);r.ctx.lineTo(p[0],p[1]);r.ctx.fill()}else r.render()}
function drawPart(c,i){let t=types[i],r=renderer(c,{a:.7,p:.55,s:Math.min(c.clientWidth/6.5,c.clientHeight/4.6),center:0,oy:c.clientHeight*.56,ox:c.clientWidth*.5});r.brick(piece(i,-t.w/2,-t.d/2,0));r.render()}
function refresh(){ $('setTitle').textContent=setAt(setIndex).name;$('setCounter').textContent='세트 '+(setIndex+1)+' · 완성 '+completed.length+'개';$('nextSet').hidden=!completed.includes(setIndex);$('viewModel').hidden=step!==recipe.length;$('guideMode').classList.toggle('active',mode==='guide');$('freeMode').classList.toggle('active',mode==='free');
 $('progressText').textContent=mode==='guide'?step+' / '+recipe.length+' 부품':blocks.length+'개 부품 조립';
 $('progress').style.width=Math.min(100,step/recipe.length*100)+'%';
 $('boxLabel').textContent=boxOpened?'박스 다시 보기':'박스 개봉하기';$('boxSub').textContent=boxOpened?'개봉 완료 · 봉지 2개':'부품 '+recipe.length+'개 · 봉지 2개';$('boxButton').classList.toggle('open',boxOpened);
 let needed=requiredBag(),waiting=!canBuild(),t=target(step);$('quickBag').textContent=!boxOpened?'박스 개봉':(needed||2)+'번 봉지 열기';$('quickBag').hidden=boxOpened&&(!needed||bagOpened[needed-1]||(!waiting&&mode==='guide'));
 for(let n=1;n<=2;n++){let label=n===1?'bagLabel':'bagLabel2',sub=n===1?'bagSub':'bagSub2',btn=$(n===1?'bagButton':'bagButton2'),locked=n===2&&mode==='guide'&&step<bagBreak()&&!bagOpened[1];$(label).textContent=bagOpened[n-1]?n+'번 봉지 완료':locked?'2번 봉지 잠김':n+'번 봉지 열기';$(sub).textContent=bagOpened[n-1]?'개봉 완료 · '+bagParts(n).length+'개':locked?'1번 봉지를 먼저 조립해':'부품 '+bagParts(n).length+'개';btn.classList.toggle('open',bagOpened[n-1]);btn.disabled=locked}
 $('stepPill').textContent=mode==='free'?'자유 조립':step>=recipe.length?'완성!':waiting?'봉지 '+(needed||1):'봉지 '+stepBag()+' · '+(step+1)+' / '+recipe.length;
 $('task').textContent=!boxOpened?'새 블록 박스를 먼저 개봉해 줘!':waiting?(needed||1)+'번 봉지를 열어 줘!':mode==='free'?'부품을 끌어서 원하는 위치에 끼우세요.':!t?'작품 완성!':types[t.t].name+' · '+t.w+'×'+t.d;
 $('hint').textContent=!boxOpened?'상자를 개봉하고 봉지와 설명서를 꺼내 봐!':waiting?(needed===2?'1번 봉지 완성! 2번 봉지를 열어 봐.':'봉지를 뜯고 첫 부품을 골라 봐!'):removeMode?'분리할 가장 위쪽 부품을 선택해.':mode==='free'?'부품을 끌어 놓거나 빈 작업대를 눌러 보세요.':step===recipe.length?'완성! 다음 세트로 넘어갈 수 있어.':'필요한 부품을 작업대로 끌면 초록색 위치에 자동으로 맞춰져!';
 $('bookTitle').textContent='봉지 '+stepBag(page)+' · STEP '+(page+1);let pt=target(page);$('bookNote').textContent=pt?types[pt.t].name+' '+pt.w+'×'+pt.d+' · 1개':'완성';$('pageNo').textContent=(page+1)+' / '+recipe.length;$('prev').disabled=page===0;$('next').disabled=page===recipe.length-1;
 $('inventoryNote').textContent=waiting?'다음 봉지를 열어 줘.':opened?'잡고 작업대로 끌어 놓기':'박스에서 부품 봉지를 꺼내 봐.';
 $('parts').replaceChildren();
 if(opened){let order=types.map((_,i)=>i).filter(i=>qty(i)>0);if(t&&mode==='guide')order.sort((a,b)=>(b===t.t)-(a===t.t)||a-b);order.forEach(i=>{let type=types[i],button=document.createElement('button');button.className='part'+(selected===i?' selected':'')+(t&&t.t===i&&mode==='guide'?' needed':'');button.innerHTML='<span class="count">×'+qty(i)+'</span><canvas></canvas><b>'+type.name+'</b>';button.onclick=e=>{if(e.detail===0)choose(i)};button.onpointerdown=e=>startTrayDrag(e,i,button);$('parts').append(button);drawPart(button.querySelector('canvas'),i)})}
 $('rotatePart').classList.toggle('primary',selected>=0);$('remove').classList.toggle('primary',removeMode);drawStage();drawManual();save()}
let toastTimer;function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2000)}
function guideRotation(i){const t=mode==='guide'?target(step):null;return t&&t.t===i?t.r:0}
function choose(i){if(!canBuild()||qty(i)<=0)return;selected=i;rot=guideRotation(i);removeMode=false;hover=null;refresh()}
function place(x,y){if(!canBuild()){showBag();return}if(removeMode){let best=null,dist=1e9;for(let b of blocks){if(blocks.some(q=>q.y===b.y+1&&overlap({...b,y:q.y},q)))continue;let p=sceneR.proj(b.x+b.w/2,.24+(b.y+1)*H,b.z+b.d/2),dd=Math.hypot(p[0]-x,p[1]-y);if(dd<dist){dist=dd;best=b}}if(best&&dist<sceneR.s*2){if(mode==='guide'&&best!==blocks.at(-1)){toast('설명서 조립은 마지막 부품부터 분리해.');return}blocks.splice(blocks.indexOf(best),1);if(mode==='guide')step=Math.max(0,step-1);page=Math.min(step,recipe.length-1);refresh()}return}
 if(selected<0||qty(selected)<=0){toast('먼저 부품을 골라 줘!');return}
 if(mode==='guide'){let t=target(step);if(!t)return;if(selected!==t.t){toast('설명서에 필요한 부품을 골라 줘.');return}
 // Guided assembly is magnetic across the worktable. The selected part must
 // match the next instruction, but its exact position and rotation are snapped
 // to the recipe. This avoids rejecting touch drops when the preview is offset
 // above the finger, on rotated views, and on narrow mobile canvases.
 rot=t.r;
 if(!valid(t)){toast('아직 끼울 수 없는 단계야. 앞 부품을 확인해 줘.');return}
 blocks.push(t);step++;page=Math.min(step,recipe.length-1);selected=-1;rot=0;refresh();if(step===recipe.length){finishSet()}else if(step===bagBreak()&&!bagOpened[1]){toast('1번 봉지 완성! 이제 2번 봉지를 열어 볼까?');showBag(2)}else toast('딸깍! 잘 끼웠어.');
 }else{let b=pickFree(x,y);if(!b||!valid(b)){toast('돌기에 맞춰서 끼워 줘.');return}blocks.push(b);if(!qty(selected))selected=-1;refresh();toast('딸깍!')}}
function pickFree(x,y){if(selected<0)return null;let temp=piece(selected,0,0,0,rot),best=null,dist=Infinity;for(let i=0;i<=8-temp.w;i++)for(let j=0;j<=8-temp.d;j++){let y0=highest(i,j,temp.w,temp.d),b=piece(selected,i,j,y0,rot),p=sceneR.proj(i+b.w/2,.24+y0*H,j+b.d/2),dd=Math.hypot(p[0]-x,p[1]-y);if(dd<dist&&valid(b)){dist=dd;best=b}}return dist<sceneR.s*2?best:null}
let drag=null,trayDrag=null;
const stage=$('stage');stage.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,a:yaw,moved:false};stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{const r=stage.getBoundingClientRect();if(trayDrag)return;if(drag){let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>7)drag.moved=true;if(drag.moved){yaw=drag.a+dx*.012;drawStage()}}else if(mode==='free'&&selected>=0){hover=pickFree(e.clientX-r.left,e.clientY-r.top);drawStage()}};
stage.onpointerup=e=>{if(!drag)return;let moved=drag.moved;drag=null;if(!moved){let r=stage.getBoundingClientRect();place(e.clientX-r.left,e.clientY-r.top)}};
stage.onpointercancel=()=>drag=null;
const floating=$('dragGhost'),floatingCanvas=$('dragCanvas');
function startTrayDrag(e,i,button){if(e.button!==0||qty(i)<=0||!canBuild())return;e.preventDefault();let old=selected;selected=i;if(mode==='guide'||old!==i)rot=guideRotation(i);removeMode=false;hover=null;trayDrag={i,x:e.clientX,y:e.clientY,id:e.pointerId,moving:false,snapping:false,button};$('parts').querySelectorAll('.part').forEach(b=>b.classList.toggle('selected',b===button));button.setPointerCapture(e.pointerId);$('rotatePart').classList.add('primary')}
function drawGhost(){let t=types[selected],b=piece(selected,0,0,0,rot),r=renderer(floatingCanvas,{a:yaw,p:pitch,s:Math.min(104/(b.w+b.d+1),85/(Math.max(b.w,b.d)+1)),center:0,oy:50,ox:64});r.brick({...b,x:-b.w/2,z:-b.d/2});r.render()}
// Touch preview sits above the contact point. Accept the whole visible table
// and a small edge margin when either the finger or the floating brick is there.
function guideDropZone(x,y,r){
 const inset=12,previewOffset=38;
 const inRect=(a,b)=>a>=r.left-inset&&a<=r.right+inset&&b>=r.top-inset&&b<=r.bottom+inset;
 return inRect(x,y)||inRect(x,y-previewOffset);
}
function positionGhost(x,y){
 let r=stage.getBoundingClientRect(),inside=mode==='guide'?guideDropZone(x,y,r):x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
 let t=mode==='guide'?target(step):null, snapped=!!(inside&&t&&t.t===selected&&valid(t));
 floating.classList.toggle('overstage',inside);floating.classList.toggle('snap',snapped);
 if(trayDrag&&trayDrag.snapping!==snapped){trayDrag.snapping=snapped;drawStage()}
 if(snapped){
  let p=sceneR.proj(t.x+t.w/2,.24+(t.y+1)*H+.16,t.z+t.d/2);
  floating.style.left=(r.left+p[0])+'px';floating.style.top=(r.top+p[1]+8)+'px';
  floatingCanvas.style.opacity='0';floating.querySelector('span').textContent='놓으면 딸깍!';
 }else{
  floating.style.left=x+'px';floating.style.top=y+'px';floatingCanvas.style.opacity='1';
 }
}
window.addEventListener('pointermove',e=>{if(!trayDrag||e.pointerId!==trayDrag.id)return;if(!trayDrag.moving&&Math.hypot(e.clientX-trayDrag.x,e.clientY-trayDrag.y)>6){trayDrag.moving=true;floating.hidden=false;drawGhost()}if(trayDrag.moving){e.preventDefault();positionGhost(e.clientX,e.clientY);let r=stage.getBoundingClientRect();if(e.clientY<95&&r.top<30)window.scrollBy(0,-12);else if(e.clientY>innerHeight-55&&r.bottom>innerHeight)window.scrollBy(0,12)}},{passive:false});
function endTray(e,cancel=false){
 if(!trayDrag||e.pointerId!==trayDrag.id)return;
 let v=trayDrag;trayDrag=null;floating.hidden=true;floating.classList.remove('snap','overstage');floatingCanvas.style.opacity='1';
 if(cancel){refresh();return}
 let r=stage.getBoundingClientRect();
 let inside=mode==='guide'?guideDropZone(e.clientX,e.clientY,r):e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
 // Some mobile browsers deliver only the final move before pointerup.
 let moved=v.moving||Math.hypot(e.clientX-v.x,e.clientY-v.y)>6;
 if(moved&&inside){
  selected=v.i;if(mode==='guide')rot=guideRotation(v.i);
  place(e.clientX-r.left,e.clientY-r.top);
  // A rejected wrong piece must not leave an old snap preview on the table.
  drawStage();
 }else{refresh();if(moved)toast('작업대 위에 블록을 놓아 봐.')}
}
window.addEventListener('pointerup',e=>endTray(e));window.addEventListener('pointercancel',e=>endTray(e,true));
$('turnL').onclick=()=>{yaw-=Math.PI/5;drawStage()};$('turnR').onclick=()=>{yaw+=Math.PI/5;drawStage()};$('zoomIn').onclick=()=>{zoom=Math.min(1.6,zoom+.15);drawStage()};$('zoomOut').onclick=()=>{zoom=Math.max(.65,zoom-.15);drawStage()};
$('rotatePart').onclick=()=>{if(selected<0){toast('부품을 먼저 골라 줘.');return}if(mode==='guide'&&target(step)?.t===selected){rot=guideRotation(selected);toast('설명서 방향에 자동으로 맞췄어!')}else{rot=(rot+1)%4;toast('부품을 90° 회전했어.')}hover=null;drawStage()};
$('undo').onclick=()=>{if(blocks.length){blocks.pop();if(mode==='guide')step=Math.max(0,step-1);page=Math.min(step,recipe.length-1);refresh()}};
$('remove').onclick=()=>{removeMode=!removeMode;selected=-1;refresh()};
$('reset').onclick=()=>{if(confirm('작품과 봉지를 처음 상태로 돌릴까?')){blocks=[];step=page=0;selected=-1;rot=0;opened=false;bagOpened=[false,false];boxOpened=false;tear=0;spilled=false;removeMode=false;refresh()}};
function setMode(m){if(m===mode)return;if(m==='guide'&&blocks.length!==step){if(!confirm('설명서 조립으로 돌아가면 자유 조립 작품을 초기화해. 계속할까?'))return;blocks=[];step=page=0}mode=m;selected=-1;removeMode=false;refresh()}
$('guideMode').onclick=()=>setMode('guide');$('freeMode').onclick=()=>setMode('free');
function flip(n){page=Math.max(0,Math.min(recipe.length-1,n));$('book').classList.remove('flip');void $('book').offsetWidth;$('book').classList.add('flip');refresh()}
$('prev').onclick=()=>flip(page-1);$('next').onclick=()=>flip(page+1);$('current').onclick=()=>flip(Math.min(step,recipe.length-1));
let bookX=null;$('book').onpointerdown=e=>bookX=e.clientX;$('book').onpointerup=e=>{if(bookX!==null&&Math.abs(e.clientX-bookX)>30)flip(page+(e.clientX<bookX?1:-1));bookX=null};
$('setList').onclick=()=>showSets();$('collectionPrev').onclick=()=>showSets(collectionPage-1);$('collectionNext').onclick=()=>showSets(collectionPage+1);$('setClose').onclick=()=>$('setOverlay').classList.remove('show');$('nextSet').onclick=()=>openSet(setIndex+1);$('finishNext').onclick=()=>openSet(setIndex+1);$('finishContinue').onclick=()=>{$('finishOverlay').classList.remove('show');setMode('free')};$('finishClose').onclick=()=>$('finishOverlay').classList.remove('show');$('viewModel').onclick=()=>showExhibit(false);$('previewModel').onclick=()=>showExhibit(true);
$('upgradeKit').onclick=()=>{if(!legacyIndexes.has(setIndex))return;if(!confirm('이 세트의 기존 조립을 초기화하고 정교한 새 디자인으로 다시 시작할까? 다른 세트의 진행은 유지돼.'))return;legacyIndexes.delete(setIndex);delete snapshots[setIndex];useSet(setIndex);blocks=[];opened=false;bagOpened=[false,false];boxOpened=false;mode='guide';selected=-1;rot=0;step=page=0;hover=null;removeMode=false;$('finishOverlay').classList.remove('show');refresh();toast('새 디자인의 블록 세트가 준비됐어!')};

const exhibit=$('finishCanvas');exhibit.onpointerdown=e=>{exhibitDrag={x:e.clientX,a:exhibitYaw};exhibit.setPointerCapture(e.pointerId)};exhibit.onpointermove=e=>{if(exhibitDrag){exhibitYaw=exhibitDrag.a+(e.clientX-exhibitDrag.x)*.013;drawExhibit()}};exhibit.onpointerup=exhibit.onpointercancel=()=>exhibitDrag=null;
$('exhibitLeft').onclick=()=>{exhibitYaw-=Math.PI/4;drawExhibit()};$('exhibitRight').onclick=()=>{exhibitYaw+=Math.PI/4;drawExhibit()};

let bagStart=null,bagAnim=0,openingBag=1;
function showBag(n){if(!boxOpened){showBox();return}if(typeof n!=='number')n=requiredBag()||2;if(n===2&&mode==='guide'&&step<bagBreak()&&!bagOpened[1]){toast('1번 봉지를 모두 조립한 뒤 열어 줘!');return}if(bagOpened[n-1]){toast(n+'번 봉지는 이미 열었어!');return}openingBag=n;tear=0;spilled=false;bagAnim=0;$('bagTitle').textContent=n+'번 부품 봉지 · '+bagParts(n).length+'개';$('bagOverlay').classList.add('show');$('bagInstruction').textContent='봉지 위쪽을 손가락으로 쭉 당겨 뜯어 봐!';$('bagAction').textContent='조금씩 뜯기';drawBag()}
function drawBag(){let c=$('bagCanvas'),r=renderer(c,{a:.45,p:.58,s:Math.min(c.clientWidth/10.6,c.clientHeight/7.1),center:0,oy:c.clientHeight*.65,ox:c.clientWidth*.5}),{ctx,w,h}=r;
 let motion=spilled?Math.min(1,bagAnim/48):0,ease=1-Math.pow(1-motion,3);
 ctx.save();ctx.translate(w*.52,h*.82);ctx.scale(1,.3);let shadow=ctx.createRadialGradient(0,0,4,0,0,w*.42);shadow.addColorStop(0,'#493c2655');shadow.addColorStop(1,'#493c2600');ctx.fillStyle=shadow;ctx.fillRect(-w,-h,w*2,h*2);ctx.restore();
 function plastic(){ctx.save();ctx.translate(w*(.5-.18*ease),h*(.46-.2*ease));ctx.rotate(-.10-1.03*ease);let bw=w*.65,bh=h*.79;ctx.scale(1-.38*ease,1-.38*ease);ctx.globalAlpha=1-.19*ease;
 let grad=ctx.createLinearGradient(-bw/2,-bh/2,bw/2,bh/2);grad.addColorStop(0,'#fffef7bc');grad.addColorStop(.19,'#b4d3ce48');grad.addColorStop(.44,'#fbfff31a');grad.addColorStop(.65,'#cbe3dc22');grad.addColorStop(.84,'#90b1a95a');grad.addColorStop(1,'#ffffffb9');
 let top=-bh*.46,edge=tear>0?12:0;ctx.fillStyle=grad;ctx.strokeStyle='#f7fffbd9';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-bw*.46,top);for(let i=0;i<=24;i++){let x=-bw*.46+bw*.92*i/24,y=top+(i/24<=tear?(i%2?edge:edge*.32):0);ctx.lineTo(x,y)}ctx.quadraticCurveTo(bw*.49,0,bw*.46,bh*.43);ctx.quadraticCurveTo(0,bh*.48,-bw*.46,bh*.43);ctx.quadraticCurveTo(-bw*.51,0,-bw*.46,top);ctx.fill();ctx.stroke();
 // Heat-sealed seams and film wrinkles.
 for(let i=0;i<6;i++){ctx.strokeStyle=i%2?'#829c956b':'#ffffffd0';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-bw*.43+tear*bw*.86,top+4+i*3);ctx.lineTo(bw*.43,top+4+i*3);if(tear<.99)ctx.stroke();ctx.beginPath();ctx.moveTo(-bw*.43,bh*.39+i*2);ctx.lineTo(bw*.43,bh*.39+i*2);ctx.stroke()}
 for(let i=0;i<7;i++){let left=i%2===0,x=left?-bw*.45:bw*.44,y=-bh*.32+i*bh*.10;ctx.strokeStyle=i%3?'#fffef7a0':'#839f9858';ctx.lineWidth=i%3?2.2:1.2;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+(left?24:-24),y-7,x+(left?43:-43),y+15);ctx.stroke()}
 ctx.fillStyle='#fffdf2dc';ctx.beginPath();ctx.roundRect(-21,-bh*.13,42,52,5);ctx.fill();ctx.fillStyle='#496457';ctx.font='bold 35px system-ui';ctx.textAlign='center';ctx.fillText(String(openingBag),0,-bh*.13+37);
 if(tear>.02&&tear<1){let x=-bw*.46+bw*.92*tear;ctx.strokeStyle='#ffffffd0';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,top+5);ctx.quadraticCurveTo(x+20,top-14,x+30,top-5);ctx.stroke()}
 ctx.restore()}
 if(spilled)plastic();
 // Each real part size has its own mesh and follows a different gravity/bounce trajectory.
 let contents=bagParts(openingBag).map(p=>p[0]);let all=contents.map((t,i)=>{let b=types[t],a=(i*2.399963)% (Math.PI*2),rad=.5+(i%7)*.24;let x=Math.cos(a)*rad,z=Math.sin(a)*rad*.76,by=.25+(i%4)*.24;if(spilled){x=x+(Math.cos(a)*2.15+.4)*ease;z=z+(Math.sin(a)*1.3+1.8)*ease;by=Math.max(0,(1-motion)*(.25+i%4*.24)+Math.abs(Math.sin(motion*Math.PI*3.2))*(1-motion)*.65)}return {t,i,x,z,y:by,w:b.w*.34,d:b.d*.34}});
 all.sort((a,b)=>r.proj(a.x,a.y,a.z)[2]-r.proj(b.x,b.y,b.z)[2]).forEach(b=>{let t=types[b.t],col=t.c;r.box(b.x-b.w/2,b.y,b.z-b.d/2,b.w,.25,b.d,col);for(let i=0;i<t.w;i++)for(let j=0;j<t.d;j++)r.stud(b.x-b.w/2+(i+.5)*.34,b.y+.25,b.z-b.d/2+(j+.5)*.34,col,.105,.055);r.render()});
 if(!spilled)plastic();
 if(spilled&&bagAnim<48){bagAnim++;requestAnimationFrame(drawBag)}$('tearBar').style.width=(tear*100)+'%'}
function advanceTear(amount){if(spilled)return;tear=Math.min(1,tear+amount);if(tear>=1){$('bagInstruction').textContent='봉지가 열렸어! 기울여서 부품을 쏟아 봐.';$('bagAction').textContent='부품 쏟기'}drawBag()}
function spill(){spilled=true;bagAnim=0;$('bagInstruction').textContent='부품이 와르르!';$('bagAction').textContent='작업대로 가져가기';drawBag()}
$('quickBag').onclick=()=>showBag();$('bagButton').onclick=()=>showBag(1);$('bagButton2').onclick=()=>showBag(2);$('bagClose').onclick=()=>$('bagOverlay').classList.remove('show');$('bagAction').onclick=()=>{if(tear<1){advanceTear(.26)}else if(!spilled)spill();else{bagOpened[openingBag-1]=true;opened=true;$('bagOverlay').classList.remove('show');refresh()}};
$('bagCanvas').onpointerdown=e=>{bagStart={x:e.clientX,y:e.clientY};$('bagCanvas').setPointerCapture(e.pointerId)};
$('bagCanvas').onpointermove=e=>{if(!bagStart||spilled)return;let d=Math.hypot(e.clientX-bagStart.x,e.clientY-bagStart.y);if(d>5){if(tear<1)advanceTear(d/150);else if(d>20)spill();bagStart={x:e.clientX,y:e.clientY}}};
$('bagCanvas').onpointerup=()=>bagStart=null;$('bagCanvas').onpointercancel=()=>bagStart=null;
function drawBird(){let c=$('bird'),{ctx,w,h,d}=resize(c);ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);let now=Date.now(),happy=Math.max(0,pet*(1-(now-petTime)/2000)),close=happy>.12||now%5700<110,sc=Math.min(w/185,h/150),cx=w*.52,cy=h*.55;ctx.save();ctx.translate(cx,cy);ctx.scale(sc,sc);
 function el(x,y,rx,ry,col,light,angle=0){ctx.save();ctx.translate(x,y);ctx.rotate(angle);let g=ctx.createRadialGradient(-rx*.3,-ry*.38,1,0,0,Math.max(rx,ry));g.addColorStop(0,light||col);g.addColorStop(1,col);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.restore()}
 el(0,51,46,7,'#647d5b35','#647d5b20');el(27,30,7,28,'#52888c','#93c1b8',-.45);el(-25,30,7,29,'#52888c','#93c1b8',.45);
 el(0,14,35+happy*4,38,'#8dbca0','#d6e8af');el(-23,17,15,30,'#6b9b86','#a6c7a3',-.26);el(23,17,15,30,'#6b9b86','#a6c7a3',.26);
 for(let j=0;j<3;j++){el(-28,16+j*6,5,11,'#719e87','#b3d4b0',-.25);el(28,16+j*6,5,11,'#719e87','#b3d4b0',.25)}
 el(-13,47,10,4,'#c6aa83','#ebd8ae');el(13,47,10,4,'#c6aa83','#ebd8ae');
 ctx.save();ctx.translate(happy*5,-21-happy*3);ctx.rotate(happy*.14);el(0,0,36+happy*2,32,'#e1e6af','#ffffe3');el(-20,10,8+happy*3,6,'#e6bb89','#f9dfb7');el(20,10,8+happy*3,6,'#e6bb89','#f9dfb7');
 for(let x of [-15,15]){if(close){ctx.strokeStyle='#333c35';ctx.lineWidth=2.7;ctx.beginPath();ctx.arc(x,-3,6,.08*Math.PI,.92*Math.PI);ctx.stroke()}else {el(x,-4,6.7,8,'#172a24','#4d5b42');el(x-1.8,-6.8,2.2,2.7,'#fffdf1','#ffffff')}}
 el(0,8,6,5,'#c2a572','#f5d4a1');el(0,12,4.2,5.5,'#cda478','#f9dfac');el(0,6,4,2,'#9bb7bd','#c7e0de');ctx.restore();
 if(happy>.05){ctx.globalAlpha=happy;ctx.font='bold 19px system-ui';ctx.fillStyle='#d78fa0';ctx.fillText('♥',34,-38-8*happy);ctx.font='14px system-ui';ctx.fillText('♥',-50,-25-happy*10);ctx.globalAlpha=1}
 ctx.restore();if(happy>0)requestAnimationFrame(drawBird);else if(now-petTime>2000)$('birdMsg').textContent='머리를 살살 쓰다듬어 봐!'}
let touching=false;function petBird(){pet=1;petTime=Date.now();$('birdMsg').innerHTML='<span class="heart">♥</span> 기분이 좋아!';drawBird()}
$('bird').onpointerdown=e=>{touching=true;$('bird').setPointerCapture(e.pointerId);petBird()};$('bird').onpointermove=()=>{if(touching){pet=1;petTime=Date.now()}};$('bird').onpointerup=()=>touching=false;$('bird').onpointercancel=()=>touching=false;setInterval(()=>{if(touching)petBird();else if(Date.now()-petTime>2000)drawBird()},450);
window.addEventListener('resize',()=>{refresh();drawBird();drawExhibit();if($('bagOverlay').classList.contains('show'))drawBag()});
refresh();drawBird();
