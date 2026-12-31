const SPECIAL=/데뷔|첫 음악방송|1위|첫 팀명/;
(()=>{const $=id=>document.getElementById(id),world=$('world'),keys={},joy={x:0,y:0};
let W,H,spots=[],cur=null,pos,vel={x:0,y:0},last=0,flip=1,tilt=0,camAt=null,atEnd=false,mainPos;
function build(id){camAt=null;world.animate([{opacity:0},{opacity:1}],400);cur=DATA.maps.find(m=>m.id===id)||null;
 const items=cur?(cur.memories.length?cur.memories.map(m=>({mem:m})):[{mem:{id:'concert',title:'CONCERT',date:'',videos:[],photos:[],desc:[]}}]):DATA.main.map(c=>c.map?{map:DATA.maps.find(m=>m.id===c.map)}:{mem:c.memory});
 const small=innerWidth<700;W=small?innerWidth:Math.max(1400,innerWidth);const amp=small?W*.24:380;H=Math.max(innerHeight,600+items.length*340);if(!cur)({W,H}=MainLayout.size(items.length));
 world.style.cssText=`width:${W}px;height:${H}px`;world.style.setProperty('--paper',cur?cur.paper:DATA.mainColor);world.style.color=cur?cur.ink:DATA.mainInk;Modal.box.style.setProperty('--paper',cur?cur.paper:DATA.mainColor);
 const visited=Store.get('visited',[]);
 spots=items.map((it,i)=>{const d=it.map||it.mem,at=cur?null:MainLayout.pos(i,items.length),k=it.map?DATA.maps.indexOf(d):cur?.id==='m7'?7:-1,x=d.x??at?.x??W/2+Math.sin(i*1.9)*amp,y=d.y??at?.y??H-330-i*340;
  const b=el('button',{className:'spot '+(it.map?'travel':'memory')+(it.mem&&SPECIAL.test(it.mem.title)?' special':''),ariaLabel:it.map?it.map.name:it.mem.title});b.style.left=x+'px';b.style.top=y+'px';
  b.innerHTML=d.img?`<img src="${d.img}" alt="">`:art(d.color||cur?.color,false,k,cur?it.mem?.doodle:it.mem?.doodle,!cur);
  b.onclick=()=>{if(it.map){Store.set('visited',[...new Set([...Store.get('visited',[]),d.id])]);mainPos={...pos};build(d.id)}else openMemory(it.mem)};
  return{x,y,b,mem:it.mem}});
 let path=`M${W/2} ${H-60}`;spots.forEach(s=>path+=` S${s.x+(W<700?50:170)} ${s.y+130} ${s.x} ${s.y+80}`);path+=` S${W/2} 120 ${W/2} 60`;
 if(cur){world.innerHTML=`<svg width="${W}" height="${H}"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" filter="url(#rough)"><path d="${path}" transform="translate(-16 0)"/><path d="${path}" transform="translate(16 6)"/>${scribbles(W,H)}</g></svg>`;
 world.insertAdjacentHTML('beforeend',decorate(cur?cur.id:'main',spots,W,H));}else{const road=MainLayout.roads(spots,W,H);world.innerHTML=`<svg width="${W}" height="${H}">${[[-7,0],[7,4]].map(([x,y])=>`<path d="${road}" transform="translate(${x} ${y})" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".55" filter="url(#rough)"/>`).join('')}</svg>`+MainLayout.decor(spots,W)}world.classList.toggle('main',!cur);world.append(...spots.map(s=>s.b),board);flags();
 pos=!cur&&mainPos?{...mainPos}:{x:cur?W/2:spots[0].x,y:H-120};vel={x:0,y:0};$('back').hidden=!cur;$('title').textContent=cur?cur.name:'KICKFLIP ARCHIVE';$('title').className=!cur?'logo':/ALBUM|FAN-CON|CONCERT|Flip/i.test(cur.name)?'graffiti':'';
 Music.go(cur?cur.id:'main',cur?cur.playlist:DATA.mainPlaylist)}
function scribbles(w,h){const marks=['q9-11 18 0t18 0 18 0m-44 13q9-11 18 0t18 0','q4-18 6-30m-6 30q-8-12-16-16m16 16q10-12 18-14','q30 10 52-14m0 0l-15 1m15-1l-3 15'];
 let out='';for(let y=180,i=0;y<h-100;y+=190,i++)out+=`<path d="M${i%2?w-260+(i*37)%90:110+(i*53)%110} ${y}${marks[i%3]}"/>`;return out}
function flags(){spots.forEach(s=>{if(!s.mem)return;s.b.querySelector('.flag')?.remove();const n=Store.get('c:'+s.mem.id,[]).length;
 if(n)s.b.append(el('span',{className:'flag',textContent:n,onclick(e){e.stopPropagation();openMemory(s.mem,true)}}))})}
Modal.onclose=()=>{flags();};
function tick(t){const dt=Math.min((t-last)/1000,.05);last=t;
 let x=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0)||joy.x,y=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0)||joy.y;
 if(!Modal.box.hidden)x=y=0;
 const n=Math.hypot(x,y);if(n){vel={x:x/n*320,y:y/n*320}}else{const k=Math.exp(-6*dt);vel.x*=k;vel.y*=k}
 pos.x=Math.max(50,Math.min(W-50,pos.x+vel.x*dt));pos.y=Math.max(60,Math.min(H-60,pos.y+vel.y*dt));
 if(x)flip=x<0?-1:1;const lean=vel.x/320*14*(vel.y>20?-1:1);tilt+=(lean-tilt)*Math.min(1,dt*12);
 const bounce=Math.hypot(vel.x,vel.y)>20?Math.sin(t/90):0;
 board.style.cssText=`left:${pos.x}px;top:${pos.y+bounce}px;transform:rotate(${tilt}deg) scaleX(${flip})`;
 const cam=(p,size,screen)=>size<screen?(screen-size)/2:-Math.max(0,Math.min(size-screen,p-screen/2));
 const tx=cam(pos.x,W,innerWidth),ty=cam(pos.y,H,innerHeight),k=camAt?Math.min(1,dt*8):1;camAt={x:(camAt?.x??tx)+(tx-(camAt?.x??tx))*k,y:(camAt?.y??ty)+(ty-(camAt?.y??ty))*k};if(k===1){camAt={x:tx,y:ty}}world.style.transform=`translate(${camAt.x}px,${camAt.y}px)`;
 spots.forEach(s=>s.b.classList.toggle('near',Math.hypot(s.x-pos.x,s.y-pos.y)<180));
 const end=!cur&&pos.y<140;if(end&&!atEnd&&Modal.box.hidden)writeLetter();atEnd=end;
 requestAnimationFrame(tick)}
addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')&&Modal.box.hidden){keys[e.key]=1;e.preventDefault()}});
addEventListener('keyup',e=>delete keys[e.key]);addEventListener('blur',()=>Object.keys(keys).forEach(k=>delete keys[k]));
const st=$('stick'),knob=st.firstChild;
const move=e=>{const r=st.getBoundingClientRect(),dx=e.clientX-r.x-60,dy=e.clientY-r.y-60,d=Math.hypot(dx,dy),a=Math.round(Math.atan2(dy,dx)/(Math.PI/4))*Math.PI/4;
 joy.x=d>12?Math.round(Math.cos(a)):0;joy.y=d>12?Math.round(Math.sin(a)):0;knob.style.translate=`${joy.x*30}px ${joy.y*30}px`};
st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);move(e)};st.onpointermove=e=>st.hasPointerCapture(e.pointerId)&&move(e);
st.onpointerup=st.onpointercancel=()=>{joy.x=joy.y=0;knob.style.translate=''};
$('back').onclick=()=>build();let lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth===lastW)return;lastW=innerWidth;const p={...pos};build(cur?.id);pos=p});
build();requestAnimationFrame(tick)})();
