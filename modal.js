const Modal={box:document.getElementById('modal'),onclose:null,
 show(node){this.box.replaceChildren(node);this.box.hidden=false},
 close(){const n=this.box.firstChild;if(!n||this.closing)return;this.closing=1;const end=()=>{this.box.hidden=true;this.box.replaceChildren();this.closing=0;this.onclose?.()};
  if(!n.classList.contains('note'))return end();n.classList.remove('ready');setTimeout(()=>n.classList.remove('open'),250);setTimeout(end,1000)}};
Modal.box.onclick=e=>{if(e.target===Modal.box)Modal.close()};
addEventListener('keydown',e=>e.key==='Escape'&&Modal.close());
