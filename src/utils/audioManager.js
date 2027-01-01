/* الصوت */
const audio=new Audio('public/audio/soundtrack.mp3');audio.loop=true;
let vol=+(store('vol')??60),muted=store('muted')==='1',yt,useYT=false,started=false;
function sound(){audio.volume=vol/100;audio.muted=muted;$('#mute').textContent=muted?'🔇':'🔊';$('#vol').value=vol;store('vol',vol);store('muted',muted?1:0);if(yt?.setVolume){yt.setVolume(vol);muted?yt.mute():yt.unMute()}}
function fallback(){if(useYT)return;useYT=true;audio.pause();$('#yt').style.display='block';
 window.onYouTubeIframeAPIReady=()=>yt=new YT.Player('ytp',{width:200,height:200,videoId:'ikpNR38SBSY',playerVars:{autoplay:1,loop:1,playlist:'ikpNR38SBSY',playsinline:1},events:{onReady:e=>{sound();e.target.playVideo()},onStateChange:e=>{if(e.data===0){e.target.seekTo(0);e.target.playVideo()}},onError:()=>$('#yt').style.display='none'}});
 const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>$('#yt').style.display='none';document.head.append(s)}
function startSound(){if(started)return;started=true;audio.onerror=fallback;if(audio.error)return fallback();audio.play().catch(()=>audio.error&&fallback())}
$('#mute').onclick=()=>{muted=!muted;sound()};$('#vol').oninput=e=>{vol=+e.target.value;muted=false;sound()};
$('#calm').onclick=e=>e.target.textContent=document.body.classList.toggle('calm')?'تشغيل الحركة':'إيقاف الحركة';
