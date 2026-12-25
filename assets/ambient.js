/* ===== Hiện tượng tự nhiên của từng bảng màu =====
   Nguyên tắc: giao diện đứng yên, chỉ có một hiện tượng thật, thưa và chậm, chạm vào chính các phần có sẵn trên trang. Không vẽ hình minh hoạ hay biểu tượng.
   forest  bóng cành lá đổ lên trang, đung đưa theo gió
   reef    ánh nước lay động; rê chuột làm nước gợn
   navy    sao thưa; rê chuột thì sinh vật phù du phát sáng rồi tắt dần
   dusk    đom đóm bay chậm, thỉnh thoảng đậu lên mép nút và thẻ
   noel    tuyết rơi thưa, đọng dần trên nút và thẻ; chạm vào thì tuyết rơi xuống
   Cỏ bốn lá (giao diện gốc) không có gì ở đây. Tắt hẳn khi người xem bật "giảm chuyển động", khi in, khi thẻ trình duyệt bị ẩn. */
(function(){
  var d=document,H=d.documentElement,it=matchMedia('(prefers-reduced-motion: reduce)').matches,now=null;
  var R=function(a,b){return a+Math.random()*(b-a)},kep=function(v,a,b){return v<a?a:v>b?b:v},em=function(t){return t*t*(3-2*t)};
  function lop(ten,ti){var c=d.createElement('canvas');c.className='kt '+ten;c.setAttribute('aria-hidden','true');
    c.co=function(){c.width=Math.round(innerWidth*ti);c.height=Math.round(innerHeight*ti)};c.co();d.body.appendChild(c);requestAnimationFrame(function(){requestAnimationFrame(function(){c.classList.add('len')})});return c}
  /* những mép có thật để tuyết đọng và đom đóm đậu */
  var MEP='.jbtn,.kbar,.rc,.pc,.mc,.rf,.shead-more,.btn.pri,.pj-b,.wl-img,.mx-ph,.ab-ri li,.x-cover,.pv-im';
  /* vùng có chữ đang thấy trên màn hình: hạt sáng đi qua thì mờ hẳn, để không trông như dấu của chữ */
  function vungChu(){var o=[],t=0;return function(x,y,now){if(now-t>.35||now<t){t=now;o=[];d.querySelectorAll('main h1,main h2,main h3,main p,main li,.hello,.role,.typed,.bio-more,.hslogan,.kbar,.nav').forEach(function(e){var r=e.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight&&r.width>20)o.push(r)})}
    for(var i=0;i<o.length;i++){var r=o[i];if(x>r.left-8&&x<r.right+8&&y>r.top-6&&y<r.bottom+6)return true}return false}}
  function vong(ve,nhip){var id=0,t0=0,chay=true;function b(t){if(!chay)return;id=requestAnimationFrame(b);if(t-t0<nhip-2)return;var dt=Math.min(.05,(t-t0)/1000);t0=t;ve(t/1000,dt)}
    function an(){if(d.hidden){cancelAnimationFrame(id)}else{t0=performance.now();cancelAnimationFrame(id);id=requestAnimationFrame(b)}}
    d.addEventListener('visibilitychange',an);id=requestAnimationFrame(b);return function(){chay=false;cancelAnimationFrame(id);d.removeEventListener('visibilitychange',an)}}
  function nghe(el,ev,f,o){el.addEventListener(ev,f,o);return function(){el.removeEventListener(ev,f,o)}}

  /* ---------- Rừng ban mai: bóng cành lá ---------- */
  function forest(){
    var ti=.5,c=lop('bong',ti),x=c.getContext('2d'),L=[];
    function canh(W,n,la,mo,dam){ /* một tán lá mờ, vẽ một lần rồi chỉ xoay nhẹ */
      var k=d.createElement('canvas');k.width=k.height=W;var g=k.getContext('2d');g.filter='blur('+mo+'px)';g.fillStyle=g.strokeStyle='rgba(38,58,34,'+dam+')';g.lineCap='round';
      for(var i=0;i<n;i++){var gx=W*R(.35,1.02),gy=-W*.04,a=Math.PI*R(.56,.84),px=gx,py=gy,dai=W*R(.55,.95),buoc=la*.62,cong=R(-.009,.012);
        for(var s=0;s<dai;s+=buoc){var nx=px+Math.cos(a)*buoc,ny=py+Math.sin(a)*buoc,con=1-s/dai;g.lineWidth=Math.max(.8,la*.09*con);g.beginPath();g.moveTo(px,py);g.lineTo(nx,ny);g.stroke();px=nx;py=ny;a+=cong+R(-.03,.03);
          if(s>dai*.12)for(var q=-1;q<2;q+=2){if(Math.random()<.16)continue;var l=la*(.55+.6*Math.sin(Math.PI*Math.min(1,s/dai+.12)))*R(.8,1.12),b=a+q*R(.62,.95);
            g.save();g.translate(px,py);g.rotate(b);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.42,-l*.23,l,0);g.quadraticCurveTo(l*.42,l*.23,0,0);g.fill();g.restore()}}}
      g.filter='none';g.globalCompositeOperation='destination-in';var q=g.createRadialGradient(W,0,W*.25,W,0,W*1.02);q.addColorStop(0,'#000');q.addColorStop(.55,'rgba(0,0,0,.72)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,W); /* tan dần, không thấy mép */
      return k}
    function dung(){c.co();var W=Math.round(Math.min(1500,innerWidth<700?innerWidth*1.12:Math.max(innerWidth*.86,innerHeight*.95))*ti);L=[{k:canh(W,5,W*.15,W*.017,.5),b:.02,v:.23,p:1.3},{k:canh(W,4,W*.105,W*.0075,.62),b:.032,v:.31,p:0}]}
    dung();var gio=0,cx=0;
    var bo=[nghe(window,'resize',function(){clearTimeout(cx);cx=setTimeout(dung,250)}),nghe(window,'pointermove',function(e){gio=kep(gio+Math.abs(e.movementX||0)*.0006,0,1)},{passive:true})];
    function ve(t){gio*=.985;x.clearRect(0,0,c.width,c.height);var w=.62+.38*Math.sin(t*.11)+gio*.7;
      L.forEach(function(l){var W=l.k.width,g=l.b*w*(Math.sin(t*l.v*1.7+l.p)+.45*Math.sin(t*l.v*3.9+l.p*2));x.save();x.translate(c.width+W*.02,-W*.02);x.rotate(g);x.transform(1,g*.5,g*.35,1,0,0);x.globalAlpha=.38;x.drawImage(l.k,-W,0);x.restore()})}
    ve(8);return [c,it?null:vong(ve,33),bo]}

  /* ---------- Rạn san hô: ánh nước ---------- */
  function reef(){
    var c=lop('sau',.5),g=c.getContext('webgl',{premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!g)return [c,null,[]];
    var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',fs='precision highp float;uniform vec2 r;uniform float t,s;uniform vec4 g[4];'+
      'float ca(vec2 p,float T){vec2 i=p;float c=1.;for(int n=0;n<4;n++){float a=T*(1.-3.5/float(n+1));i=p+vec2(cos(a-i.x)+sin(a+i.y),sin(a-i.y)+cos(a+i.x));c+=1./length(vec2(p.x/(sin(i.x+a)/.005),p.y/(cos(i.y+a)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}'+
      'void main(){vec2 f=gl_FragCoord.xy/r.y;vec2 q=f;float v=0.;for(int k=0;k<4;k++){vec2 e=f-g[k].xy;float l=length(e),R=g[k].z*.34,h=exp(-pow((l-R)*22.,2.))*g[k].w;q+=normalize(e+1e-4)*h*.018;v+=h;}'+
      'float y=gl_FragCoord.y/r.y;vec2 p=mod(vec2(q.x,q.y*(1.25+.35*y))*5.2+vec2(0.,s),6.28318)-250.;float a=min(ca(p,t),1.);'+
      'float m=smoothstep(.02,.95,y);float o=min(a*1.25,1.)*m*.8+v*.16*m;gl_FragColor=vec4(vec3(1.)*o,o);}';
    function sh(k,s){var o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);return o}
    var P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,vs));g.attachShader(P,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return [c,null,[]];
    g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0);
    var U=function(n){return g.getUniformLocation(P,n)},ur=U('r'),ut=U('t'),us=U('s'),ug=U('g'),G=[],lx=0,ly=0;
    function gon(e){if(Math.hypot(e.clientX-lx,e.clientY-ly)<150)return;lx=e.clientX;ly=e.clientY;G.unshift({x:lx/innerHeight,y:1-ly/innerHeight,t:0});G.length=Math.min(4,G.length)}
    var bo=[nghe(window,'resize',c.co),nghe(window,'pointermove',gon,{passive:true}),nghe(window,'pointerdown',function(e){lx=-999;gon(e)},{passive:true})];
    function ve(t,dt){g.viewport(0,0,c.width,c.height);var a=new Float32Array(16);for(var i=0;i<4;i++){var o=G[i];if(o){o.t+=dt||0;a.set([o.x,o.y,o.t,Math.max(0,1-o.t/2.2)*Math.min(1,o.t*5)],i*4)}}
      g.uniform2f(ur,c.width,c.height);g.uniform1f(ut,t*.2%600+20);g.uniform1f(us,-scrollY/innerHeight*1.6);g.uniform4fv(ug,a);g.drawArrays(g.TRIANGLES,0,3)}
    ve(10);return [c,it?null:vong(ve,33),bo,function(){var e=g.getExtension('WEBGL_lose_context');e&&e.loseContext()}]}

  /* ---------- Biển đêm: sao và phát quang ---------- */
  function navy(){
    var dp=Math.min(2,devicePixelRatio||1),c=lop('sau',dp),x=c.getContext('2d'),S=[],B=[],lx=null,ly=0,chu=vungChu();
    function dung(){c.co();S=[];var n=Math.round(kep(innerWidth*innerHeight/12000,30,130));for(var i=0;i<n;i++){var m=Math.pow(Math.random(),3);S.push({x:Math.random(),y:Math.random(),r:.55+m*1.0,a:.3+m*.6,v:R(.25,.8),p:R(0,6.3),n:Math.random()<.3?.6:.12,z:.02+m*.05,am:Math.random()<.25})}}
    dung();
    function bui(X,Y,n,q){for(var i=0;i<n;i++)B.push({x:X+R(-9,9),y:Y+R(-9,9),vx:R(-7,7)+q.x*.10,vy:R(-7,7)+q.y*.10,t:0,l:R(1.1,2.6),r:R(.5,1.5)});if(B.length>150)B.splice(0,B.length-150)}
    var bo=[nghe(window,'resize',dung),nghe(window,'pointermove',function(e){if(lx!==null){var a=e.clientX-lx,b=e.clientY-ly,s=Math.hypot(a,b);if(s<14)return;bui(e.clientX,e.clientY,Math.min(4,1+s/26|0),{x:a,y:b})}lx=e.clientX;ly=e.clientY},{passive:true})];
    function ve(t,dt){dt=dt||0;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,innerWidth,innerHeight);var W=innerWidth,Q=innerHeight;
      S.forEach(function(s){var y=((s.y*Q-scrollY*s.z)%Q+Q)%Q,a=(chu(s.x*W,y,t)?.22:1)*s.a*(1-s.n+s.n*(.5+.5*Math.sin(t*s.v+s.p)))*(1-.45*y/Q);x.fillStyle=(s.am?'rgba(255,232,196,':'rgba(224,234,255,')+a+')';x.beginPath();x.arc(s.x*W,y,s.r,0,6.3);x.fill()});
      for(var i=B.length;i--;){var b=B[i];b.t+=dt;if(b.t>b.l){B.splice(i,1);continue}b.vx*=.97;b.vy*=.97;b.x+=b.vx*dt;b.y+=b.vy*dt;var u=b.t/b.l,a=Math.min(1,u*7)*Math.pow(1-u,1.6);
        var g=x.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r*6);g.addColorStop(0,'rgba(120,226,232,'+.5*a+')');g.addColorStop(1,'rgba(90,190,220,0)');x.fillStyle=g;x.beginPath();x.arc(b.x,b.y,b.r*6,0,6.3);x.fill();x.fillStyle='rgba(214,252,250,'+.85*a+')';x.beginPath();x.arc(b.x,b.y,b.r*.75,0,6.3);x.fill()}}
    ve(3);return [c,it?null:vong(ve,33),bo]}

  /* ---------- Rừng đêm: đom đóm ---------- */
  function dusk(){
    var dp=Math.min(1.5,devicePixelRatio||1),c=lop('truoc',dp),x=c.getContext('2d'),F=[],n=innerWidth<700?5:9;
    var k=d.createElement('canvas');k.width=k.height=64;var g=k.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(250,255,206,1)');q.addColorStop(.07,'rgba(240,250,160,.95)');q.addColorStop(.2,'rgba(206,224,110,.32)');q.addColorStop(.5,'rgba(170,200,90,.08)');q.addColorStop(1,'rgba(150,190,80,0)');g.fillStyle=q;g.fillRect(0,0,64,64);
    for(var i=0;i<n;i++)F.push({x:R(0,innerWidth),y:R(innerHeight*.15,innerHeight*.95),a:R(0,6.3),v:R(12,24),p:R(0,7),c:R(4.5,8),s:R(26,44),nghi:0,dich:null,cho:R(4,24)});
    function tim(f){var ds=[].filter.call(d.querySelectorAll(MEP),function(e){var r=e.getBoundingClientRect();return r.top>90&&r.top<innerHeight-60&&r.width>90});if(!ds.length)return null;var e=ds[Math.random()*ds.length|0];return {e:e,u:R(.12,.88)}}
    var bo=[nghe(window,'resize',c.co),nghe(window,'pointermove',function(e){F.forEach(function(f){var a=f.x-e.clientX,b=f.y-e.clientY,l=Math.hypot(a,b);if(l<90){f.dich=null;f.nghi=0;f.cho=R(8,20);f.a=Math.atan2(b,a);f.v=70}})},{passive:true})];
    function ve(t,dt){dt=dt||0;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,innerWidth,innerHeight);x.globalCompositeOperation='lighter';
      F.forEach(function(f){f.v+=((f.nghi>0?0:17)-f.v)*dt*1.2;f.cho-=dt;if(!f.dich&&f.cho<0)f.dich=tim(f)||(f.cho=6,null);
        if(f.dich){var r=f.dich.e.getBoundingClientRect(),X=r.left+r.width*f.dich.u,Y=r.top-1,l=Math.hypot(X-f.x,Y-f.y);
          if(r.top<60||r.top>innerHeight||!r.width){f.dich=null;f.cho=R(5,14);f.nghi=0}
          else if(l<3||f.nghi>0){f.x=X;f.y=Y;f.nghi+=dt;if(f.nghi>9){f.dich=null;f.nghi=0;f.a=-Math.PI/2+R(-.8,.8);f.v=30;f.cho=R(10,30)}}
          else{var h=Math.atan2(Y-f.y,X-f.x),e=Math.atan2(Math.sin(h-f.a),Math.cos(h-f.a));f.a+=e*dt*(l<120?4:1.1);var v=Math.min(26,8+l*.3);f.x+=Math.cos(f.a)*v*dt;f.y+=Math.sin(f.a)*v*dt;if(l<14){f.x+=(X-f.x)*dt*3;f.y+=(Y-f.y)*dt*3}}}
        else{f.a+=(Math.sin(t*.7+f.p*3)+Math.sin(t*1.9+f.p))*.75*dt;f.x+=Math.cos(f.a)*f.v*dt;f.y+=(Math.sin(f.a)*f.v*.75+Math.sin(t*1.4+f.p)*4)*dt;if(f.x<-20)f.x=innerWidth+20;if(f.x>innerWidth+20)f.x=-20;if(f.y<70)f.a=Math.PI/2;if(f.y>innerHeight+10)f.a=-Math.PI/2}
        var u=((t+f.p)%f.c)/f.c,s=u<.16?em(u/.16):u<.6?Math.pow(1-(u-.16)/.44,1.7):0;s=.05+.95*s;x.globalAlpha=s;var z=f.s*(.75+.35*s);x.drawImage(k,f.x-z/2,f.y-z/2,z,z)});
      x.globalAlpha=1;x.globalCompositeOperation='source-over'}
    ve(3);return [c,it?null:vong(ve,33),bo]}

  /* ---------- Giáng sinh: tuyết đọng ---------- */
  function noel(){
    var dp=Math.min(2,devicePixelRatio||1),c=lop('sau',dp),x=c.getContext('2d'),truoc=lop('truoc',dp),y=truoc.getContext('2d'),F=[],M=[],V=[],co=false,chu=vungChu(),hop=d.createElement('div'),TB=0;hop.className='kt-dong';hop.setAttribute('aria-hidden','true');d.body.appendChild(hop);
    var n=Math.round(kep(innerWidth/22,20,64));
    function bong(f,dau){f.z=Math.pow(Math.random(),1.8);f.r=.55+f.z*1.55;f.v=13+f.z*30;f.x=R(-40,innerWidth+40);f.y=dau?R(0,innerHeight):-6;f.p=R(0,6.3);f.w=R(.35,.9);f.a=.28+f.z*.55;return f}
    for(var i=0;i<n;i++)F.push(bong({},true));
    /* mỗi mép là một dải tuyết riêng nằm cùng trang nên cuộn không lệch; mặt tuyết gồ nhẹ, mỏng dần về hai góc bo */
    function mep(e){var r=e.getBoundingClientRect();if(r.width<90||r.height<30)return null;var k=d.createElement('canvas');hop.appendChild(k);var m={e:e,k:k,h:R(0,.5),max:kep(r.width/70,3.2,7.5)*R(.85,1.1),rn:R(0,99),ve:-1};
      m.bo=nghe(e,'pointerenter',function(){roi(m)});dat(m);return m}
    function dat(m){var r=m.e.getBoundingClientRect(),W=Math.round(r.width),b=parseFloat(getComputedStyle(m.e).borderTopLeftRadius)||0;m.W=W;m.X=r.left+scrollX;m.Y=r.top+scrollY;m.b=Math.min(b,r.height/2,W/2);m.H=14+Math.ceil(Math.min(m.b,26));
      m.k.width=W*dp;m.k.height=m.H*dp;m.k.style.cssText='width:'+W+'px;height:'+m.H+'px;left:'+(r.left+scrollX)+'px;top:'+(r.top+scrollY-12)+'px';m.ve=-1}
    function cao(m,X){var u=m.rn; /* gồ ghề cố định theo từng mép */
      return .72+.17*Math.sin(X*.021+u)+.11*Math.sin(X*.057+u*2.3)+.06*Math.sin(X*.13+u*1.7)}
    function mat(m,X){var b=m.b,i=X<b?b-X:X>m.W-b?X-(m.W-b):0;return i?b-Math.sqrt(Math.max(0,b*b-i*i)):0}
    function veMep(m){if(Math.abs(m.h-m.ve)<.05)return;m.ve=m.h;var g=m.k.getContext('2d'),W=m.W,h=m.h*m.max,tr=Math.max(3,m.b*.30);g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W,m.H);if(h<.25)return;
      var day=function(X){return 12+mat(m,X)},T=function(X){var u=kep((X-tr)/(18+m.b*.5),0,1),v=kep((W-tr-X)/(18+m.b*.5),0,1);return h*cao(m,X)*em(u)*em(v)};
      g.beginPath();for(var X=tr;X<=W-tr;X+=3){var y=day(X)-T(X);X===tr?g.moveTo(X,y):g.lineTo(X,y)}for(X=W-tr;X>=tr;X-=3)g.lineTo(X,day(X)+Math.min(1.3,T(X)*.35));g.closePath();
      var q=g.createLinearGradient(0,12-h,0,13);q.addColorStop(0,'#FFFFFF');q.addColorStop(1,'#D5E2E6');g.fillStyle=q;g.shadowColor='rgba(0,0,0,.28)';g.shadowBlur=3*dp;g.shadowOffsetY=1*dp;g.fill();g.shadowColor='transparent'}
    function roi(m){if(m.h<.15)return;var r=m.e.getBoundingClientRect(),s=Math.round(kep(r.width/9,10,70)*m.h);for(var i=0;i<s;i++){var X=R(m.b*.5,r.width-m.b*.5);V.push({x:r.left+X,y:r.top+mat(m,X)-R(0,m.h*m.max),vx:R(-9,9),vy:R(-8,18),r:R(.6,2),t:0,l:R(.7,1.5)})}m.h*=.12;veMep(m)}
    function gom(){M.forEach(function(m){m.bo();m.k.remove()});M=[].map.call(d.querySelectorAll(MEP),mep).filter(Boolean)}
    gom();var hen=0,lai=function(){clearTimeout(hen);hen=setTimeout(function(){M.forEach(dat);M.forEach(veMep)},180)},ro=window.ResizeObserver?new ResizeObserver(lai):null;ro&&ro.observe(d.body);
    var bo=[nghe(window,'resize',function(){c.co();truoc.co();lai()}),nghe(window,'load',lai),function(){ro&&ro.disconnect();M.forEach(function(m){m.bo()});hop.remove();truoc.remove()}],dem=0;
    M.forEach(function(m){if(it)m.h=.8;veMep(m)});
    function ve(t,dt){dt=dt||0;TB+=dt;var W=innerWidth,Q=innerHeight,gio=7*Math.sin(t*.13)+4*Math.sin(t*.37);x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,Q);
      F.forEach(function(f){f.y+=f.v*dt;f.x+=(gio*(.4+f.z)+Math.sin(t*f.w+f.p)*7)*dt;if(f.y>Q+8||f.x<-60||f.x>W+60)bong(f);var dich=chu(f.x,f.y,t)?.12:1;f.m=f.m===undefined?dich:f.m+(dich-f.m)*Math.min(1,dt*5);x.fillStyle='rgba(255,255,255,'+f.a*f.m+')';x.beginPath();x.arc(f.x,f.y,f.r,0,6.3);x.fill()});
      if(V.length||co){co=V.length>0;y.setTransform(dp,0,0,dp,0,0);y.clearRect(0,0,W,Q)} /* lớp trước chữ chỉ dùng lúc tuyết trên nút bị rũ xuống */
      for(var i=V.length;i--;){var v=V[i];v.t+=dt;if(v.t>v.l){V.splice(i,1);continue}v.vy+=190*dt;v.x+=v.vx*dt;v.y+=v.vy*dt;y.fillStyle='rgba(255,255,255,'+.85*(1-v.t/v.l)+')';y.beginPath();y.arc(v.x,v.y,v.r,0,6.3);y.fill()}
      dem+=dt;if(dem>.4){M.forEach(function(m){var r=m.e.getBoundingClientRect();if(Math.abs(r.left+scrollX-m.X)>1||Math.abs(r.width-m.W)>1||(Math.abs(r.top+scrollY-m.Y)>1&&!m.e.matches(':hover')))dat(m);m.h=Math.min(1,m.h+(1-m.h)*dem/26+dem/200);veMep(m)});dem=0}}
    ve(3);return [c,it?null:vong(ve,33),bo]}

  var CO={forest:forest,reef:reef,navy:navy,dusk:dusk,noel:noel};
  function doi(){if(now){var o=now;now=null;o[1]&&o[1]();o[2].forEach(function(f){f()});o[3]&&o[3]();o[0].remove()}
    var v=H.getAttribute('data-pal');if(CO[v]&&!d.querySelector('.j3d[data-j3d="full"]'))now=CO[v]()}
  doi();d.addEventListener('pal',doi);
})();
