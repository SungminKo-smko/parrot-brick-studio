'use strict';
// Unboxing meshes, textures and interaction are separate from the assembly board.
let boxPhase=0,seal=0,lidAngle=0,bagTaken=false,bag2Taken=false,bookTaken=false,boxPointer=null,boxAnim=null,boxTextures=null,boxHit={},boxReplay=false;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
function makeTexture(w,h,paint){let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return c}
function gradient(ctx,x0,y0,x1,y1,...colors){let g=ctx.createLinearGradient(x0,y0,x1,y1);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function paperGrain(ctx,w,h,amount=1400){let n=17;for(let i=0;i<amount;i++){n=(n*16807)%2147483647;let x=n%w;n=(n*16807)%2147483647;let y=n%h;ctx.fillStyle=i%3===0?'#45362312':'#ffffee25';ctx.fillRect(x,y,1+(i%4)/3,.7)}}
function renderCoverModel(){let c=document.createElement('canvas');c.getBoundingClientRect=()=>({width:360,height:250});renderModel(c,recipe.map(p=>piece(...p)),{a:.62,p:.53});return c}
function getBoxTextures(){if(boxTextures?.index===setIndex)return boxTextures;let model=renderCoverModel(),theme=['#709a88','#b595aa','#c98775','#78a4ad','#b7a176','#8d8eaf'][setIndex%6],light=['#d9ead8','#f6dce8','#f6d9bc','#d6eced','#f4e6b6','#e8e3f4'][setIndex%6];
 let cover=makeTexture(600,400,(ctx,w,h)=>{
 ctx.fillStyle=gradient(ctx,0,0,w,h,light,'#f8f3e5',theme);ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#fff9e5bb';ctx.beginPath();ctx.ellipse(w*.7,h*.55,195,150,-.1,0,Math.PI*2);ctx.fill();
 ctx.fillStyle=theme;ctx.fillRect(0,0,w,72);ctx.fillStyle='#fffdf0';ctx.font='bold 30px system-ui';ctx.textAlign='left';ctx.fillText('BIRD & BRICK',22,46);
 ctx.font='bold 15px system-ui';ctx.textAlign='right';ctx.fillText('BLOCK STUDIO',w-20,42);
 ctx.fillStyle='#304e46';ctx.font='bold 30px system-ui';ctx.textAlign='left';ctx.fillText(setAt(setIndex).name,25,114,w-50);ctx.font='17px system-ui';ctx.fillText(setAt(setIndex).desc,27,143);
 ctx.drawImage(model,180,130,410,260);ctx.fillStyle='#fffdf4';roundRect(ctx,22,175,108,126,13);ctx.fill();ctx.fillStyle='#476754';ctx.font='bold 28px system-ui';ctx.fillText('SET '+String(setIndex+1).padStart(2,'0'),33,213);ctx.font='bold 26px system-ui';ctx.fillText(String(recipe.length),33,251);ctx.font='16px system-ui';ctx.fillText('조립 부품',33,277);
 ctx.fillStyle='#365447';ctx.font='bold 15px system-ui';ctx.fillText('나만의 작은 세상',24,374);
 ctx.strokeStyle='#fff7e5a0';ctx.lineWidth=3;ctx.strokeRect(4,4,w-8,h-8);paperGrain(ctx,w,h);
 ctx.fillStyle=gradient(ctx,0,0,w,h,'#ffffff30','#ffffff00','#ffffff00','#ffffff15');ctx.fillRect(0,0,w,h);
 });
 let front=makeTexture(600,145,(ctx,w,h)=>{ctx.fillStyle=gradient(ctx,0,0,0,h,theme,'#5e7764');ctx.fillRect(0,0,w,h);ctx.fillStyle='#f8f1df';ctx.font='bold 23px system-ui';ctx.textAlign='left';ctx.fillText('BIRD & BRICK',19,72);ctx.font='17px system-ui';ctx.fillText(setAt(setIndex).name,20,103,360);ctx.drawImage(model,390,13,190,130);ctx.fillStyle='#f4ddb2';ctx.fillRect(0,0,w,19);ctx.fillStyle='#a27547';ctx.font='bold 12px system-ui';ctx.fillText('OPEN HERE   ·   PULL TAB',22,13);paperGrain(ctx,w,h,600)});
 let side=makeTexture(400,145,(ctx,w,h)=>{ctx.fillStyle=gradient(ctx,0,0,w,h,theme,'#3c5b50');ctx.fillRect(0,0,w,h);ctx.fillStyle='#fdf6e3';ctx.font='bold 20px system-ui';ctx.fillText('SET '+String(setIndex+1).padStart(2,'0'),18,47);ctx.font='14px system-ui';ctx.fillText(recipe.length+' PIECES',18,73);ctx.fillStyle='#f9f6df';ctx.fillRect(w-130,74,112,53);ctx.fillStyle='#475048';for(let x=w-124;x<w-25;x+=3+(x%3))ctx.fillRect(x,79,x%2?2:3,35);ctx.font='10px system-ui';ctx.fillText('BBS  000'+(setIndex+1),w-121,123);paperGrain(ctx,w,h,500)});
 let kraft=makeTexture(600,400,(ctx,w,h)=>{ctx.fillStyle=gradient(ctx,0,0,w,h,'#d6bb8e','#b19565','#e0c79f');ctx.fillRect(0,0,w,h);paperGrain(ctx,w,h,3000);ctx.strokeStyle='#9c7b4355';ctx.lineWidth=3;ctx.strokeRect(9,9,w-18,h-18);ctx.strokeStyle='#e4ceaa55';ctx.strokeRect(13,13,w-26,h-26)});
 let booklet=makeTexture(270,380,(ctx,w,h)=>{ctx.fillStyle='#fbf9ed';ctx.fillRect(0,0,w,h);ctx.drawImage(cover,9,13,w-18,195);ctx.fillStyle='#486655';ctx.font='bold 22px system-ui';ctx.fillText('조립 설명서',19,242);ctx.font='15px system-ui';ctx.fillText('INSTRUCTIONS',19,267);ctx.drawImage(model,44,262,190,115);ctx.fillStyle='#d5d0bd';ctx.fillRect(0,0,7,h);ctx.strokeStyle='#ddd8c5';ctx.strokeRect(1,1,w-2,h-2)});
 const makeBagTexture=number=>makeTexture(420,330,(ctx,w,h)=>{
 const g=gradient(ctx,0,0,w,h,'#fafffacb','#d4e0df19','#a0bab53c','#fffdebdc');ctx.fillStyle=g;roundRect(ctx,4,3,w-8,h-6,18);ctx.fill();
 let rng=41;let inventory=bagParts(number);for(let i=0;i<inventory.length;i++){rng=(rng*16807)%2147483647;let x=40+(rng%(w-120));rng=(rng*16807)%2147483647;let y=74+(rng%(h-130)),t=baseTypes[inventory[i][0]],bw=23+t.w*12,bh=18+t.d*7;ctx.save();ctx.translate(x,y);ctx.rotate((rng%60-30)*.018);ctx.shadowColor='#554e4166';ctx.shadowBlur=4;ctx.shadowOffsetY=3;ctx.fillStyle=shade(t.c,.72);roundRect(ctx,0,5,bw,bh,4);ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.fillStyle=gradient(ctx,0,0,bw,bh,shade(t.c,1.18),t.c,shade(t.c,.93));roundRect(ctx,0,0,bw,bh,4);ctx.fill();for(let a=0;a<t.w;a++)for(let b=0;b<t.d;b++){let sx=(a+.5)*bw/t.w,sy=(b+.5)*bh/t.d;ctx.fillStyle=shade(t.c,.76);ctx.beginPath();ctx.ellipse(sx,sy+1.5,4.6,3.8,0,0,Math.PI*2);ctx.fill();ctx.fillStyle=shade(t.c,1.14);ctx.beginPath();ctx.ellipse(sx,sy,4.6,3.8,0,0,Math.PI*2);ctx.fill()}ctx.restore()}
 ctx.strokeStyle='#ffffffc9';ctx.lineWidth=3;roundRect(ctx,4,3,w-8,h-6,17);ctx.stroke();
 for(let i=0;i<6;i++){ctx.strokeStyle=i%2?'#8faaa466':'#ffffffc0';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(14,13+i*3);ctx.lineTo(w-14,13+i*3);ctx.moveTo(14,h-31+i*3);ctx.lineTo(w-14,h-31+i*3);ctx.stroke()}
 // Creases and specular reflections on the translucent plastic.
 for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(9+(i%2)*(w-22),40+i*32);ctx.quadraticCurveTo(75+i*27,48+i*29,140+i*18,18+i*37);ctx.strokeStyle='#fffdf7a0';ctx.lineWidth=i%2?4:1.8;ctx.stroke()}
 ctx.fillStyle='#fffef7d9';roundRect(ctx,w*.43,h*.34,57,71,7);ctx.fill();ctx.fillStyle='#566c5c';ctx.font='bold 49px system-ui';ctx.fillText(String(number),w*.43+14,h*.34+53);
 });let bag=makeBagTexture(1),bag2=makeBagTexture(2);boxTextures={index:setIndex,cover,front,side,kraft,booklet,bag,bag2};return boxTextures}
function drawBox(){let {ctx,w,h,d}=resize($('boxCanvas'));ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);let textures=getBoxTextures(),a=.44,p=.62,cs=Math.cos(a),sn=Math.sin(a),cp=Math.cos(p),sp=Math.sin(p),scale=Math.min(w/9.1,h/(6.9+2.8*clamp(lidAngle/1.92))),ox=w*.5,oy=h*(.63+.085*clamp(lidAngle/1.92)),W=6,D=3.8,H=1.18;
 let project=(x,y,z)=>{x-=W/2;z-=D/2;let u=x*cs-z*sn,v=x*sn+z*cs;return [ox+u*scale,oy+(v*sp-y*cp)*scale]};
 function poly(points,fill,stroke='#6f573541',line=1){let pts=points.map(v=>project(...v));ctx.beginPath();ctx.moveTo(...pts[0]);pts.slice(1).forEach(v=>ctx.lineTo(...v));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke()}}
 function plane(texture,A,B,C,alpha=1){let a=project(...A),b=project(...B),c=project(...C);ctx.save();ctx.globalAlpha=alpha;ctx.transform((b[0]-a[0])/texture.width,(b[1]-a[1])/texture.width,(c[0]-a[0])/texture.height,(c[1]-a[1])/texture.height,a[0],a[1]);ctx.drawImage(texture,0,0);ctx.restore()}
 function mark(x,y,z,label){let p=project(x,y,z);ctx.save();ctx.strokeStyle='#fff8e5';ctx.lineWidth=2;ctx.fillStyle='#3e6e53dd';ctx.beginPath();ctx.arc(p[0],p[1],14,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.font='bold 14px system-ui';ctx.fillStyle='#fffef5';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,p[0],p[1]);ctx.restore();return p}
 ctx.save();ctx.translate(w*.51,h*.76);ctx.scale(1,.36);let sh=ctx.createRadialGradient(0,0,0,0,0,w*.47);sh.addColorStop(0,'#503a265e');sh.addColorStop(.55,'#503a2629');sh.addColorStop(1,'#503a2600');ctx.fillStyle=sh;ctx.fillRect(-w,-h,w*2,h*2);ctx.restore();
 // Box floor and interior backing. The open top is a physical rotating plane.
 poly([[0,0,0],[W,0,0],[W,0,D],[0,0,D]],'#a98c5c');
 plane(textures.kraft,[.08,.08,.08],[W-.08,.08,.08],[.08,.08,D-.08]);
 poly([[0,0,0],[W,0,0],[W,H,0],[0,H,0]],'#9c7e53');
 poly([[0,0,0],[0,0,D],[0,H,D],[0,H,0]],'#b69b6e');
 if(lidAngle>0.05){let z=D*Math.cos(lidAngle),y=H+D*Math.sin(lidAngle);
 plane(textures.kraft,[0,H,0],[W,H,0],[0,y,z]);poly([[0,y,z],[W,y,z],[W,y-.065,z],[0,y-.065,z]],'#b29466','#8a704a');
 let q=project(W*.5,y,z);boxHit.lid=q;
 // Lid's cardboard folds and tabs.
 poly([[0,H,0],[0,y,z],[.14,y,z],[.14,H,0]],'#ebd2a7bb',null);
 poly([[W-.14,H,0],[W-.14,y,z],[W,y,z],[W,H,0]],'#8a714a55',null);
 }
 // Take-out pieces are flat rigid booklet and soft plastic packet, separate meshes.
 const moveT=boxAnim?boxAnim.t:0;
 function item(kind,x,z,ww,dd,y,tex){let taken=isTaken(kind),anim=boxAnim?.kind===kind;if(taken&&!anim)return;let lift=anim?Math.sin(Math.PI*moveT/2)*2.1:0,shift=anim?moveT*(kind==='bag'?-2.6:kind==='bag2'?-.5:2.5):0,zz=anim?moveT*.45:0;let X=x+shift,Z=z+zz,Y=y+lift;
 poly([[X,.15,Z],[X+ww,.15,Z],[X+ww,.15,Z+dd],[X,.15,Z+dd]],'#694c2d2b',null);
 if(kind==='book'){poly([[X,Y-.08,Z+dd],[X+ww,Y-.08,Z+dd],[X+ww,Y,Z+dd],[X,Y,Z+dd]],'#f4ebcf','#bdb59e');}
 plane(tex,[X,Y,Z],[X+ww,Y,Z],[X,Y,Z+dd],anim?1-moveT*.55:1);
 if(!taken&&!anim&&lidAngle>1.3){boxHit[kind]=project(X+ww/2,Y,Z+dd/2)}
 }
 if(lidAngle>.06){item('bag',.18,.52,1.82,2.65,.48,textures.bag);item('bag2',2,.52,1.83,2.65,.49,textures.bag2);item('book',3.92,.42,1.85,2.7,.53,textures.booklet)}
 // Exterior surfaces with printed artwork; the front edge stays in front of contents.
 plane(textures.front,[0,H,D],[W,H,D],[0,0,D]);plane(textures.side,[W,H,D],[W,H,0],[W,0,D]);
 const rim='#d4b88c';
 poly([[0,H,D-.07],[W,H,D-.07],[W,H,D],[0,H,D]],rim,'#ad8f61');
 poly([[W-.07,H,0],[W,H,0],[W,H,D],[W-.07,H,D]],rim,'#ad8f61');
 if(lidAngle<=.05){plane(textures.cover,[0,H+.04,0],[W,H+.04,0],[0,H+.04,D]);poly([[0,H+.04,D],[W,H+.04,D],[W,H-.025,D],[0,H-.025,D]],'#ebd7ae','#9f8357');
 // Printed tear strip along the front edge. Removed length reveals ripped kraft fibres.
 let left=0,right=W;
 if(seal>0){right=W*seal;let jag=[[0,H-.065,D+.016]];for(let j=0;j<=Math.ceil(24*seal);j++){let x=Math.min(right,j*W/24);jag.push([x,H-.065-(j%2?.025:0),D+.016])}jag.push([right,H-.28,D+.016],[0,H-.28,D+.016]);poly(jag,'#94744d','#74583d',.6);for(let j=0;j<Math.floor(seal*28);j++){let x=j*W/28,q=project(x,H-.11,D+.02),v=project(x+.08,H-.23,D+.02);ctx.strokeStyle='#d9bd8d';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(...q);ctx.lineTo(...v);ctx.stroke()}}
 if(seal<1){left=W*seal;poly([[left,H-.07,D+.017],[W,H-.07,D+.017],[W,H-.23,D+.017],[left,H-.23,D+.017]],'#e2c99b','#a88a5c');let q=project(left+.12,H-.15,D+.04);ctx.save();ctx.translate(...q);ctx.rotate(.22);ctx.fillStyle='#f4daaa';roundRect(ctx,-10,-6,27,13,3);ctx.fill();ctx.strokeStyle='#b79b69';ctx.stroke();ctx.fillStyle='#766248';ctx.font='bold 10px system-ui';ctx.fillText('▸',1,4);ctx.restore();
 if(seal>.02){let end=project(left,H-.17,D+.02),tail=project(Math.max(0,left-1.6*seal),H-.6,D+.78*seal);ctx.strokeStyle='#855d37';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...end);ctx.quadraticCurveTo(end[0]+22,end[1]+24,tail[0],tail[1]);ctx.stroke();ctx.strokeStyle='#e5c99b';ctx.lineWidth=6;ctx.stroke()}
 boxHit.seal=mark(Math.min(W-.16,left+.16),H-.16,D+.2,'›');
 }else boxHit.lid=mark(W*.5,H+.07,D,'⌃');
 }
 if(boxPhase===2&&!boxAnim){if(!bagTaken)mark(1.06,.54,1.85,'1');if(!bag2Taken)mark(2.92,.55,1.85,'2');if(!bookTaken)mark(4.83,.6,1.77,'📖')}
}
function isTaken(kind){return kind==='bag'?bagTaken:kind==='bag2'?bag2Taken:bookTaken}
function nextItem(){return !bagTaken?'bag':!bag2Taken?'bag2':'book'}
function updateBoxUI(){let current=boxPhase===3?4:boxPhase+1;for(let i=1;i<=3;i++){$('boxStep'+i).classList.toggle('active',i===current);$('boxStep'+i).classList.toggle('done',i<current)}$('boxItems').hidden=boxPhase<2;
 for(let [id,taken,label] of [['takeBag',bagTaken,'1번 봉지'],['takeBag2',bag2Taken,'2번 봉지'],['takeBook',bookTaken,'설명서']]){let el=$(id);el.disabled=taken||!!boxAnim;el.classList.toggle('taken',taken);el.textContent=(taken?'✓ ':'')+label+(taken?' 꺼냄':' 꺼내기')}
 let itemName={bag:'1번 봉지',bag2:'2번 봉지',book:'설명서'}[nextItem()];$('boxInstruction').textContent=['봉인 탭을 오른쪽으로 쭉 당겨 봐!','뚜껑을 위로 젖혀서 열어 봐!','두 봉지와 설명서를 하나씩 꺼내 봐.','개봉 완료!'][boxPhase];$('boxAction').textContent=['봉인 조금씩 뜯기','뚜껑 열기',itemName+' 꺼내기',boxReplay||opened?'작업대로 돌아가기':'1번 봉지 개봉하러 가기'][boxPhase];$('boxAction').disabled=!!boxAnim;
}
function showBox(){boxReplay=boxOpened;boxPhase=0;seal=0;lidAngle=0;bagTaken=bag2Taken=bookTaken=false;boxAnim=null;boxPointer=null;$('boxTitle').textContent=setAt(setIndex).name;$('boxDetail').textContent='새 제품 · '+recipe.length+'개 조립 부품 · 봉지 2개';$('boxOverlay').classList.add('show');updateBoxUI();drawBox()}
function tearSeal(amount){if(boxPhase!==0)return;seal=clamp(seal+amount);if(seal===1){boxPhase=1;boxPointer=null}updateBoxUI();drawBox()}
function setLid(value){if(boxPhase!==1)return;lidAngle=clamp(value,0,1.92);if(lidAngle>=1.84){lidAngle=1.92;boxPhase=2;boxPointer=null}updateBoxUI();drawBox()}
function animateLid(){if(boxPhase!==1)return;let start=lidAngle,beg=performance.now();function tick(now){if(boxPhase!==1)return;let t=clamp((now-beg)/460);setLid(start+(1.92-start)*(1-Math.pow(1-t,3)));if(t<1&&boxPhase===1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}
function extract(kind){if(boxPhase!==2||boxAnim||isTaken(kind))return;boxAnim={kind,t:0};if(kind==='bag')bagTaken=true;else if(kind==='bag2')bag2Taken=true;else bookTaken=true;updateBoxUI();let start=performance.now();function tick(now){if(!boxAnim)return;boxAnim.t=clamp((now-start)/410);drawBox();if(boxAnim.t<1)requestAnimationFrame(tick);else{boxAnim=null;if(bagTaken&&bag2Taken&&bookTaken){boxPhase=3;boxOpened=true;refresh()}updateBoxUI();drawBox()}}requestAnimationFrame(tick)}
$('boxButton').onclick=showBox;$('boxClose').onclick=()=>{$('boxOverlay').classList.remove('show');boxPhase=0;boxAnim=null};
$('boxAction').onclick=()=>{if(boxPhase===0)tearSeal(.25);else if(boxPhase===1)animateLid();else if(boxPhase===2)extract(nextItem());else{$('boxOverlay').classList.remove('show');if(!boxReplay&&!opened)showBag()}};
$('takeBag').onclick=()=>extract('bag');$('takeBag2').onclick=()=>extract('bag2');$('takeBook').onclick=()=>extract('book');
const boxCanvas=$('boxCanvas');
boxCanvas.onpointerdown=e=>{let r=boxCanvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,kind=null;if(boxPhase===2){let candidates=['bag','bag2','book'].filter(k=>!isTaken(k)&&boxHit[k]);candidates.sort((a,b)=>Math.hypot(boxHit[a][0]-x,boxHit[a][1]-y)-Math.hypot(boxHit[b][0]-x,boxHit[b][1]-y));kind=candidates[0]}boxPointer={x:e.clientX,y:e.clientY,kind};boxCanvas.setPointerCapture(e.pointerId)};
boxCanvas.onpointermove=e=>{if(!boxPointer)return;let dx=e.clientX-boxPointer.x,dy=e.clientY-boxPointer.y;if(boxPhase===0&&Math.abs(dx)>1){boxPointer.x=e.clientX;boxPointer.y=e.clientY;tearSeal(Math.abs(dx)/(boxCanvas.clientWidth*.46))}else if(boxPhase===1&&Math.abs(dy)>1){boxPointer.x=e.clientX;boxPointer.y=e.clientY;setLid(lidAngle+Math.max(0,-dy)/(boxCanvas.clientHeight*.38)*1.92)}else if(boxPhase===2&&boxPointer.kind&&Math.hypot(dx,dy)>24){let k=boxPointer.kind;boxPointer=null;extract(k)}};
boxCanvas.onpointerup=()=>{if(boxPointer?.kind&&boxPhase===2)extract(boxPointer.kind);boxPointer=null};boxCanvas.onpointercancel=()=>boxPointer=null;
window.addEventListener('resize',()=>{if($('boxOverlay').classList.contains('show'))drawBox()});
