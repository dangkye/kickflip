const MEMBERS=[['계훈','cat'],['아마루','bear'],['동화','frog'],['주왕','hamster'],['민제','husky'],['케이주','cat'],['동현','rabbit']];
const EARS={cat:'M9 16L8 4l10 7M31 16l1-12-10 7',bear:'M10 15a5 5 0 1 1 7-6M30 15a5 5 0 1 0-7-6',frog:'M9 14a5 5 0 1 1 10-3M31 14a5 5 0 1 0-10-3',hamster:'M11 14q-6-8 4-6M29 14q6-8-4-6M11 27h6M23 27h6',husky:'M9 17L7 2l12 9M31 17l2-15-12 9M20 12v8M14 25q6-7 12 0',rabbit:'M15 11Q8-4 15 0t3 11M25 11q7-15 0-11t-3 11'};
function quotes(mem){if(!Object.keys(mem.quotes||{}).length)return null;
 const out=el('div',{className:'quote desc',textContent:'아이콘을 눌러 소감을 읽어요.'});
 const bar=el('div',{className:'members'},...MEMBERS.map(([name,a])=>{const b=el('button',{onclick(){bar.querySelectorAll('button').forEach(x=>x.ariaPressed=x===b);out.textContent=mem.quotes?.[name]||'아직 등록된 소감이 없어요.';out.scrollTop=0}});
  b.innerHTML=`<svg viewBox="0 -2 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="20" cy="22" r="13"/><path d="${EARS[a]}M15 20v1M25 20v1M18 27q2 2 4 0"/>${name==='케이주'?'<path d="M23 25h.1M28 25h.1M25.5 29h.1" stroke-width="2.4" stroke-linecap="round"/>':''}</svg>${name}`;return b}));
 return el('section',{},el('h3',{textContent:'멤버별 소감'}),bar,out)}
