const pick=a=>a[Math.random()*a.length|0];
function ending(s){const msg=s.finalMessage+'\n\n'+s.signature;
 view(`<h2>رسالة سرية</h2><button class="env" id="env" aria-label="افتح الظرف"><i></i>💌</button><div class="paper" id="letter" hidden></div><div><button id="heart">💖 القلب السري</button><button id="star">🌟 نجمة الأمنية</button></div><h3 id="say" aria-live="polite"></h3><button id="save">احفظ الرسالة صورة</button><button id="re">أعد الفيلم</button><button id="m">القائمة</button>`,s.theme);
 on('env',e=>{e.currentTarget.classList.add('open');e.currentTarget.disabled=true;timer=setTimeout(()=>{const l=$('#letter');l.hidden=false;l.textContent=msg;l.style.minHeight=l.offsetHeight+'px';let k=0;(function t(){l.textContent=msg.slice(0,++k);if(k<msg.length)timer=setTimeout(t,30)})()},700)});
 on('heart',e=>{$('#say').textContent=pick(s.secretMessages);burst(e.clientX,e.clientY)});on('star',e=>{$('#say').textContent=pick(s.wishes);burst(e.clientX,e.clientY,['★','✦'])});
 on('save',()=>save(s,msg));on('re',()=>scene(s,0));on('m',home)}
