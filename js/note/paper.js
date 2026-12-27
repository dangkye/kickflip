function paper(...content){const note=el('div',{className:'note'},...[...'ctblr'].map(c=>el('div',{className:'paper flap '+c})),
  el('div',{className:'paper sheet'},el('button',{className:'x',textContent:'✕',ariaLabel:'닫기',onclick:()=>Modal.close()}),...content));
 Modal.show(note);note.offsetWidth;note.classList.add('open');setTimeout(()=>note.classList.add('ready'),700)}
