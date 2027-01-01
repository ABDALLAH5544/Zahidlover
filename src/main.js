const $=s=>document.querySelector(s),app=$('#app'),store=(k,v)=>{try{if(v===undefined)return sessionStorage[k];sessionStorage[k]=v}catch{}};
let timer,paused=false,skip=false;
const bg=n=>$('#bg').style.backgroundImage=`url(public/bg/${n}.jpg)`;
function view(html,b){clearTimeout(timer);app.className='';P=P.filter(p=>p.life===Infinity);bg(b);app.innerHTML=html;app.style.animation='none';app.offsetWidth;app.style.animation='';scrollTo(0,0)}
const on=(id,f)=>$('#'+id).onclick=f;
addEventListener('error',e=>{if(e.filename?.includes('/src/'))app.innerHTML='<h2>حصلت مشكلة صغيرة</h2><button onclick="location.reload()">حاول تاني</button>'});
