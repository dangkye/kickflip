function slider(items,render){if(!items.length)return null;let i=0,x;const body=el('div'),count=el('span'),
 go=d=>{i=(i+d+items.length)%items.length;body.replaceChildren(render(items[i]));count.textContent=` ${i+1} / ${items.length} `};
 const box=el('div',{className:'slide'},body,el('button',{textContent:'‹',onclick:()=>go(-1)}),count,el('button',{textContent:'›',onclick:()=>go(1)}));
 box.ontouchstart=e=>x=e.touches[0].clientX;box.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40)go(d<0?1:-1)};go(0);return box}
