function paper(...content){const fold=el('div',{className:'fold'});
 fold.innerHTML='<svg viewBox="-20 -10 400 390" stroke="#1d1a16" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M70 8q75-7 152 0 10 75 2 158-1 10-14 10L63 163q-6-80 7-155M72 12l73 67 75-70M145 79l-20 17"/><g class="a"><path d="M145 80q50 22 73 60 6 10-4 22L75 306q-10 8-20-2L3 236q-6-9 4-16zM7 228q35 20 58 74"/></g><g class="b"><path d="M145 80L63 164l85 78 76-81q0-24-79-81M148 242l75-80 130 118q8 7 0 18l-33 45q-9 11-20 2zM351 281q-30 14-45 62"/></g></svg>';
 const note=el('div',{className:'note',tabIndex:0,role:'button',ariaLabel:'쪽지 펼치기'},fold,
  el('div',{className:'paper sheet'},el('button',{className:'x',textContent:'✕',ariaLabel:'닫기',onclick:e=>{e.stopPropagation();Modal.close()}}),...content));
 const unfold=()=>{if(note.classList.contains('open'))return;note.classList.add('open');note.removeAttribute('role');setTimeout(()=>note.classList.add('ready'),2700)};
 note.onclick=unfold;note.onkeydown=e=>{if(e.key==='Enter')unfold()};Modal.show(note);note.focus()}
