const Modal={box:document.getElementById('modal'),onclose:null,closing:false,
 show(node){this.closing=false;this.box.replaceChildren(node);this.box.hidden=false},
 close(){const n=this.box.firstChild;if(!n||this.closing)return;
  const end=()=>{if(this.box.firstChild!==n)return;this.box.hidden=true;this.box.replaceChildren();this.closing=false;this.onclose?.()};
  if(!n.matches('.note.ready,.note.opening'))return end();
  this.closing=true;const sheet=n.querySelector('.sheet');n.classList.remove('ready','opening');n.classList.add('closing');
  sheet.addEventListener('animationend',e=>{if(e.target===sheet&&e.animationName==='refold')end()})}};
Modal.box.onclick=e=>{if(e.target===Modal.box)Modal.close()};
addEventListener('keydown',e=>e.key==='Escape'&&Modal.close());
