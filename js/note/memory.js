const link=(url,text)=>url?el('a',{href:url,target:'_blank',rel:'noopener',textContent:text}):el('span',{textContent:text});
const caption=m=>el('p',{},m.date?m.date+' ':'',link(m.url,m.source||'출처 미입력'),m.desc?el('div',{textContent:m.desc}):null);
function openMemory(mem,toComments){Music.pause();
 const list=el('div'),input=el('textarea',{placeholder:'여기에 적어 두세요'}),key='c:'+mem.id;
 const save=a=>{Store.set(key,a);draw()};
 const draw=()=>list.replaceChildren(...Store.get(key,[]).map((c,i,a)=>{const t=el('div',{className:'desc',textContent:c.text});
  const edit=el('button',{textContent:'수정',onclick(){const f=el('textarea',{value:c.text});t.replaceChildren(f);edit.textContent='저장';edit.onclick=()=>{if(f.value.trim()){a[i]={...c,text:f.value.trim(),edited:Date.now()};save(a)}}}});
  return el('div',{className:'entry'},el('small',{textContent:new Date(c.at).toLocaleString('ko')}),t,edit,el('button',{textContent:'삭제',onclick:()=>{if(confirm('삭제할까요?'))save(a.filter((_,j)=>j!==i))}}))}));
 const comments=el('section',{},el('h3',{textContent:'코멘트'}),input,el('button',{textContent:'남기기',onclick(){const v=input.value.trim();if(v){save([{text:v,at:Date.now()},...Store.get(key,[])]);input.value=''}}}),list);
 draw();
 const note=paper(slider(mem.photos,p=>el('div',{className:'photo tilt'+mem.photos.indexOf(p)%3},el('img',{src:p.src,alt:mem.title}),p.source?caption(p):null)),
  el('h2',{textContent:mem.title,className:SPECIAL.test(mem.title)?'special-title':''}),el('p',{textContent:mem.date,className:'meta'}),
  slider(mem.videos,v=>el('div',{},el('iframe',{src:'https://www.youtube.com/embed/'+v.yt,allow:'encrypted-media; fullscreen'}),caption(v))),
  mem.desc.length?el('p',{className:mem.desc.join('').length<70?'desc memo':'desc',textContent:mem.desc.join('\n')}):null,
  mem.source?el('p',{},link(mem.source,'원본 페이지')):null,quotes(mem),comments);
 if(toComments){note.unfold();note.ready.then(()=>comments.scrollIntoView({behavior:'smooth'}))}}
