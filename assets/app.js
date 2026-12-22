/* Эфир: единственное место с датой, build.py берёт её отсюда */
const EFIR_AT='2026-12-25T12:00:00+03:00',EFIR_S=Date.parse(EFIR_AT),EFIR_E=EFIR_S+3600e3,EFIR_DM=EFIR_AT.slice(8,10)+'.'+EFIR_AT.slice(5,7);
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=v=>Math.max(0,Math.min(1,v)),ease=t=>1-Math.pow(1-t,3),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,sine=t=>-(Math.cos(Math.PI*t)-1)/2;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

/* one cursor sprite */
const SPR=document.createElement('canvas');SPR.width=SPR.height=64;
{const g=SPR.getContext('2d');g.scale(2.4,2.4);g.translate(4,3);const p=new Path2D('M0 0 L0 17 L4.2 13.2 L7 19.6 L9.6 18.5 L6.9 12.2 L12.6 12.2 Z');g.lineJoin='round';g.lineWidth=1.3;g.strokeStyle='#000';g.fillStyle='#f4f4f1';g.fill(p);g.stroke(p)}
const PTR=Math.atan2(-10,-5);
const drawCur=(cx,x,y,ang,s,a)=>{if(a<=0.01)return;cx.globalAlpha=a;cx.save();cx.translate(x,y);cx.rotate(ang-PTR);cx.drawImage(SPR,-s*.18,-s*.14,s,s);cx.restore()};

/* glass nav */
const nav=$('#nav');

let mx=0,my=0,cxp=-1e4,cyp=-1e4;
const hw=$('#hwrap'),img=$('#hand'),cv=$('#swarm');
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(cv){const b=cv.getBoundingClientRect();cxp=e.clientX-b.left;cyp=e.clientY-b.top}});

/* hero swarm */
let W=0,H=0,tip=[0,0],P=[],hx2=null,tipScreen=null,conv=0;
if(cv){
 hx2=cv.getContext('2d');
 const TIP=[0.5774,0.4263];
 const size=()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;hx2.setTransform(d,0,0,d,0,0);
  const iw=img.naturalWidth||2000,ih=img.naturalHeight||1131,s=Math.max(W/iw,H/ih),dw=iw*s,dh=ih*s,ox=innerWidth<760?.72:.62,oy=innerWidth<760?.3:.5;tip=[(W-dw)*ox+TIP[0]*dw,(H-dh)*oy+TIP[1]*dh]};
 const N=innerWidth<760?90:220;
 for(let i=0;i<N;i++){const d=Math.pow(rnd(),.85);P.push({d,a:rnd()-.5,s:17+rnd()*9,ph:rnd()*6.28,sp:.35+rnd()*.7,x:-80-rnd()*700,y:rnd()*900,vx:0,vy:0})}
 size();addEventListener('resize',size);img.addEventListener('load',size);
}
/* five parts */
const ws=$('#words'),lis=$$('.wl li'),cards=$$('#cards img'),caps=$$('#caps p'),bars=$$('#prog b'),cbox=$('#cards');
if(cbox)cbox.style.clipPath='inset(-60% -12% 0 -12%)';
/* role cursors */
const MC=$$('.rimg .mc').map((el,i)=>({el,box:el.parentElement,x:60,y:60,f1:.13+i*.03,f2:.09+i*.025,p:i*2.1,on:false}));
MC.forEach(m=>new IntersectionObserver(e=>{m.on=e[0].isIntersecting}).observe(m.box));
/* the star */
const star=$('#star'),roles=$$('.role h3'),sub=$('#lead .btn');
let sx=-100,sy=-100,so=0,sr=0,flying=false;
const target=()=>{
 const vh=innerHeight;
 if(cv&&tipScreen&&conv>.75){const hb=hw.getBoundingClientRect();if(hb.bottom>vh*.3)return{x:tipScreen[0],y:tipScreen[1],r:1,hero:true}}
 if(ws&&innerWidth>760){const wb=ws.getBoundingClientRect();if(wb.top<vh*.5&&wb.bottom>vh*.5){const li=lis.find(l=>l.classList.contains('on'))||lis[0],r=li.getBoundingClientRect();return{x:r.left-30,y:r.top+r.height*.52,r:.45}}}
 for(const h of roles){const r=h.getBoundingClientRect();if(r.top>vh*.25&&r.top<vh*.75)return{x:r.left-22,y:r.top+r.height/2,r:.35}}
 if(sub){const r=sub.getBoundingClientRect();if(r.top>0&&r.bottom<vh)return{x:r.right+30,y:r.top+r.height/2,r:.5}}
 return null};

const T0=performance.now();
const loop=now=>{
 const t=(now-T0)/1000;
 if(cv){
  const hb=hw.getBoundingClientRect();
  if(hb.bottom>0&&hb.top<innerHeight){
   const p=cl(-hb.top/(hw.offsetHeight-innerHeight)),c=reduce?p:eio(cl(p/.8));conv=c;
   const e=reduce?1:ease(cl((t-.3)/1.8)),g=reduce?1:cl((t-.8)/1.8);
   const hx=(1-e)*W*.12+Math.sin(t*.25)*6*(1-c)+mx*10*(1-c),hy=Math.cos(t*.2)*5*(1-c)+my*8*(1-c);
   img.style.opacity=String(e);img.style.transform=`translate(${hx}px,${hy}px)`;
   const tx=tip[0]+hx-4,ty=tip[1]+hy,L0=tip[0]+500;
   const cb=cv.getBoundingClientRect();tipScreen=[cb.left+tx,cb.top+ty];
   const ctx=hx2;ctx.clearRect(0,0,W,H);
   const fade=1-cl((c-.55)/.3);
   for(const q of P){
    const wob=Math.sin(t*q.sp+q.ph),dd=(q.d*L0+16)*(1-c);
    const gx=tx-dd+Math.cos(t*q.sp*.7+q.ph)*12*q.d*(1-c),gy=ty+q.a*dd*.62+wob*18*q.d*(1-c);
    if(reduce){q.x=gx;q.y=gy}else{
     const k=(.016+.022*(1-q.d))*g+(c>.4?.04*c:0);
     q.vx+=(gx-q.x)*k;q.vy+=(gy-q.y)*k;
     const dx=q.x-cxp,dy=q.y-cyp,r2=dx*dx+dy*dy;
     if(r2<14000&&c<.5){const f=(1-r2/14000)*1.8,r=Math.sqrt(r2)||1;q.vx+=dx/r*f;q.vy+=dy/r*f}
     q.vx*=.85;q.vy*=.85;q.x+=q.vx;q.y+=q.vy}
    const dist=Math.hypot(tx-q.x,ty-q.y),near=cl(dist/60);
    const ang=Math.atan2(ty-q.y,tx-q.x),al=(.3+.7*(1-q.d*(1-c)))*(reduce?1:cl((t-.6)/1.2))*fade*(c>.3?near:1);
    drawCur(ctx,q.x,q.y,ang,q.s*(1-c*.4),al);
   }
   ctx.globalAlpha=1;
  }else conv=hb.top>=innerHeight?0:1;
 }
 if(ws&&innerWidth>760&&cards.length){
  const wb=ws.getBoundingClientRect();
  if(wb.top<innerHeight&&wb.bottom>0){
   const N=cards.length,f=cl(-wb.top/(ws.offsetHeight-innerHeight))*N*.999,k=Math.floor(f),fr=f-k;
   const inc=eio(cl((fr-.45)/.55)),h=cbox.offsetHeight;
   cards.forEach((el,i)=>{
    if(i<=k){const dpt=k-i+(k<N-1?inc:0);el.style.transform=`translateY(${-dpt*22}px) scale(${1-dpt*.05})`;el.style.filter=`brightness(${Math.max(.2,1-dpt*.32)})`;el.style.opacity=dpt>3?'0':'1';el.style.zIndex=String(i)}
    else if(i===k+1){el.style.transform=`translateY(${(1-inc)*(h*1.08)}px)`;el.style.filter='none';el.style.opacity=String(inc>0?1:0);el.style.zIndex=String(i)}
    else{el.style.opacity='0';el.style.transform=`translateY(${h*1.08}px)`}
   });
   const act=Math.min(N-1,k+(inc>.5?1:0));
   lis.forEach((el,i)=>el.classList.toggle('on',i===act));caps.forEach((el,i)=>el.classList.toggle('on',i===act));
   bars.forEach((el,i)=>el.style.transform=`scaleX(${cl(f-i)})`);
  }
 }
 if(!reduce)MC.forEach(m=>{if(!m.on)return;const w=m.box.clientWidth,h=m.box.clientHeight,gx=(.45+.3*Math.sin(t*m.f1+m.p))*w,gy=(.5+.3*Math.sin(t*m.f2+m.p*1.7))*h;m.x+=(gx-m.x)*.04;m.y+=(gy-m.y)*.04;m.el.style.transform=`translate(${m.x}px,${m.y}px)`});
 if(star&&!flying){const tg=target();
  if(tg){if(so<.02){sx=tg.x;sy=tg.y}sx+=(tg.x-sx)*.12;sy+=(tg.y-sy)*.12;sr+=(tg.r-sr)*.1;so+=(1-so)*.1;if(tg.hero){sr=Math.max(.05,cl((conv-.75)/.25));so=Math.min(so,sr*1.4)}}else so+=(0-so)*.12;
  star.style.opacity=so.toFixed(3);star.style.transform=`translate(${sx}px,${sy}px)`;star.style.setProperty('--ray',sr.toFixed(3))}
 requestAnimationFrame(loop)};
requestAnimationFrame(loop);

/* reveals and table of contents */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv,.bgx').forEach(el=>io.observe(el));
const tocA=$$('#toc a');
if(tocA.length){const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)tocA.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$$('.ch').forEach(s=>tio.observe(s))}

/* form: sends the request to the Flow Lab script (sheet + Telegram); without it, e-mail/Telegram by hand */
/* Yandex Metrika goals: only when the counter is on the page (window.FL_YM set by build.py) */
const goal=(n,p)=>{try{if(window.FL_YM&&window.ym)ym(window.FL_YM,'reachGoal',n,p)}catch(e){}};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';
 if(h.startsWith('tel:'))goal('click_phone');else if(h.includes('wa.me'))goal('click_whatsapp');else if(h.includes('t.me/'))goal('click_telegram');else if(h.startsWith('mailto:'))goal('click_mail');
 if(/^(tel:|mailto:)|wa\.me|t\.me\//.test(h))goal('contact_click');
 if(h.includes('#contact'))goal('cta_click')},true);
const fmView=$('#contact');
if(fmView){const fo=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){goal('form_view');fo.disconnect()}},{threshold:.3});fo.observe(fmView)}
let fmStarted=false;
document.addEventListener('focusin',e=>{if(!fmStarted&&e.target.closest&&e.target.closest('#lead')){fmStarted=true;goal('form_start')}});
const tSpent=setTimeout(()=>goal('time_60s'),60000);
/* cookie notice: shown once, only with Metrika */
if(window.FL_YM){let seen=null;try{seen=localStorage.getItem('fl-ck')}catch(e){}
 if(!seen){const ck=document.createElement('div');ck.className='ck';ck.innerHTML='<span>Сайт использует cookie и Яндекс Метрику, чтобы понимать, какие страницы полезны. <a href="/privacy/">Подробнее</a></span><button type="button">Понятно</button>';
  document.body.appendChild(ck);requestAnimationFrame(()=>ck.classList.add('on'));
  ck.querySelector('button').addEventListener('click',()=>{try{localStorage.setItem('fl-ck','1')}catch(e){}ck.classList.remove('on');setTimeout(()=>ck.remove(),400)})}}

/* Источник визита: уходит только в заявку, на сайте не показывается */
const SRC=(()=>{try{
 const K='fl-src',q=new URLSearchParams(location.search),u=q.get('utm_source')||'',y=q.get('yclid'),m=q.get('utm_medium')||'',ct=q.get('utm_content')||'',t=q.get('utm_term')||'',st=q.get('src')||'';
 const ADS={'1929798186996868298':'Похожие сайты','1929797788638758445':'Проектировщики','1929797504096577041':'Экспертиза (поиск)','1929621484525776976':'Внедрение BIM','1929621250451530058':'Автоматизация'},
  AD2={'1930536509053857853':'Как управлять проектом','1930536626092252292':'Сдать проект вовремя','1930536787154169635':'Управляйте проектами'}, /* объявления на /efir/ с 22.12 */
  pl=(q.get('site')||'').replace(/[^\w.-]/g,'').slice(0,80); /* площадка показа: &site={source} */
 let s='';
 if(u||y){
  if(y||(/yandex/i.test(u)&&/cpc/i.test(m)))s='Реклама Яндекса'+(AD2[ct]?', объявление «'+AD2[ct]+'»':ADS[ct]?', группа «'+ADS[ct]+'»':ct?', объявл. '+ct:'')+(st?', '+(st==='search'?'поиск':st==='context'?'сеть':st):'')+(pl&&pl!=='none'&&pl!=='source'?', площадка '+pl:'')+(t&&t.indexOf('{')<0?', фраза «'+t+'»':'');
  else if(/pismo|mail|email/i.test(u+m))s='Письмо'+(q.get('utm_campaign')?' ('+q.get('utm_campaign')+')':'');
  else s='Метка '+u+(m?' / '+m:'');
 }else{let h='';try{h=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
  if(h&&!/(^|\.)flow-lab\.pro$/.test(h))s=(/yandex\.|(^|\.)ya\.ru$/.test(h)?'Яндекс':/google\./.test(h)?'Google':/t\.me$|telegram/.test(h)?'Telegram':/mail/.test(h)?'Почта':/vk\.com/.test(h)?'VK':'Сайт')+' ('+h+')';}
 if(s){s+=', '+new Date().toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});localStorage.setItem(K,s)}
 return localStorage.getItem(K)||(document.referrer?'Внутренний переход':'Прямой заход');
}catch(e){return ''}})();
const withSrc=x=>(x||'—')+(SRC?'\nИсточник: '+SRC:'');

const LEAD_URL='https://crmotfedi.ru/api/lead';
/* запасной приём (Google Apps Script, заявки/заявки_запас.gs): только запись на эфир и только если LEAD_URL не ответил */
const LEAD_URL2='https://script.google.com/macros/s/AKfycbwmYWsav5yPu3EJd98hsAgd5kasC8EH_W8_aizCs3t78KtaJimI3KifpacFXD3fMXXw/exec';
const fm=$('#lead');
if(fm)fm.addEventListener('submit',e=>{e.preventDefault();
 const v=id=>$('#'+id).value.trim(),n=v('f-name'),c=v('f-contact'),m=$('#fmsg'),bt=fm.querySelector('.btn');
 if(!n){m.textContent='Напишите, как к вам обращаться.';$('#f-name').focus();return}
 const tg=c.replace(/^(https?:\/\/)?(t\.me\/|telegram\.me\/)/i,'').replace(/^@/,'');
 const isTg=/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(tg),isPh=c.replace(/\D/g,'').length>=10;
 if(!isTg&&!isPh){m.textContent='Укажите телефон или ник в Telegram, чтобы мы могли связаться.';$('#f-contact').classList.add('bad');$('#f-contact').focus();return}
 const cc=isPh&&!/[A-Za-z]/.test(c)?c:'Telegram @'+tg;
 $('#f-contact').classList.remove('bad');
 if(!$('#f-ok').checked){m.textContent='Нужно согласие на обработку персональных данных.';return}
 m.textContent='';
 const body=`Имя: ${n}\nБюро: ${v('f-firm')||'—'}\nКонтакт: ${cc}\nПроект: ${v('f-msg')||'—'}`;
 $('#mailGo').href='mailto:fedor@flow-lab.pro?subject='+encodeURIComponent('Заявка на внедрение Flow Lab')+'&body='+encodeURIComponent(body);
 const manual=()=>{fm.style.display='none';$('#done').classList.add('on')};
 const fail=()=>{$('#done h3').textContent='Заявка не ушла';$('#done p').textContent='Похоже, сбой связи. Напишите нам напрямую, это быстрее:';$('#mailGo').style.display='';manual()};
 if(!LEAD_URL)return fail();
 const d=new URLSearchParams({name:n,firm:v('f-firm'),contact:cc,msg:withSrc(v('f-msg')),page:location.pathname,website:v('f-web')});
 bt.disabled=true;bt.textContent='Отправляем…';
 fetch(LEAD_URL,{method:'POST',body:d}).then(r=>{if(!r.ok)throw 0;goal('lead_sent',{page:location.pathname});manual()}).catch(()=>{goal('lead_fail');fail()});
});

/* PDF-справочник за контакт */
const pf=$('#pdfget');
if(pf)pf.addEventListener('submit',e=>{e.preventDefault();
 const v=id=>$('#'+id).value.trim(),n=v('p-name'),c=v('p-contact'),m=$('#pmsg'),bt=pf.querySelector('.btn');
 if(!n){m.textContent='Напишите, как к вам обращаться.';$('#p-name').focus();return}
 const tg=c.replace(/^(https?:\/\/)?(t\.me\/|telegram\.me\/)/i,'').replace(/^@/,'');
 const isMail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c),isPh=!/[A-Za-z@]/.test(c)&&c.replace(/\D/g,'').length>=10,isTg=!isMail&&/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(tg);
 if(!isMail&&!isPh&&!isTg){m.textContent='Укажите телефон, ник в Telegram или почту.';$('#p-contact').classList.add('bad');$('#p-contact').focus();return}
 $('#p-contact').classList.remove('bad');
 if(!$('#p-ok').checked){m.textContent='Нужно согласие на обработку персональных данных.';return}
 m.textContent='';
 const cc=isMail?c:isPh?c:'Telegram @'+tg;
 const show=()=>{pf.style.display='none';$('#pdone').classList.add('on')};
 const d=new URLSearchParams({name:n,firm:v('p-firm'),contact:cc,msg:withSrc('Запросил PDF «40 пунктов проверки модели АР»'),page:location.pathname,website:v('p-web')});
 bt.disabled=true;bt.textContent='Готовим…';
 const ok=()=>{goal('pdf_lead',{page:location.pathname});show()};
 if(!LEAD_URL)return ok();
 fetch(LEAD_URL,{method:'POST',body:d}).then(r=>{if(!r.ok)throw 0;ok()}).catch(()=>{goal('lead_fail');show()});
});

/* Регистрация на эфир */
const ef=$('#efirreg');
if(ef&&Date.now()>EFIR_E){ /* после эфира не обещаем прошедшую дату */
 const t=(id,x)=>{const n=$(id);if(n)n.textContent=x};
 t('#efday','Этот эфир уже прошёл');t('#efsub','Оставьте контакт, и мы позовём на следующий');
 t('#efreg','Оставьте контакты: сообщим дату следующего эфира и ответим на ваш вопрос.');
 t('#efdone','Сообщим вам дату следующего эфира. Анонсы будут в канале Flow Lab.');
}
if(ef)ef.addEventListener('submit',e=>{e.preventDefault();
 const v=id=>$('#'+id).value.trim(),n=v('e-name'),c=v('e-contact'),em=v('e-mail'),m=$('#emsg'),bt=ef.querySelector('.btn');
 if(!n){m.textContent='Напишите, как к вам обращаться.';$('#e-name').focus();return}
 const tg=c.replace(/^(https?:\/\/)?(t\.me\/|telegram\.me\/)/i,'').replace(/^@/,'');
 const isMail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c),isPh=!/[A-Za-z@]/.test(c)&&c.replace(/\D/g,'').length>=10,isTg=!isMail&&/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(tg);
 if(!isMail&&!isPh&&!isTg){m.textContent='Укажите телефон или Telegram, чтобы прислать ссылку.';$('#e-contact').classList.add('bad');$('#e-contact').focus();return}
 $('#e-contact').classList.remove('bad');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){m.textContent='Укажите почту: пришлём ссылку и запись эфира.';$('#e-mail').classList.add('bad');$('#e-mail').focus();return}
 $('#e-mail').classList.remove('bad');
 if(!$('#e-ok').checked){m.textContent='Нужно согласие на обработку персональных данных.';return}
 m.textContent='';
 const cc=isMail?c:isPh?c:'Telegram @'+tg;
 const msg='ЭФИР '+EFIR_DM+(Date.now()>EFIR_E?' прошёл, ждёт следующий':': регистрация')+'\nПочта: '+em+(v('e-role')?'\nРоль: '+v('e-role'):'')+(v('e-q')?'\nВопрос: '+v('e-q'):'');
 const show=()=>{ef.style.display='none';$('#edone').classList.add('on')};
 const d=new URLSearchParams({name:n,firm:v('e-firm'),contact:cc,msg:withSrc(msg),page:location.pathname,website:v('e-web')});
 bt.disabled=true;bt.textContent='Записываем…';
 const ok=()=>{goal('efir_reg',{page:location.pathname});show()};
 if(!LEAD_URL)return ok();
 /* сервер не ответил: готовый текст в Telegram или письмо, ссылка на эфир и гайд сразу */
 const fail=()=>{goal('lead_fail',{page:location.pathname});
  const past=Date.now()>EFIR_E,tx='Запись на эфир Flow Lab '+EFIR_DM+(past?' (жду следующий)':'')+'\nИмя: '+n+'\nКонтакт: '+cc+'\nПочта: '+em+(v('e-firm')?'\nБюро: '+v('e-firm'):'')+(v('e-role')?'\nРоль: '+v('e-role'):'')+(v('e-q')?'\nВопрос: '+v('e-q').slice(0,600):'');
  $('#eftg').href='https://t.me/F_Lebedik?text='+encodeURIComponent(tx);
  $('#efml').href='mailto:fedor@flow-lab.pro?subject='+encodeURIComponent('Запись на эфир '+EFIR_DM)+'&body='+encodeURIComponent(tx.replace(/\n/g,'\r\n'));
  if(past){$('#efcard').style.display='none';$('#efget').textContent='Гайд доступен уже сейчас.'}
  ['#eftg','#efml'].forEach(i=>$(i).addEventListener('click',()=>goal('efir_manual',{page:location.pathname})));
  m.textContent='';ef.style.display='none';$('#efail').classList.add('on');$('#efail').scrollIntoView({block:'center'})};
 const slow=setTimeout(()=>{m.textContent='Сервер отвечает медленно, подождите ещё несколько секунд.'},4000);
 /* связь с сервером бывает рваной (22.12: 2 соединения из 3 не проходили), поэтому до 3 попыток внахлёст, всего до 22 с; отказ сервера (429, 400) за успех не выдаём */
 const spare=()=>{if(!LEAD_URL2)return fail();m.textContent='Записываем через запасной сервер…';const a=new AbortController(),t=setTimeout(()=>a.abort(),20000);
  d.set('id',Date.now().toString(36)+Math.random().toString(36).slice(2,8));
  fetch(LEAD_URL2,{method:'POST',body:d,signal:a.signal}).then(r=>r.ok?r.text():'').then(x=>{if(x.trim()!=='ok')throw 0;clearTimeout(t);m.textContent='';ok()}).catch(()=>{clearTimeout(t);fail()})};
 let end=0,left=3;const fin=f=>{if(end)return;end=1;clearTimeout(slow);clearTimeout(cap);m.textContent='';f()};
 const cap=setTimeout(()=>fin(spare),LEAD_URL2?12000:22000);
 const send=k=>{if(end)return;let next=0;const go=()=>{if(!next){next=1;if(k<2)send(k+1)}},t=setTimeout(go,6000);
  fetch(LEAD_URL,{method:'POST',body:d}).then(r=>{clearTimeout(t);left--;fin(r.ok?ok:spare)}).catch(()=>{clearTimeout(t);if(!--left)return fin(spare);setTimeout(go,700)})};
 send(0);
});

/* page transition: smooth fade */
const veil=$('#veil');
const sget=k=>{try{const v=sessionStorage.getItem(k);sessionStorage.removeItem(k);return v}catch(e){return null}},sset=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
if(veil){
 const vx=veil.getContext('2d');let VW=0,VH=0;
 const vs=()=>{const d=Math.min(2,devicePixelRatio||1);VW=innerWidth;VH=innerHeight;veil.width=VW*d;veil.height=VH*d;vx.setTransform(d,0,0,d,0,0)};vs();addEventListener('resize',vs);
 const run=(dur,draw,done)=>{const s=performance.now();const f=n=>{const k=cl((n-s)/dur);draw(k);if(k<1)requestAnimationFrame(f);else if(done)done()};requestAnimationFrame(f)};
 const black=a=>{vx.clearRect(0,0,VW,VH);vx.globalAlpha=a;vx.fillStyle='#000';vx.fillRect(0,0,VW,VH);vx.globalAlpha=1};
 if(sget('fl-veil')&&!reduce){black(1);run(480,k=>black(1-ease(k)),()=>vx.clearRect(0,0,VW,VH))}
 addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');vx.clearRect(0,0,VW,VH)}});
 document.addEventListener('click',e=>{
  const a=e.target.closest('a');if(!a||reduce||a.target==='_blank')return;const h=a.getAttribute('href')||'';
  if(!h.startsWith('/')||h.startsWith('//')||h.includes('#')||e.metaKey||e.ctrlKey||e.shiftKey)return;
  if(h.replace(/\/$/,'')===location.pathname.replace(/\/$/,''))return;
  e.preventDefault();sset('fl-veil','1');document.body.classList.add('leaving');run(380,k=>black(sine(k)),()=>{location.href=h});
 });
}
}

/* меню: тёмный текст над светлой полосой */
(function(){var n=document.querySelector('.nav'),h=document.querySelector('.fhero');if(!n||!h)return;
function f(){var r=h.getBoundingClientRect(),y=45,t=(y-r.top)/r.height;n.classList.toggle('lt',t>.16&&t<.62)}
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()})();

/* 18.12: «Записаться на показ» с подстановкой, карточка Фёдора после вопросов, просмотр скринов */
(()=>{try{
 const G=(n,p)=>{try{if(window.FL_YM&&window.ym)ym(window.FL_YM,'reachGoal',n,p)}catch(e){}};
 const PF='fl-prefill',SEEN='fl-fx';
 document.addEventListener('click',e=>{const a=e.target.closest('[data-show]');if(a){try{sessionStorage.setItem(PF,'Хочу показ системы на нашем проекте')}catch(x){}G('cta_click',{place:a.dataset.place||'faq'})}
  if(e.target.closest('[data-tg]'))G('contact_click',{place:'faq'})});
 const fmsg=document.getElementById('f-msg');
 const fill=()=>{try{const v=sessionStorage.getItem(PF);if(v&&fmsg&&!fmsg.value){fmsg.value=v;sessionStorage.removeItem(PF)}}catch(x){}};
 fill();addEventListener('hashchange',fill);
 document.addEventListener('click',e=>{if(e.target.closest('a[href="#contact"],a[href="/#contact"]'))setTimeout(fill,50)});
 /* карточка */
 let shown=false;try{shown=!!sessionStorage.getItem(SEEN)}catch(x){}
 const card=()=>{if(shown)return;shown=true;try{sessionStorage.setItem(SEEN,'1')}catch(x){}
  const d=document.createElement('div');d.className='fx';d.setAttribute('role','dialog');d.setAttribute('aria-label','Фёдор Лебедик, Flow Lab');
  d.innerHTML='<button class="x" type="button" aria-label="Закрыть">×</button><div class="who"><img src="/assets/img/fedor_cut.webp" alt=""><div><b>Фёдор Лебедик</b><span>руководитель Flow Lab</span></div></div><p>Вижу, вы дошли до вопросов. Проще всего показать вживую: 20 минут, сразу в Revit и на вашем проекте.</p><div class="row"><a class="btn" href="/#contact" data-show data-place="card">Записаться на показ</a><a class="btn ghost" href="https://t.me/F_Lebedik" target="_blank" rel="noopener" data-tg>Telegram</a></div>';
  document.body.appendChild(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('on')));G('fx_show');
  const close=()=>{d.classList.remove('on');setTimeout(()=>d.remove(),400)};
  d.querySelector('.x').addEventListener('click',close);d.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setTimeout(close,100)))};
 let opened=0;document.querySelectorAll('details').forEach(dt=>dt.addEventListener('toggle',()=>{if(dt.open){opened++;G('faq_open',{q:dt.querySelector('summary').textContent});
  const q=dt.querySelector('summary').textContent;if(opened>=2||/стоит|до договора/.test(q))setTimeout(card,1200)}}));
 /* просмотр скринов */
 const lb=(src,cap)=>{const w=document.createElement('div');w.className='lb';w.innerHTML='<img alt=""><p></p>';w.querySelector('img').src=src;w.querySelector('p').innerHTML=cap||'';
  document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('on'));
  const close=()=>{w.classList.remove('on');setTimeout(()=>w.remove(),250);removeEventListener('keydown',esc)};const esc=e=>{if(e.key==='Escape')close()};
  w.addEventListener('click',close);addEventListener('keydown',esc);G('shot_zoom')};
 const big=img=>{const ss=(img.getAttribute('srcset')||'').split(',').map(x=>x.trim().split(' ')[0]).filter(Boolean);return ss[ss.length-1]||img.currentSrc||img.src};
 /* облачко: тыкают в картинку, а она не кнопка */
 let tip=null,tipY=0;const hideTip=()=>{if(!tip)return;const t=tip;tip=null;t.classList.remove('on');setTimeout(()=>t.remove(),250)};
 const showTip=(e,zoom,img)=>{hideTip();const t=document.createElement('div');t.className='tip';t.setAttribute('role','status');
  t.innerHTML='<b>Сюда пока тыкать нельзя :)</b><span>'+(img?'Это скриншот.':'Это просто описание.')+' А вот на показе можно потыкать всё по-настоящему, записаться </span><a href="/#contact" data-show data-place="tip">тут</a>'+(zoom?'<button type="button" class="tz">или посмотреть на скрине</button>':'');
  document.body.appendChild(t);const W=t.offsetWidth,H=t.offsetHeight,vw=document.documentElement.clientWidth;
  let x=e.clientX-W/2;x=Math.max(10,Math.min(vw-W-10,x));let y=e.clientY-H-16;const below=y<10;if(below)y=e.clientY+18;
  t.style.left=x+'px';t.style.top=(y+scrollY)+'px';t.style.setProperty('--ax',(e.clientX-x)+'px');if(below)t.classList.add('bl');
  requestAnimationFrame(()=>t.classList.add('on'));tip=t;tipY=scrollY;G('tip_show');
  t.addEventListener('click',ev=>ev.stopPropagation());t.querySelector('a').addEventListener('click',()=>setTimeout(hideTip,100));
  const z=t.querySelector('.tz');if(z)z.addEventListener('click',()=>{hideTip();zoom()})};
 addEventListener('scroll',()=>{if(tip&&Math.abs(scrollY-tipY)>120)hideTip()},{passive:true});
 document.addEventListener('click',e=>{if(tip&&!e.target.closest('.tip,#base .facts li,.shot,#cards'))hideTip()});
 addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});
 /* зоны на скринах, куда тыкают (по карте кликов и обводкам Феди), в % от картинки: [x0,y0,x1,y1] */
 const NAV=[0,0,60,8.5],HOT={s_std:[NAV,[2,31,98,91]],s_models:[NAV],s_check:[NAV,[1,12,40,21.5],[2,68,17,77]],ui:[NAV,[0,9,14,70]],
  s_revit:[[2,15,23,92],[74,92,99.5,99.5]],s_revit2:[[2,14,23,91],[74,92,99.5,99.5],[23,19,32,26],[23,55,31,62],[23,73,32,80]]};
 const inHot=(img,e)=>{const k=(img.currentSrc||img.src||'').split('/').pop().replace(/(_\d+)?\.(jpe?g|webp|png)$/,'');const z=HOT[k];if(!z)return false;
  const r=img.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;return z.some(a=>x>=a[0]&&x<=a[2]&&y>=a[1]&&y<=a[3])};
 const topCard=e=>{const im=[...document.querySelectorAll('#cards img')].reverse().find(i=>{const r=i.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&getComputedStyle(i).opacity>.5});return im};
 document.querySelectorAll('.shot').forEach(sh=>{const img=sh.querySelector('img');if(!img)return;
  sh.addEventListener('click',e=>{if(inHot(img,e)){e.stopPropagation();showTip(e,()=>lb(big(img),img.alt),1)}else lb(big(img),img.alt)});
  sh.addEventListener('mousemove',e=>{sh.style.cursor=inHot(img,e)?'pointer':'zoom-in'})});
 const cb=document.getElementById('cards');if(cb){cb.addEventListener('click',e=>{const img=topCard(e);if(img&&inHot(img,e)){e.stopPropagation();showTip(e,()=>lb(big(img),img.alt),1)}});
  cb.addEventListener('mousemove',e=>{const img=topCard(e);cb.style.cursor=img&&inHot(img,e)?'pointer':''})}
 document.querySelectorAll('.facts').forEach(ul=>{const sec=ul.closest('section');const img=sec&&sec.querySelector('.shot img');if(!img)return;
  ul.querySelectorAll('li').forEach(li=>{li.classList.add('zoom');li.setAttribute('tabindex','0');
   const go=()=>{const b=li.querySelector('b');lb(big(img),(b?'<b>'+b.textContent+'</b><br><span>':'<span>')+li.innerHTML.replace(/^.*?<br>/,'')+'</span>')};
   /* облачко только там, куда реально тыкают по карте кликов: пункты «Базы стандартов» */
   li.addEventListener('click',e=>{if(sec.id==='base'){e.stopPropagation();showTip(e,go)}else go()});li.addEventListener('keydown',e=>{if(e.key==='Enter')go()})})});
}catch(e){}})();

/* 18.12: ползунок было → стало */
(()=>{try{const w=document.getElementById('baw');if(!w)return;const r=w.querySelector('.ba-r');
 const G=(n,p)=>{try{if(window.FL_YM&&window.ym)ym(window.FL_YM,'reachGoal',n,p)}catch(e){}};
 const set=v=>{w.style.setProperty('--x',v+'%');r.value=v};let used=false;
 r.addEventListener('input',()=>{w.classList.remove('hint');set(r.value);if(!used){used=true;G('ba_slide')}});
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();if(used)return;
  w.classList.add('hint');const seq=[78,22,50];seq.forEach((v,i)=>setTimeout(()=>{if(!used)set(v)},400+i*1000));setTimeout(()=>w.classList.remove('hint'),3600)},{threshold:.6});
 io.observe(w)}catch(e){}})();

/* Плашка про эфир: дата из EFIR_AT, сама исчезает через час после начала */
(()=>{try{if(location.pathname.indexOf('/efir')===0)return;
 const start=EFIR_S,end=EFIR_E,now=Date.now();if(now>end)return;
 try{if(sessionStorage.getItem('fl-efb'+EFIR_DM))return}catch(x){}
 const G=(n,p)=>{try{if(window.FL_YM&&window.ym)ym(window.FL_YM,'reachGoal',n,p)}catch(e){}};
 const dn=x=>Math.floor((x+3*3600e3)/864e5),left=dn(start)-dn(now),hm=EFIR_AT.slice(11,16);
 const wd=['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'][new Date(start+3*3600e3).getUTCDay()];
 const M='<span class="dt"> МСК</span>',D='<span class="dt">, '+EFIR_DM+'</span>',when=now>=start?'Эфир идёт сейчас':left===0?'Эфир сегодня в '+hm+M:left===1?'Эфир завтра'+D+' в '+hm+M:left<7?'Эфир '+wd+D+' в '+hm+M:'Эфир '+EFIR_DM+' в '+hm+M;
 const b=document.createElement('div');b.className='efb';
 b.innerHTML='<a href="/efir/" data-efb><span class="dot"></span><span class="tx"><b>'+when+'</b><span class="t"><i>ГАП, ГИП, руководитель.</i> Как управлять проектом в\u00a0Revit, не\u00a0открывая\u00a0Revit</span></span><span class="go">'+(now>=start?'Подключиться':'Записаться')+' →</span></a><button type="button" aria-label="Скрыть">×</button>';
 document.body.appendChild(b);requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('on')));
 b.querySelector('a').addEventListener('click',()=>G('efir_banner'));
 b.querySelector('button').addEventListener('click',()=>{b.classList.remove('on');try{sessionStorage.setItem('fl-efb'+EFIR_DM,'1')}catch(x){}setTimeout(()=>b.remove(),300)});
}catch(e){}})();
