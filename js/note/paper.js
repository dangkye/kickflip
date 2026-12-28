function paper(...content){const flap=c=>el('div',{className:'paper flap '+c});
 const note=el('div',{className:'note',tabIndex:0,role:'button',ariaLabel:'쪽지 펼치기'},el('div',{className:'mid'},flap('c'),flap('t'),flap('b')),flap('l'),flap('r'),
  el('div',{className:'paper sheet'},el('button',{className:'x',textContent:'✕',ariaLabel:'닫기',onclick:e=>{e.stopPropagation();Modal.close()}}),...content));
 const unfold=()=>{if(note.classList.contains('open'))return;note.classList.add('open');note.removeAttribute('role');setTimeout(()=>note.classList.add('ready'),800)};
 note.onclick=unfold;note.onkeydown=e=>{if(e.key==='Enter')unfold()};Modal.show(note);note.focus()}
