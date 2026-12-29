// 접힌 띠 → 위에서 아래로 펼침 → animationend 뒤에 내용 표시
function paper(...content){
 const sheet=el('div',{className:'paper sheet'},el('div',{className:'body'},el('button',{className:'x',textContent:'✕',ariaLabel:'닫기',onclick:()=>Modal.close()}),...content));
 const note=el('div',{className:'note',tabIndex:0,role:'button',ariaLabel:'쪽지 펼치기'},sheet);
 let done;note.ready=new Promise(r=>done=r);
 note.unfold=()=>{if(note.classList.contains('opening')||note.classList.contains('ready'))return;note.classList.add('opening');note.removeAttribute('role')};
 sheet.addEventListener('animationend',e=>{if(e.target===sheet&&e.animationName==='unfold'){note.classList.replace('opening','ready');done()}});
 note.onclick=note.unfold;note.onkeydown=e=>{if(e.target===note&&(e.key==='Enter'||e.key===' ')){e.preventDefault();note.unfold()}};
 Modal.show(note);note.focus();return note}
