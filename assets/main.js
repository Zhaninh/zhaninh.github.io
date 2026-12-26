/* ===== Bảng màu (22/12/2026): áp ngay khi tệp chạy để trang không nháy màu; người xem chọn ở thanh trên, trình duyệt nhớ lựa chọn. Cỏ bốn lá là giao diện gốc.
   Mở kèm ?mau=noel (clover, forest, reef, tet, navy, dusk) để gửi người khác xem thử một bảng. Thêm bảng mới: thêm khối [data-pal] trong style.css, một dòng ở PAL và một hiện tượng trong ambient.js. */
var PAL=[['clover','Cỏ bốn lá','Clover',['#FBFDF8','#18241A','#65A21B']],['forest','Rừng ban mai','Morning forest',['#C4DDCB','#1E4632','#E3AE4C']],['reef','Rạn san hô','Reef',['#BCDFE3','#0F4350','#EE8E72']],['navy','Biển đêm','Night sea',['#111A2B','#F2EBDD','#E3C88F']],['dusk','Rừng đêm','Night forest',['#111714','#ECECE0','#C9D08E']],['noel','Giáng sinh','Christmas',['#10252C','#A3262F','#F0C487']],['tet','Tết Nguyên đán','Lunar New Year',['#A3111A','#FFF3D6','#F7CE5B']]],PAL_TOI=['navy','dusk','noel','tet'];
var palGet=function(){var q=(location.search.match(/[?&]mau=([a-z]+)/)||[])[1],s=null;try{s=localStorage.getItem('pal')}catch(e){}var v=q||s||'clover';return PAL.some(function(p){return p[0]===v})?v:'clover'};
var palSet=function(v,nho){var H=document.documentElement;var ap=function(){if(v==='clover')H.removeAttribute('data-pal');else H.setAttribute('data-pal',v);document.dispatchEvent(new CustomEvent('pal',{detail:v}))};
  if(nho&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){H.classList.add('doi-mau');document.startViewTransition(ap).finished.finally(function(){H.classList.remove('doi-mau')})}else ap();if(nho)try{localStorage.setItem('pal',v)}catch(e){}};
palSet(palGet());
document.addEventListener('DOMContentLoaded',function(){
  var d=document,h=d.querySelector('.name');
  if(h){var i=0;h.innerHTML=h.innerHTML.replace(/(<[^>]+>)|([^\s<]+)/g,function(m,tag,w){return tag?tag:'<span class="w" style="--i:'+(i++)+'">'+w+'</span>'});}
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
  var H=d.documentElement;
  /* đến trang mới: các khối đang trong màn hình lần lượt nổi lên (giống phần giới thiệu ở trang chủ); khối bên dưới hiện khi cuộn tới */
  d.querySelectorAll('.page-head .wrap>*,.mx-l,.mx-b>*').forEach(function(el){el.style.transition='none';el.classList.add('reveal');getComputedStyle(el).opacity;el.style.transition=''});
  var first=[];d.querySelectorAll('.reveal').forEach(function(el){if(!io){el.classList.add('in');return}first.push(el)});
  function ready(){requestAnimationFrame(function(){H.classList.add('ready');var k=0;
    first.forEach(function(el){if(el.classList.contains('in'))return;var r=el.getBoundingClientRect();
      if(r.top<innerHeight&&r.bottom>0){el.style.transitionDelay=(Math.min(k++,7)*90+60)+'ms';getComputedStyle(el).opacity;requestAnimationFrame(function(){el.classList.add('in')});setTimeout(function(){el.style.transitionDelay=''},1600)}else io.observe(el)})})}
  if(!H.classList.contains('rs'))ready();
  /* viên mục lục: bấm mở bảng; rê chuột vào mục thì hiện mục con; trang chủ thì đổi mục đang đọc theo vị trí cuộn */
  var tc=d.querySelector('.toc');
  if(tc){var pl=tc.querySelector('.pill'),fine=matchMedia('(hover:hover)').matches,tm=null;
    var ot=0;function setO(o){if(o)ot=Date.now();tc.classList.toggle('open',o);pl.setAttribute('aria-expanded',o?'true':'false');if(!o)tc.querySelectorAll('.toc-pp.open').forEach(function(g){g.classList.remove('open')});if(!o)tc.querySelectorAll('.toc-i.fo').forEach(function(x){x.classList.remove('fo')})}
    pl.addEventListener('click',function(e){e.stopPropagation();setO(!tc.classList.contains('open'))});
    d.addEventListener('click',function(e){if(!tc.contains(e.target))setO(false)});
    addEventListener('keydown',function(e){if(e.key==='Escape')setO(false)});
    tc.querySelectorAll('.toc-panel a').forEach(function(a){a.addEventListener('click',function(){setO(false)})});
    if(fine)tc.querySelectorAll('.toc-i').forEach(function(it){
      it.addEventListener('mouseenter',function(){if(Date.now()-ot<500)return;clearTimeout(tm);tc.querySelectorAll('.toc-i.fo').forEach(function(x){if(x!==it)x.classList.remove('fo')});if(it.classList.contains('has'))it.classList.add('fo')});
      it.addEventListener('mouseleave',function(){tm=setTimeout(function(){it.classList.remove('fo')},160)})});
    tc.querySelectorAll('.toc-pp').forEach(function(pp){pp.querySelector('button').addEventListener('click',function(e){e.stopPropagation();var o=!pp.classList.contains('open');tc.querySelectorAll('.toc-pp.open').forEach(function(x){x.classList.remove('open')});pp.classList.toggle('open',o)})});
    /* rê chuột vào ngôn ngữ đang dùng trên nút (VI/EN) cũng mở danh sách ngôn ngữ, ngay dưới chữ đó */
    var plg=pl.querySelector('.pl'),pp=tc.querySelector('.pill-lgpop'),lt=null;
    function posLg(){var a=plg.getBoundingClientRect(),o=(pp.offsetParent||tc).getBoundingClientRect(),nr=d.querySelector('.nav').getBoundingClientRect();pp.style.left=(Math.min(a.left+a.width/2,nr.right-pp.offsetWidth/2)-o.left)+'px'}
    if(plg&&pp&&!fine)plg.addEventListener('click',function(e){e.stopPropagation();setO(false);posLg();tc.classList.toggle('lgo')});
    d.addEventListener('click',function(e){if(!pp||!pp.contains(e.target))tc.classList.remove('lgo')});
    if(plg&&pp&&fine){function lo(){clearTimeout(lt);if(tc.classList.contains('open'))return;posLg();tc.classList.add('lgo')}
      function lc(){lt=setTimeout(function(){tc.classList.remove('lgo')},160)}
      plg.addEventListener('mouseenter',lo);plg.addEventListener('mouseleave',lc);pp.addEventListener('mouseenter',lo);pp.addEventListener('mouseleave',lc);
      pl.addEventListener('click',function(){tc.classList.remove('lgo')})}
    /* màn hình ngang rộng: bảng mục lục mở ra ở khoảng trống bên phải thanh trên, không che nội dung */
    var nav=d.querySelector('.nav');function side(){if(innerWidth<1100){if(tc.classList.contains('side'))tc.classList.remove('side');return}var sp=innerWidth-nav.getBoundingClientRect().right-24,pw=tc.querySelector('.toc-panel').offsetWidth||260,on=sp>=pw;if(on!==tc.classList.contains('side'))tc.classList.toggle('side',on)}
    addEventListener('resize',side);side();var lo_=false;new MutationObserver(function(){var o=tc.classList.contains('open');if(o!==lo_){lo_=o;side()}}).observe(tc,{attributes:true,attributeFilter:['class']});
    var secs=[].slice.call(d.querySelectorAll('[data-toc]'));
    if(secs.length){var nm=JSON.parse(tc.getAttribute('data-names')),pn=pl.querySelector('.pn'),pt=pl.querySelector('.pt'),last='-';
      function spy(){var y=innerHeight*.35,c='';secs.forEach(function(s){if(s.getBoundingClientRect().top<=y)c=s.getAttribute('data-toc')});
        if(c===last)return;last=c;pn.textContent=c;pt.textContent=c?nm[c]:tc.getAttribute('data-home');
        tc.querySelectorAll('.toc-i').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-n')===c)})}
      addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);spy()}}
  /* nút bảng màu: đứng ngay trước chữ ngôn ngữ, mở danh sách giống hệt danh sách ngôn ngữ */
  (function(){var tc=d.querySelector('.toc'),pl=tc&&tc.querySelector('.pill'),lg=pl&&pl.querySelector('.pl');if(!lg)return;
    var vi=(H.lang||'en').slice(0,2)==='vi',fine=matchMedia('(hover:hover)').matches,tm=null,sw=d.createElement('span'),sep=d.createElement('i'),pop=d.createElement('div');
    sw.className='pc-sw';sw.innerHTML='<i></i>';sep.className='psep';pl.insertBefore(sw,lg);pl.insertBefore(sep,lg);
    pop.className='toc-lgpop pill-lgpop pal-pop';pop.setAttribute('role','radiogroup');pop.setAttribute('aria-label',vi?'Bảng màu':'Colour palette');
    function nut(p){return '<button type="button" role="radio" data-p="'+p[0]+'"><span class="sw">'+p[3].map(function(c){return '<i style="background:'+c+'"></i>'}).join('')+'</span>'+(vi?p[1]:p[2])+'</button>'}
    pop.innerHTML='<span class="pal-n">'+(vi?'Nền sáng':'Light')+'</span>'+PAL.filter(function(p){return PAL_TOI.indexOf(p[0])<0}).map(nut).join('')+'<span class="pal-n">'+(vi?'Nền tối':'Dark')+'</span>'+PAL.filter(function(p){return PAL_TOI.indexOf(p[0])>=0}).map(nut).join('');
    tc.appendChild(pop);
    function dau(){var v=palGet2();pop.querySelectorAll('button').forEach(function(b){var on=b.getAttribute('data-p')===v;b.setAttribute('aria-checked',on?'true':'false');var s=b.querySelector('svg');if(s)s.remove();if(on)b.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>')})}
    function palGet2(){return H.getAttribute('data-pal')||'clover'}
    function vt(){var a=sw.getBoundingClientRect(),o=(pop.offsetParent||tc).getBoundingClientRect(),nr=d.querySelector('.nav').getBoundingClientRect();pop.style.left=(Math.min(a.left+a.width/2,nr.right-pop.offsetWidth/2)-o.left)+'px'}
    function mo(){clearTimeout(tm);if(tc.classList.contains('open'))return;dau();vt();tc.classList.remove('lgo');tc.classList.add('palo')}
    function dong(){tm=setTimeout(function(){tc.classList.remove('palo')},180)}
    if(fine){[sw,pop].forEach(function(e){e.addEventListener('mouseenter',mo);e.addEventListener('mouseleave',dong)});lg.addEventListener('mouseenter',function(){tc.classList.remove('palo')})}
    sw.addEventListener('click',function(e){e.stopPropagation();if(tc.classList.contains('palo')&&!fine)tc.classList.remove('palo');else mo()});
    d.addEventListener('click',function(e){if(!pop.contains(e.target))tc.classList.remove('palo')});
    addEventListener('keydown',function(e){if(e.key==='Escape')tc.classList.remove('palo')});
    pop.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;palSet(b.getAttribute('data-p'),true);dau()})})();
  /* ảnh trên nền tối: soi mép từng ảnh. Ảnh trong suốt mà nét tối thì đặt trên tấm giấy sáng; ảnh đặc mà mép gần trùng màu nền thì thêm viền mảnh */
  (function(){function lum(r,g,b){return (.2126*r+.7152*g+.0722*b)/255}
function soi(im){if(im._soi)return im._soi;if(!im.complete||!im.naturalWidth)return null;try{var c=d.createElement('canvas');c.width=c.height=24;var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,24,24);var D=x.getImageData(0,0,24,24).data,tr=0,L=0,k=0,eL=0,e=0;for(var j=0;j<24;j++)for(var i=0;i<24;i++){var q=(j*24+i)*4,l=lum(D[q],D[q+1],D[q+2]);if(D[q+3]<40)tr++;else{L+=l;k++}if((i<1||j<1||i>22||j>22)&&D[q+3]>200){eL+=l;e++}}return im._soi={trong:tr/576,sang:k?L/k:1,mep:e?eL/e:1}}catch(_){return im._soi={trong:0,sang:1,mep:1}}}
function anh(){var c=getComputedStyle(d.body).backgroundColor.match(/[\d.]+/g)||[255,255,255],nen=lum(+c[0],+c[1],+c[2]),toi=nen<.25;d.querySelectorAll('main img:not(.me)').forEach(function(im){var lam=function(){var s=soi(im);im.classList.toggle('im-tam',!!s&&toi&&s.trong>.12&&s.sang<.45);im.classList.toggle('im-vien',!!s&&toi&&s.trong<=.12&&Math.abs(s.mep-nen)<.22)};if(im.complete&&im.naturalWidth)lam();else im.addEventListener('load',lam,{once:true})})}
    anh();d.addEventListener('pal',anh)})();
  /* hiện tượng tự nhiên của từng bảng màu (bóng lá, ánh nước, sao, đom đóm, tuyết): ambient.js, nạp sau để không làm chậm trang */
  (function(){var me=d.querySelector('script[src*="main.js"]'),co=false;if(!me)return;function nap(){if(co||!d.documentElement.hasAttribute('data-pal'))return;co=true;var sc=d.createElement('script');sc.src=me.getAttribute('src').replace('main.js','ambient.js');sc.async=true;d.body.appendChild(sc)}nap();d.addEventListener('pal',nap)})();
  /* chất kính: khúc xạ ở mép (chỉ trình duyệt nhân Chromium hỗ trợ bộ lọc SVG cho backdrop-filter) và tông tự đổi theo nền phía sau topbar */
  (function(){var nav=d.querySelector('.nav');if(!nav)return;
    if(navigator.userAgentData&&matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var NS='http://www.w3.org/2000/svg',defs=d.createElementNS(NS,'svg'),cache={},n=0;defs.id='lens-defs';d.body.appendChild(defs);
      function map(W,H,R,E){var c=d.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d'),im=x.createImageData(W,H),D=im.data;
        function sdf(px,py){var qx=Math.abs(px-W/2)-(W/2-R),qy=Math.abs(py-H/2)-(H/2-R);return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-R}
        for(var j=0;j<H;j++)for(var i=0;i<W;i++){var k=(j*W+i)*4,s=-sdf(i+.5,j+.5),dx=0,dy=0;if(s<E){var t=1-Math.max(s,0)/E,q=t*t*t,gx=sdf(i+1.5,j+.5)-sdf(i-.5,j+.5),gy=sdf(i+.5,j+1.5)-sdf(i+.5,j-.5),l=Math.hypot(gx,gy)||1;dx=-gx/l*q;dy=-gy/l*q}D[k]=128+dx*127;D[k+1]=128+dy*127;D[k+2]=128;D[k+3]=255}
        x.putImageData(im,0,0);return c.toDataURL()}
      function lens(el){var W=Math.round(el.offsetWidth),H=Math.round(el.offsetHeight);if(W<4||H<4)return;var R=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,key=W+'x'+H+'r'+R;
        if(!cache[key]){var id='lens'+(n++),E=Math.min(14,H/3),f=d.createElementNS(NS,'filter');f.setAttribute('id',id);f.setAttribute('filterUnits','userSpaceOnUse');f.setAttribute('x','0');f.setAttribute('y','0');f.setAttribute('width',W);f.setAttribute('height',H);f.setAttribute('color-interpolation-filters','sRGB');
          var fi=d.createElementNS(NS,'feImage');fi.setAttribute('href',map(W,H,R,E));fi.setAttribute('x','0');fi.setAttribute('y','0');fi.setAttribute('width',W);fi.setAttribute('height',H);fi.setAttribute('preserveAspectRatio','none');fi.setAttribute('result','m');
          var dm=d.createElementNS(NS,'feDisplacementMap');dm.setAttribute('in','SourceGraphic');dm.setAttribute('in2','m');dm.setAttribute('scale',Math.min(30,H*.6));dm.setAttribute('xChannelSelector','R');dm.setAttribute('yChannelSelector','G');
          f.appendChild(fi);f.appendChild(dm);defs.appendChild(f);cache[key]=id}
        el.style.setProperty('--lens','url(#'+cache[key]+')')}
      function all(){d.querySelectorAll('.nav,.toc-panel,.toc-fly,.toc-lgpop').forEach(function(e){if(e.offsetParent!==null||e.classList.contains('nav'))lens(e)})}
      var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(all,200)});setTimeout(all,60);if(window.ResizeObserver){var rt2,ro=new ResizeObserver(function(es){clearTimeout(rt2);rt2=setTimeout(function(){es.forEach(function(e){lens(e.target)})},250)});d.querySelectorAll('.nav,.toc-panel').forEach(function(e){ro.observe(e)})}
      d.querySelectorAll('.pill,.toc-i,.toc-pp,.pill .pl').forEach(function(e){e.addEventListener('pointerenter',function(){setTimeout(all,30)},{passive:true});e.addEventListener('click',function(){setTimeout(all,30)})})}
  })();
  /* trang chủ: cụm ảnh cao đúng bằng cụm chữ (từ "Xin chào" đến nút hành trình), hai cụm tạo thành một khối chữ nhật; vành ngoài không tràn khỏi cột */
  (function(){var hl=d.querySelector('.hero-l'),pf=d.querySelector('.pfig');if(!hl||!pf)return;
    var im=pf.querySelector('img.me'),ob=pf.querySelector('.orbit');
    function vis(){var ty=0;try{ty=new DOMMatrix(getComputedStyle(pf).transform).m42}catch(_){}var t=im.getBoundingClientRect(),p=ob.offsetParent.getBoundingClientRect(),ot=p.top+ob.offsetTop;return [Math.min(t.top,ot)-ty,Math.max(t.bottom,ot+ob.offsetHeight)-ty]}
    function fit(){pf.style.position='relative';pf.style.top='0px';if(innerWidth<=820){pf.style.width='';return}var at=function(e){var y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y-scrollY},f0=hl.firstElementChild,l0=hl.lastElementChild,a={top:at(f0)},b={bottom:at(l0)+l0.offsetHeight+Math.round(Math.min(22,Math.max(10,(at(l0)+l0.offsetHeight-at(f0))*.03)))},h=b.bottom-a.top,col=pf.parentElement.getBoundingClientRect().width-hl.getBoundingClientRect().width-24;
      for(var k=0;k<2;k++){var w=pf.getBoundingClientRect().width,v=vis();pf.style.width=Math.round(Math.max(220,Math.min(w*h/(v[1]-v[0]),(col+16)*w/Math.max(w,ob.offsetWidth),520)))+'px'}
      var v2=vis();pf.style.top=Math.round((a.top+b.bottom)/2-(v2[0]+v2[1])/2)+'px'}
    fit();addEventListener('resize',fit);addEventListener('load',fit);d.addEventListener('pal',fit);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit)})();
  /* thanh tiến độ cuộn */
  var bar=d.createElement('div');bar.className='bar';d.body.appendChild(bar);
  function sc(){var m=d.documentElement.scrollHeight-innerHeight;bar.style.setProperty('--p',m>0?scrollY/m:0)}addEventListener('scroll',sc,{passive:true});sc();
  /* đèn rọi theo chuột */
  d.querySelectorAll('.spot').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})});
  /* ảnh nghiêng nhẹ theo chuột */
  var po=d.querySelector('.portrait');
  if(po&&matchMedia('(hover:hover)').matches){var tx=0,ty=0,cx=0,cy=0,run=false;function step(){cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;po.style.setProperty('--px',cx.toFixed(3));po.style.setProperty('--py',cy.toFixed(3));if(Math.abs(tx-cx)+Math.abs(ty-cy)>.002)requestAnimationFrame(step);else run=false}addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;if(!run){run=true;requestAnimationFrame(step)}},{passive:true})}
  /* dòng chữ gõ */
  var tw=d.querySelector('.typed');
  if(tw){var ws=JSON.parse(tw.getAttribute('data-words')),k=0,c=0,del=false;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){tw.textContent=ws[0]}else(function tick(){var w=ws[k];tw.textContent=w.slice(0,c);
      if(!del&&c<w.length){c++;setTimeout(tick,55)}else if(!del){del=true;setTimeout(tick,1900)}else if(c>0){c--;setTimeout(tick,24)}else{del=false;k=(k+1)%ws.length;setTimeout(tick,300)}})()}
  /* nút lên đầu trang: hiện khi qua trang đầu; ở trang hành trình chỉ hiện khi đã qua hết bản đồ */
  var tt=d.querySelector('.totop');
  if(tt){var jm=d.querySelector('.j3d');function tv(){var on=scrollY>innerHeight*.8;var ft=d.querySelector('.foot');if(on&&innerWidth<=820&&ft){on=ft.getBoundingClientRect().top<innerHeight-60}if(on&&jm){on=jm.getBoundingClientRect().bottom<innerHeight-120}tt.classList.toggle('show',on)}
    addEventListener('scroll',tv,{passive:true});addEventListener('resize',tv);tv();
    tt.addEventListener('click',function(){scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})})}
  /* xem ảnh lớn ở trang Dấu ấn */
  var lb=d.querySelector('.lb');
  if(lb){var li=lb.querySelector('img');function close(){lb.hidden=true;li.src=''}
    d.querySelectorAll('.hg-i').forEach(function(b){b.addEventListener('click',function(){li.src=b.getAttribute('data-full');lb.hidden=false;lb.querySelector('.lb-x').focus()})});
    lb.addEventListener('click',close);addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close()})}
  /* mở đúng câu chuyện khi đến từ link #id: cuộn lại sau khi ảnh và bố cục đã ổn định */
  if(location.hash&&d.querySelector('.hl-list')){var tg=d.getElementById(decodeURIComponent(location.hash.slice(1)));var H0=d.documentElement;
    if(tg){if('scrollRestoration' in history)history.scrollRestoration='manual';
      var go=function(){var y=0,e=tg;for(;e;e=e.offsetParent)y+=e.offsetTop;scrollTo({top:y-(parseFloat(getComputedStyle(tg).scrollMarginTop)||0),left:0,behavior:'instant'})},shown=false,show=function(){if(shown)return;shown=true;go();H0.classList.remove('rs');ready()};
      go();(d.fonts&&d.fonts.ready?d.fonts.ready:Promise.resolve()).then(function(){requestAnimationFrame(function(){go();requestAnimationFrame(show)})});setTimeout(show,600)}else{H0.classList.remove('rs');ready()}}
  /* nút quay lại: ghi vị trí cuộn của mỗi trang khi rời đi; bấm "Quay lại" thì mở lại trang trước và cuộn đúng chỗ cũ */
  var ss={get:function(k){try{return sessionStorage.getItem(k)}catch(_){return null}},set:function(k,v){try{sessionStorage.setItem(k,v)}catch(_){}},del:function(k){try{sessionStorage.removeItem(k)}catch(_){}}};
  addEventListener('pagehide',function(){ss.set('pos:'+location.pathname,String(scrollY))});
  d.querySelectorAll('a[href]:not(.js-back)').forEach(function(a){a.addEventListener('click',function(){ss.set('pos:'+location.pathname,String(scrollY));ss.set('prev',location.pathname);try{var u=new URL(a.href,location.href);if(u.origin===location.origin&&u.pathname!==location.pathname)ss.set('from:'+u.pathname,location.pathname)}catch(_){}})});
  d.querySelectorAll('.js-back').forEach(function(a){a.addEventListener('click',function(e){
    var r=ss.get('prev')||'',t=null;try{if(!r&&d.referrer&&new URL(d.referrer).origin===location.origin)r=new URL(d.referrer).pathname;if(r&&r!==location.pathname)t=new URL(r,location.href)}catch(_){}
    if(!t)return; e.preventDefault(); if(history.length>1&&!location.hash&&ss.get('from:'+location.pathname)===t.pathname){history.back();return} ss.set('restore',t.pathname); location.href=t.origin+t.pathname+t.search})});
  var want=ss.get('restore');
  if(want&&want===location.pathname){ss.del('restore');var y=+ss.get('pos:'+location.pathname)||0;
    if('scrollRestoration' in history)history.scrollRestoration='manual';
    d.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')});
    var done=false,go=function(){scrollTo({top:y,left:0,behavior:'instant'})},show=function(){if(done)return;done=true;go();H.classList.remove('rs');ready()};
    var stable=0,last=-1,chk=function(){go();if(Math.abs(scrollY-y)<2){if(++stable>1){show();return}}else stable=0;requestAnimationFrame(chk)};
    requestAnimationFrame(chk);setTimeout(show,700);
    var moved=false;addEventListener('wheel',function(){moved=true},{passive:true,once:true});addEventListener('touchstart',function(){moved=true},{passive:true,once:true});
    addEventListener('load',function(){if(!moved)go()})}
});

/* email ghép lại khi trang chạy (bot gom địa chỉ không đọc được) + hạn chế lưu ảnh */
(function(){
  function fix(){document.querySelectorAll('[data-m]').forEach(function(el){var m=el.getAttribute('data-m').split('').reverse().join('');
    if(el.tagName==='A'){el.href='mailto:'+m}else{el.textContent=m}});}
  if(document.readyState!=='loading')fix();else document.addEventListener('DOMContentLoaded',fix);
  document.addEventListener('contextmenu',function(e){var t=e.target;if(!t||!t.closest)return;if(t.closest('img,picture,canvas,svg,figure,video')||getComputedStyle(t).backgroundImage!=='none'||(t.querySelector&&t.querySelector(':scope > img')))e.preventDefault()},true);
  document.addEventListener('dragstart',function(e){var t=e.target;if(t&&t.closest&&t.closest('img,a,canvas'))e.preventDefault()});
})();

/* bước vào tranh (25/12/2026): bấm một ảnh dự án thì chính bức ảnh đó phóng ra kín màn hình rồi mở sang trang dự án; bấm quay lại thì khung tranh thu về đúng chỗ cũ trong danh sách.
   Dùng chuyển cảnh giữa hai trang có sẵn của trình duyệt (khai báo ở đầu mỗi trang và cuối style.css); trình duyệt chưa có thì mở trang như thường. */
(function(){
  if(!('onpagereveal' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var KV=/\/(work|cong-viec|publications|cong-bo)\/[^\/]+\.html$/,d=document,gan=null;
  function nho(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(_){}return null}
  function duong(u){try{return new URL(u,location.href).pathname}catch(_){return ''}}
  function trong(e){if(!e)return false;var r=e.getBoundingClientRect();return r.width>40&&r.bottom>90&&r.top<innerHeight-20}
  function anh(p){return [].slice.call(d.querySelectorAll('main a[href] img')).filter(function(x){return duong(x.closest('a').href)===p&&trong(x)})[0]} /* ảnh của cùng dự án đang hiện trên màn hình */
  function ten(e){if(gan)gan.style.viewTransitionName='';gan=e;if(e)e.style.viewTransitionName='bia'}
  addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button||!e.target.closest)return;var a=e.target.closest('main a[href]');if(!a||a.origin!==location.origin||a.classList.contains('js-back')||a.closest('.j3d-card'))return;
    var p=duong(a.href),im=a.querySelector('img')||anh(p);if(p===location.pathname||!KV.test(p)||!trong(im))return;ten(im);nho('ra:'+p,'1')},true);
  addEventListener('pagereveal',function(e){var vt=e.viewTransition;ten(null);if(!vt)return;
    var ac=window.navigation&&navigation.activation,fr=ac&&ac.from&&ac.from.url?duong(ac.from.url):'';if(!KV.test(fr)||fr===location.pathname||!nho('ra:'+fr))return;nho('ra:'+fr,null);
    var im=anh(fr);if(!im)return;ten(im);if(vt.types)vt.types.add('ra');
    var het=function(){ten(null)};vt.finished.then(het,het)});
})();
/* Tên cho trình đọc màn hình: ảnh trong album, nút mục lục, các thanh liên kết */
(function(){
  var d=document,vi=d.documentElement.lang==='vi',n=function(q,t){d.querySelectorAll(q).forEach(function(e){e.setAttribute('aria-label',t)})};
  d.querySelectorAll('.hgm').forEach(function(m){
    var s=m.closest('section,[id]'),h=s&&s.querySelector('h2,h3'),t=h?h.textContent.trim():'',b=m.querySelectorAll('.hg-i');
    b.forEach(function(e,i){e.setAttribute('aria-label',(vi?'Xem ảnh lớn ':'View full-size photo ')+(i+1)+'/'+b.length+(t?': '+t:''))})});
  d.querySelectorAll('.toc .pill').forEach(function(e){e.removeAttribute('aria-label');e.setAttribute('aria-description',vi?'Mục lục':'Menu')});
  n('nav.kl',vi?'Liên kết nhanh':'Quick links');n('nav.fl',vi?'Liên kết cuối trang':'Footer links');n('nav.mx-links',vi?'Hồ sơ':'Profiles');n('nav.pj-btns',vi?'Tài liệu của công trình':'Publication links');
})();
