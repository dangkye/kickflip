const Store={get(k,d){try{return JSON.parse(localStorage.getItem('kf:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('kf:'+k,JSON.stringify(v))}catch{alert('브라우저에 저장할 수 없습니다.')}}};
