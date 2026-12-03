(function(){
var d=document,h=d.documentElement,b=d.body;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function $(i){return d.getElementById(i)}
/* ---- accessibility prefs ---- */
var size=parseInt(get('zsize')||'0',10)||0,names=['عادي','كبير','كبير جدًا'];
function applySize(){h.setAttribute('data-size',size);$('sz').textContent='الخط: '+names[size];set('zsize',size)}
applySize();
function pref(p,on){var t=p==='hc'?b:h;t.classList.toggle(p==='hc'?'hc':p,on);var bt=d.querySelector('[data-p="'+p+'"]');if(bt)bt.setAttribute('aria-pressed',on);set('z_'+p,on?'1':'0')}
if(get('z_dark')===null&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)set('z_dark','1');
['hc','simple','ul','sp','rm','dark'].forEach(function(p){pref(p,get('z_'+p)==='1');d.querySelector('[data-p="'+p+'"]').onclick=function(){pref(p,this.getAttribute('aria-pressed')!=='true');if(p==='rm'&&window._sl)window._sl()}});
$('inc').onclick=function(){size=Math.min(2,size+1);applySize()};$('dec').onclick=function(){size=Math.max(0,size-1);applySize()};
$('reset').onclick=function(){size=0;applySize();['hc','simple','ul','sp','rm','dark'].forEach(function(p){pref(p,false)});if(window._sl)window._sl()};
var ab=$('apBtn'),ap=$('ap');ab.onclick=function(){var o=ap.hidden;ap.hidden=!o;ab.setAttribute('aria-expanded',o)};
/* ---- read aloud ---- */
var tt=$('tts');
if(!('speechSynthesis' in window)){tt.hidden=true}else{
tt.onclick=function(){var ss=window.speechSynthesis;if(ss.speaking||tt.getAttribute('aria-pressed')==='true'){ss.cancel();tt.setAttribute('aria-pressed','false');tt.textContent='🔊 استمعي للصفحة';return}
var parts=$('main').innerText.split(/\n+/).filter(function(x){return x.trim().length>1});tt.setAttribute('aria-pressed','true');tt.textContent='⏹ إيقاف القراءة';
parts.forEach(function(x,i){var u=new SpeechSynthesisUtterance(x);u.lang='ar-SA';u.rate=.95;if(i===parts.length-1)u.onend=function(){tt.setAttribute('aria-pressed','false');tt.textContent='🔊 استمعي للصفحة'};ss.speak(u)})};
window.addEventListener('pagehide',function(){window.speechSynthesis.cancel()})}
/* ---- menu ---- */
var m=$('menu'),l=$('links');
m.onclick=function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)};
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&l.classList.contains('open')){l.classList.remove('open');m.setAttribute('aria-expanded','false');m.focus()}});
/* ---- back to top ---- */
var tp=$('top');window.addEventListener('scroll',function(){tp.hidden=window.scrollY<500},{passive:true});
tp.onclick=function(){window.scrollTo({top:0});$('main').focus()};
/* ---- progress ---- */
var pg=$('prog');window.addEventListener('scroll',function(){var m=h.scrollHeight-h.clientHeight;pg.style.width=(m>0?h.scrollTop/m*100:0)+'%'},{passive:true});
/* ---- search ---- */
function nz(x){return x.replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase()}
var sr=$('sr'),sq=$('sq'),srl=$('srl');
function srch(){var q=nz(sq.value.trim()),r=(window.ZS||[]).filter(function(e){return!q||nz(e[0]+' '+e[2]).indexOf(q)>-1}).slice(0,12);
srl.innerHTML='';if(!r.length){srl.innerHTML='<li>لا توجد نتائج مطابقة.</li>';return}
r.forEach(function(e){var li=d.createElement('li'),a=d.createElement('a');a.href=e[1];a.textContent=e[0];var s=d.createElement('small');s.textContent=' — '+e[1].replace('.html','');a.appendChild(s);li.appendChild(a);srl.appendChild(li)})}
$('srBtn').onclick=function(){sr.showModal();sq.value='';srch();sq.focus()};
sq.oninput=srch;sq.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();sr.close()}});$('srx').onclick=function(){sr.close()};sr.addEventListener('click',function(e){if(e.target===sr)sr.close()});
d.addEventListener('keydown',function(e){if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(d.activeElement.tagName)&&!d.querySelector('dialog[open]')){e.preventDefault();$('srBtn').click()}});
/* ---- share / vcard ---- */
$('share').onclick=function(){var u={title:d.title,url:location.href},s=$('shs');
if(navigator.share){navigator.share(u).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){s.textContent='تم نسخ رابط الصفحة'},function(){s.textContent='تعذّر النسخ'})}else{s.textContent='انسخي الرابط من شريط العنوان'}};
var vc=$('vc');if(vc)vc.onclick=function(){var t='BEGIN:VCARD\nVERSION:3.0\nFN:مدرسة زبيدة بنت الحارث الثانوية الشاملة للبنات\nORG:مدرسة زبيدة بنت الحارث\nTEL;TYPE=WORK:053127259\nURL:https://web.facebook.com/zbedabntal7areth\nEND:VCARD',a=d.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/vcard;charset=utf-8'}));a.download='zubaida-school.vcf';d.body.appendChild(a);a.click();a.remove()};
/* ---- specialty finder ---- */
var fdr=$('fdr');if(fdr){var R={it:['تكنولوجيا المعلومات','عالم الحاسوب والتقنيات الرقمية والتطبيقات وحل المشكلات.'],biz:['إدارة الأعمال','التخطيط والتنظيم والتواصل ومبادئ الإدارة وريادة الأعمال.'],art:['الفن والتصميم','التعبير الفني والتصميم البصري وتحويل الأفكار إلى أعمال إبداعية.']};
d.querySelectorAll('input[name=fd]').forEach(function(r){r.onchange=function(){fdr.hidden=false;fdr.innerHTML='';var b=d.createElement('strong');b.textContent='يناسبك تخصص: '+R[r.value][0];fdr.appendChild(b);fdr.appendChild(d.createElement('br'));fdr.appendChild(d.createTextNode(R[r.value][1]+' للتأكد من التفاصيل تواصلي مع إدارة المدرسة.'))}})}
/* ---- PWA ---- */
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol)){navigator.serviceWorker.register('sw.js').catch(function(){})}
var mq=$('mqb');if(mq)mq.onclick=function(){var p=$('strip').classList.toggle('paused');mq.setAttribute('aria-pressed',p);mq.textContent=p?'▶':'❚❚';mq.setAttribute('aria-label',p?'تشغيل حركة الصور':'إيقاف حركة الصور مؤقتًا')};
var tk=$('tkb');if(tk)tk.onclick=function(){var p=$('tick').classList.toggle('paused');tk.setAttribute('aria-pressed',p);tk.textContent=p?'▶':'❚❚';tk.setAttribute('aria-label',p?'تشغيل حركة الشريط':'إيقاف حركة الشريط مؤقتًا')};
/* ---- reveal ---- */
if('IntersectionObserver' in window&&!h.classList.contains('rm')&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
d.querySelectorAll('.card,.tile,.story,.head,.faq details,.pf').forEach(function(x){x.classList.add('rv');io.observe(x)})}
/* ---- complaint form ---- */
var f=$('form');
if(f){f.addEventListener('submit',function(e){e.preventDefault();
var k=$('kind'),msg=$('message'),er=$('err');er.textContent='';
if(!k.value){er.textContent='اختاري نوع الرسالة.';k.focus();return}
if(!msg.value.trim()){er.textContent='اكتبي تفاصيل الرسالة.';msg.focus();return}
var n=$('sender').value.trim()||'بدون اسم';
$('outText').textContent='إلى إدارة مدرسة زبيدة بنت الحارث الثانوية الشاملة للبنات\nنوع الرسالة: '+k.value+'\nالاسم: '+n+'\nالتفاصيل: '+msg.value.trim()+'\n\nمع الاحترام والتقدير';
var o=$('out');o.style.display='block';o.focus();})}
/* ---- lightbox + gallery (all pages) ---- */
var lb=$('lb'),items=[],cur=0,sx=0,ssT=null,bs=$('lbs');
function openAt(n){cur=(n+items.length)%items.length;var im=items[cur];$('lbi').src=im.currentSrc||im.src;$('lbi').alt=im.alt;$('lbc').textContent=im.alt+' ('+(cur+1)+' / '+items.length+')'}
function ssStop(){if(ssT){clearInterval(ssT);ssT=null}bs.setAttribute('aria-pressed','false');bs.textContent='▶';bs.setAttribute('aria-label','تشغيل العرض التلقائي')}
function show2(arr,n){items=arr;openAt(n);lb.showModal();$('lbx').focus()}
$('lbn').onclick=function(){openAt(cur+1)};$('lbp').onclick=function(){openAt(cur-1)};$('lbx').onclick=function(){lb.close()};
bs.onclick=function(){if(ssT){ssStop();return}bs.setAttribute('aria-pressed','true');bs.textContent='❚❚';bs.setAttribute('aria-label','إيقاف العرض التلقائي');ssT=setInterval(function(){openAt(cur+1)},3000)};
lb.addEventListener('close',ssStop);lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
lb.addEventListener('touchstart',function(e){sx=e.changedTouches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)openAt(cur+(dx<0?1:-1))},{passive:true});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')openAt(cur+1);if(e.key==='ArrowRight')openAt(cur-1)});
var li=[].slice.call(d.querySelectorAll('.gal li')),vis=[];
if(li.length){function upd(c){vis=[];li.forEach(function(x){var s=c==='all'||x.dataset.c===c;x.hidden=!s;if(s)vis.push(x)});$('gcount').textContent='عدد الصور المعروضة: '+vis.length}
upd('all');
d.querySelectorAll('.chips button').forEach(function(bt){bt.onclick=function(){d.querySelectorAll('.chips button').forEach(function(z){z.setAttribute('aria-pressed','false')});bt.setAttribute('aria-pressed','true');upd(bt.dataset.f)}});
li.forEach(function(x){x.querySelector('button').onclick=function(){show2(vis.map(function(v){return v.querySelector('img')}),vis.indexOf(x))}});
var hs0=(location.hash||'').slice(1),hb=hs0&&d.querySelector('.chips [data-f="'+hs0+'"]');if(hb)hb.click()}
else{var zs=[].slice.call(d.querySelectorAll('.story img,.pf img,.split img'));
zs.forEach(function(im,k){im.classList.add('zm');im.tabIndex=0;im.setAttribute('role','button');im.setAttribute('aria-label','تكبير الصورة: '+im.alt);
im.addEventListener('click',function(){show2(zs,k)});im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show2(zs,k)}})})}
/* ---- in-page jump links ---- */
var pgn=(location.pathname.split('/').pop()||'index.html');
if(/^(about|specialties|academic|kindergarten)/.test(pgn)){var hh=[].slice.call(d.querySelectorAll('main .head h2')).filter(function(x){return x.textContent.trim()});
if(hh.length>=3){var nv=d.createElement('nav');nv.className='jump';nv.setAttribute('aria-label','في هذه الصفحة');
hh.forEach(function(x,k){if(!x.id)x.id='sec'+k;var a=d.createElement('a');a.href='#'+x.id;a.textContent=x.textContent;nv.appendChild(a)});
var hr=d.querySelector('.hero');if(hr)hr.parentNode.insertBefore(nv,hr.nextSibling)}}
/* ---- slider ---- */
var sl=$('slides');
if(sl){var im=sl.querySelectorAll('img'),i=0,t=null,pl=$('play'),ct=$('count'),want=get('z_rm')!=='1';
function show(n){im[i].classList.remove('on');im[i].setAttribute('aria-hidden','true');i=(n+im.length)%im.length;im[i].classList.add('on');im[i].removeAttribute('aria-hidden');ct.textContent=(i+1)+' / '+im.length}
function stop(){if(t){clearInterval(t);t=null}sl.setAttribute('aria-live','polite')}
function go(){stop();if(want){sl.setAttribute('aria-live','off');t=setInterval(function(){show(i+1)},9000)}}
function ui(){pl.textContent=want?'❚❚':'▶';pl.setAttribute('aria-label',want?'إيقاف الحركة مؤقتًا':'تشغيل الحركة')}
$('next').onclick=function(){show(i+1);if(want)go()};$('prev').onclick=function(){show(i-1);if(want)go()};
pl.onclick=function(){want=!want;ui();want?go():stop()};
window._sl=function(){want=!h.classList.contains('rm');ui();want?go():stop()};
ui();go();}
})();
