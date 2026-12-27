const Music=(()=>{const $=id=>document.getElementById(id),saved={};let p,ready,list=DATA.mainPlaylist,key='main',timer;
const state=()=>saved[key]??={i:0,t:0};
const label=()=>{const s=list[state().i];$('song').textContent=s.title;$('cd').src=`https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg`};
const load=()=>{label();p.loadVideoById({videoId:list[state().i].yt,startSeconds:state().t})};
function fade(to,done){clearInterval(timer);let v=p.getVolume();timer=setInterval(()=>{v+=to>v?10:-10;p.setVolume(v);if(v<=0||v>=100){clearInterval(timer);done?.()}},60)}
window.onYouTubeIframeAPIReady=()=>{p=new YT.Player('yt',{width:200,height:200,events:{onReady(){ready=1;load();setTimeout(()=>{if(p.getPlayerState()!==1)$('allow').hidden=false},2500)},
onStateChange(e){if(e.data===1)$('allow').hidden=true;if(e.data===0){const s=state();s.i=(s.i+1)%list.length;s.t=0;load()}}}})};
const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s);
$('mi').onclick=()=>$('mp').hidden=!$('mp').hidden;
$('play').onclick=$('allow').onclick=()=>{if(ready){p.setVolume(100);p.playVideo()}};$('pause').onclick=()=>ready&&p.pauseVideo();label();
return{go(k,l){if(k===key)return;if(!ready){key=k;list=l;return label()}
 const old=state();old.t=p.getCurrentTime()||0;const was=p.getPlayerState()===1;key=k;list=l;
 const swap=()=>{if(was){load();fade(100)}else{label();p.cueVideoById({videoId:list[state().i].yt,startSeconds:state().t})}};was?fade(0,swap):swap()},
 pause(){ready&&p.pauseVideo()}}})();
