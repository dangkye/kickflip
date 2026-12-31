// 메인 지도: 지그재그 순서로 흩어 배치, 길은 오브제 사이 빈 통로로만 지나감
const MainLayout={ROW:360,
 size(n){const small=innerWidth<700,cols=small?2:3,W=small?innerWidth:Math.max(1900,innerWidth);return{cols,W,H:640+Math.ceil(n/cols)*this.ROW}},
 pos(i,n){const{cols,W,H}=this.size(n),r=Math.floor(i/cols),c=r%2?cols-1-i%cols:i%cols,j=cols>2?1:0;
  return{x:W*(c+.5)/cols+j*((i*47)%81-40),y:H-330-r*this.ROW+j*((i*29)%41-20)}},
 // 순서대로 굽이치는 한 줄기 길: 줄마다 오브제 아래로 지나가고, 가장자리에서 위로 휘어 올라감
 roads(spots,W,H){const{cols}=this.size(spots.length),small=W<700,R=this.ROW,pts=[],under=small?102:138,rows=Math.ceil(spots.length/cols);
  pts.push([spots[0].x-(small?40:150),H-50]);
  for(let r=0;r<rows;r++){const row=spots.slice(r*cols,(r+1)*cols),y=H-330-r*R,right=!(r%2),edge=right?W-(small?12:95):(small?12:95);
   row.forEach((p,i)=>{if(i){const q=row[i-1];pts.push([(p.x+q.x)/2,y+(i%2?215:185)])}pts.push([p.x+((i+r)%2?18:-18),p.y+under+((i*37+r*53)%23)])});
   if(r<rows-1)pts.push([edge,y+105],[edge+(right?-1:1)*(small?2:22),y-45],[edge,y-150]);
   else{const x=row[row.length-1].x<W/2?(small?12:95):W-(small?12:95);pts.push([x,y+80],[x,y-130],[W*.36,y-205],[W*.56,y-240],[W/2,70])}}
  let d=`M${pts[0]}`;for(let i=0;i<pts.length-1;i++){const p=pts[i-1]||pts[i],a=pts[i],b=pts[i+1],n=pts[i+2]||b;
   d+=`C${a[0]+(b[0]-p[0])/7} ${a[1]+(b[1]-p[1])/7} ${b[0]-(n[0]-a[0])/7} ${b[1]-(n[1]-a[1])/7} ${b}`}
  return d},
 decor(spots,W){const A={petal:'M50 20q25 20 0 55-25-25 0-55M20 60q22 0 24 26-26 2-24-26',snow:'M40 14v52M18 27l44 26M62 27 18 53M32 18l8 8 8-8M32 62l8-8 8 8M76 70h.1M70 86h.1',grass:'M50 90Q48 55 22 35M50 90q0-45 6-70M50 90q8-35 30-48M50 90Q34 70 14 68',note:'M34 70c-2 13-24 12-20 0s20-11 20 0V20l40-8v48c-2 13-24 12-20 0s20-11 20 0M34 34l40-8',cloud:'M20 68C4 66 8 42 28 46c0-26 36-28 40-4 22-8 30 26 8 27q-28 4-56-1',leaf:'M18 80Q20 22 84 18 82 76 18 80M8 90 66 36M38 62l2-18M52 49l18 0'};
  const has=(s,w)=>s.mem&&w.test(s.mem.title);
  const clouds=[[.2,220,86],[.74,160,70]].map(([x,y,z])=>`<svg class="decor mine" viewBox="0 0 100 100" style="left:${W*x}px;top:${y}px;width:${z}px"><path d="${A.cloud}"/></svg>`).join('');
  return clouds+spots.map((s,i)=>{const small=W<700,row=Math.floor(i/(small?2:3));
   const kind=has(s,/졸업/)?'petal':/WeFlip/i.test(s.map?.name||'')?'snow':has(s,/OST|BREATHE/)?'note':s.y<900&&i%2?'cloud':i%3===0?'grass':i%3===1?'leaf':null;
   if(!kind||small&&i%2)return '';const n=kind==='petal'||kind==='snow'||kind==='note'?2:1;
   return Array.from({length:n},(_,k)=>{const sz=small?30:k?48:66,side=s.x>W*.6?-1:1,x=small?(s.x<W/2?2:W-32):s.x+side*205-sz/2,y=small?s.y+112:s.y-70+k*85;
    return `<svg class="decor mine" viewBox="0 0 100 100" style="left:${x}px;top:${y}px;width:${sz}px;rotate:${(i*31+k*40)%30-15}deg"><path d="${A[kind]}"/></svg>`}).join('')}).join('')}};
