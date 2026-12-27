function writeLetter(){if(Store.get('letters',[]).some(l=>l.v===DATA.version))return;
 const title=el('input',{className:'title-input',placeholder:'편지 제목',maxLength:40,ariaLabel:'편지 제목'});
 const t=el('textarea',{placeholder:'킥플립에게',style:'min-height:300px'});
 paper(el('h2',{textContent:'킥플립에게 보내는 편지'}),el('p',{textContent:'이 지도에서는 한 통만 보낼 수 있고, 보낸 뒤에는 고칠 수 없어요.'}),title,t,
  el('button',{textContent:'편지 보관하기',onclick(){if(!title.value.trim())return title.focus();if(t.value.trim()){Store.set('letters',[...Store.get('letters',[]),{v:DATA.version,at:Date.now(),title:title.value.trim(),text:t.value.trim()}]);Modal.close()}}}))}
document.getElementById('box').onclick=()=>{const a=Store.get('letters',[]);
 Modal.show(el('div',{className:'shelf'},...Array.from({length:Math.max(12,Math.ceil(a.length/4)*4)},(_,i)=>{const l=a[i];
  return el('button',{textContent:l?'✉ '+(l.title||'지도 v'+l.v):'',disabled:!l,onclick:()=>paper(el('h2',{textContent:l.title||'제목 없는 편지'}),el('p',{textContent:new Date(l.at).toLocaleDateString('ko')}),el('div',{className:'desc',textContent:l.text}))})}),
  el('button',{textContent:'닫기',onclick:()=>Modal.close()})))};
