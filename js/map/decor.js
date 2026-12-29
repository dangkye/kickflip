// 클릭되지 않는 꾸밈 낙서 (viewBox 100x100). 지도별 목록은 THEMES에서 수정
const DECOR={
tape:'M12 34q38-7 76-2l-5 9 6 9-5 10 4 8q-38-4-76 2l5-10-6-8 6-9-5-9M24 46h48M26 56h30',
polaroid:'M20 12l62 8-9 70-62-9 9-69M27 22l46 6-4 40-46-6 4-40M30 56l12-15 9 9 7-7 9 17M58 34q8-1 6 6t-7 1 1-7M30 72q14 6 28 4',
lens:'M42 12c40-1 40 59 1 60S3 13 42 12M26 32q4-10 16-10M62 64l25 27q9 3 7-7L70 57',
steps:'M22 88q-10-4-4-18t14-6-1 26-9-2M18 60l1-3m6 2 1-4m6 5 3-3M62 52q-9-6-1-19t15-3-4 24-10-2M60 24l1-4m7 3 2-4m6 6 4-2',
pin:'M50 62C28 42 30 14 50 14s23 28 0 48M50 24c14 0 13 19 0 19s-13-19 0-19M10 90q12-18 26-10m8 3 8 1m8-2q14-6 8-14',
pencil:'M14 78l54-56 13 13-55 55-18 5 6-17M62 29l13 13M20 72l13 13M8 95q18-12 30-3t28-5',
clock:'M50 14c50 0 50 76 0 76S0 14 50 14M50 28v24l18 10M28 14 16 6M72 14l12-8M34 88l-6 9M66 88l6 9',
shoe:'M10 68l4-30q14 8 24 2l18 18q30 4 34 18l-3 8-76-1-1-15M10 74h80M38 46l9-6m-1 14 9-6M28 56l10 6',
balloon:'M40 8c32 2 27 52-2 54C8 60 6 8 40 8M38 62l-5 8h11l-6-8M39 70q-14 12 0 18t-4 12M68 30c28 0 24 40 0 42q-9-1-14-9M68 72q10 12-2 24',
ribbon:'M50 46C20 14 6 34 16 50s26 4 34-4c30-32 44-12 34 4s-26 4-34-4M44 50 28 90l12-6 6 12 8-44M58 50l16 38-13-4-5 12',
mug:'M22 36q28-7 52 0l-5 50q-21 9-42 0l-5-50M73 46q22-2 17 16t-22 13M36 26q-9-9 0-18M52 26q-9-9 0-18M36 58q4-9 12 0 8-9 12 0-3 10-12 16-9-6-12-16',
ticket:'M8 32q42-7 84 0v12q-12 6 0 14v12q-42 7-84 0V58q12-8 0-14V32M68 32v40M18 46h38M20 58h24',
snowman:'M50 40c23 0 30 50 0 52S27 40 50 40M50 12c20 0 20 30 0 30s-20-30 0-30M44 24h1M56 24h1M50 30l14 4-13 2M30 60 12 48m58 12 18-14M34 41q16 9 32 0M50 56h1m-1 12h1',
kite:'M58 6 86 32 52 66 30 30 58 6M58 6l-6 60M30 30l56 2M52 66q-22 10-8 18T26 97M40 76l10-2-3 8M28 88l10 2-6 6',
bag:'M22 42q6-22 28-22t28 22l4 46q-32 9-64 0l4-46M38 21q2-16 24 0M30 60q20-6 40 0v20H30V60M42 62v8M12 50l10-4m66 4-10-4',
megaphone:'M14 44l18-4 44-24q10 26 6 58L34 62l-18-2-2-16M36 63l8 27 13-4-8-21M88 30l9-7M90 46h9M87 60l10 7',
ladder:'M26 96 40 6M62 96 68 6M29 80h36M31 64h35M34 48h32M36 32h31M39 17h27M12 96q38-7 76 0',
amp:'M16 24q34-6 68 0l2 64q-36 6-72 0l2-64M24 40q26-4 52 0M50 46c24 0 24 36 0 36s-24-36 0-36M28 31h2m8 0h2m8 0h2',
confetti:'M14 20l10 8M70 10q14 6 4 14t2 14M40 16l-3 14M84 56l-14 6M20 56q-14 8-2 14t0 16M46 46l8-8 7 9-8 7-7-8M50 76q10-10 18 0t18 2M36 90l8-9'};
const THEMES={main:['pin','polaroid','tape','lens','pencil'],m0:['clock','pencil','shoe','tape','note','star'],m1:['shoe','plane','polaroid','star','balloon'],m2:['pencil','plane','clock','bolt','cloud','megaphone'],m3:['balloon','ribbon','flower','heart','note','polaroid'],m4:['snowman','mug','ticket','snow','mail','star'],m5:['kite','bag','pin','plant','cloud','bird'],m6:['megaphone','ladder','bolt','plant'],m7:['amp','ticket','spot','balloon','note']};
function decorate(id,spots,W,H){const names=THEMES[id]||THEMES.main,out=[];let n=0,i=0;
 for(let y=110;y<H-160;y+=340)for(let c=0;c<(W<700?2:5);c++,i++){
  const s=W<700?64:96+(i%2)*12,x=W<700?8+c*(W-90):40+c*(W-80)/5+(i*83)%90,yy=y+(i*61)%80;
  const px=spots.length?spots.reduce((m,p)=>Math.abs(p.y-yy)<Math.abs(m.y-yy)?p:m).x:W/2;
  if(yy<170||Math.abs(px-x-s/2)<130+s/2||spots.some(p=>Math.abs(p.x-x-s/2)<150+s/2&&Math.abs(p.y-yy-s/2)<130+s/2))continue;
  out.push(`<svg class="decor" viewBox="0 0 100 100" style="left:${x}px;top:${yy}px;width:${s}px;rotate:${(i*37)%29-14}deg">${sketch(DECOR[names[n++%names.length]])}</svg>`)}
 return out.join('')}
// 진한 선 위에 살짝 어긋난 가는 선을 덧그려 손맛을 냄
function sketch(d){return `<path d="${d}"/>`}
