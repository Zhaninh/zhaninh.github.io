/* ===== Hiện tượng tự nhiên của từng bảng màu =====
   Nguyên tắc: giao diện đứng yên, chỉ có một hiện tượng thật, chạm vào chính các phần có sẵn trên trang và đáp lại tay người xem. Không vẽ hình minh hoạ hay biểu tượng.
   forest  nắng sớm xuyên qua sương; rê chuột thì sương tan ra quanh đó
   reef    ánh nước; càng cuộn xuống nước càng sâu, chân trang là đáy biển
   navy    sao thưa ở trên; rê chuột thì mặt nước gợn và phát sáng theo vệt, như biển có sinh vật phù du
   dusk    đom đóm; để yên chuột thì chúng tìm tới và nháy cùng nhịp, bấm chuột thì một đợt sáng lan ra
   noel    ngoài lạnh: tuyết rơi, đọng trên nút và thẻ, băng mọc ở mép màn hình; trong ấm: con trỏ là ngọn nến, tới đâu băng tuyết tan tới đó
   tet     cánh đào rơi và đậu trên mép thẻ, rê chuột thì gió cuốn lên; nét vàng trên trang bắt sáng theo con trỏ như vàng thếp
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

  /* một mặt vẽ WebGL phủ màn hình, dùng cho nắng sương và ánh nước */
  function kinh(c,fs,ten){var g=c.getContext('webgl',{premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!g)return null;
    function sh(k,s){var o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);return o}
    var P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,'precision highp float;'+fs));g.bindAttribLocation(P,0,'p');g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;
    g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    var u={};ten.split(',').forEach(function(n){u[n]=g.getUniformLocation(P,n)});return {g:g,u:u,ve:function(){g.viewport(0,0,c.width,c.height);g.uniform2f(u.r,c.width,c.height);g.drawArrays(g.TRIANGLES,0,3)},bo:function(){var e=g.getExtension('WEBGL_lose_context');e&&e.loseContext()}}}

  /* ---------- Rừng ban mai: nắng xuyên sương ---------- */
  function forest(){
    var c=lop('sau',innerWidth<700?.5:.6),k=kinh(c,'uniform vec2 r;uniform float t,s;uniform vec3 m;'+
      'float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}'+
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
      'float b(vec2 p){return n(p)*.55+n(p*2.1+3.7)*.3+n(p*4.3+9.1)*.15;}'+
      'void main(){vec2 f=gl_FragCoord.xy/r.y;float w=r.x/r.y;vec2 o=vec2(w*.86+.12,1.42),d=f-o;float a=atan(d.x,-d.y),l=length(d);'+
        'float tia=smoothstep(.42,.86,n(vec2(a*7.+t*.021,t*.03)))*.75+smoothstep(.5,.95,n(vec2(a*19.-t*.034,4.+t*.05)))*.4;tia*=smoothstep(2.3,.35,l)*smoothstep(-1.25,-.5,a)*smoothstep(.75,.2,a);'+
        'vec2 q=vec2(f.x+t*.012,f.y-s*.35);float su=smoothstep(.34,.8,b(q*vec2(1.5,2.6)+vec2(0,t*.01)));float g=exp(-dot(f-m.xy,f-m.xy)*9.)*m.z;su*=1.-.92*g;'+
        'float bui=0.;for(int i=0;i<2;i++){float z=i==0?15.:27.;vec2 e=vec2(f.x+t*(.006+.004*float(i))+g*.02,f.y-s*(.55+.25*float(i))+t*.009)*z,ci=floor(e);vec2 v=fract(e)-.5-(vec2(h(ci),h(ci+7.3))-.5)*.7;float x=h(ci+2.1);bui+=step(.72,x)*smoothstep(.085,.0,length(v))*(.5+.5*sin(t*(.5+x)+x*40.));}'+
        'vec3 nang=vec3(1.,.965,.84);float an=tia*.8,as=su*.5,ab=min(1.,bui*(.12+tia*1.5));float al=1.-(1.-an)*(1.-as)*(1.-ab);vec3 mau=(nang*an+vec3(1.)*as+vec3(1.,.93,.7)*ab)/max(an+as+ab,1e-4);gl_FragColor=vec4(mau*al,al);}','r,t,s,m');
    if(!k)return [c,null,[]];var M={x:.5,y:.5,z:0,X:.5,Y:.5,Z:0},cho=0;
    var bo=[nghe(window,'resize',c.co),nghe(window,'pointermove',function(e){M.X=e.clientX/innerHeight;M.Y=1-e.clientY/innerHeight;if(M.z<.02){M.x=M.X;M.y=M.Y}M.Z=1;cho=0},{passive:true})];
    function ve(t,dt){dt=dt||0;cho+=dt;if(cho>2.5)M.Z=0;var v=1-Math.exp(-dt*3.2);M.x+=(M.X-M.x)*v;M.y+=(M.Y-M.y)*v;M.z+=(M.Z-M.z)*(1-Math.exp(-dt*(M.Z?1.8:.35)));k.g.uniform1f(k.u.t,t%4000);k.g.uniform1f(k.u.s,-scrollY/innerHeight);k.g.uniform3f(k.u.m,M.x,M.y,M.z);k.ve()}
    ve(40);return [c,it?null:vong(ve,33),bo,k.bo]}

  /* ---------- Rạn san hô: ánh nước, càng xuống càng sâu ---------- */
  function reef(){
    var c=lop('sau',.5),k=kinh(c,'uniform vec2 r;uniform float t,s,d,y0;uniform vec4 g[4];'+
      'float ca(vec2 p,float T){vec2 i=p;float c=1.;for(int n=0;n<4;n++){float a=T*(1.-3.5/float(n+1));i=p+vec2(cos(a-i.x)+sin(a+i.y),sin(a-i.y)+cos(a+i.x));c+=1./length(vec2(p.x/(sin(i.x+a)/.005),p.y/(cos(i.y+a)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}'+
      'void main(){vec2 f=gl_FragCoord.xy/r.y;vec2 q=f;float v=0.;for(int k=0;k<4;k++){vec2 e=f-g[k].xy;float l=length(e),R=g[k].z*.34,h=exp(-pow((l-R)*22.,2.))*g[k].w;q+=normalize(e+1e-4)*h*.018;v+=h;}'+
      'vec2 p=mod(vec2(q.x,q.y*(1.25+.35*f.y))*(5.2-d*1.1)+vec2(0.,s),6.28318)-250.;float a=min(ca(p,t),1.);'+
      /* d: đã xuống bao sâu (0 mặt nước, 1 cuối trang). Nước đậm dần nên ánh sáng càng xuống càng hiện rõ */
      'float dd=clamp(d+(1.-f.y)*.10,0.,1.);float an=.10+.48*smoothstep(0.,1.,dd);vec3 nuoc=mix(vec3(.62,.86,.89),vec3(.44,.75,.80),dd);'+
      'float o=min(a*1.25,1.)*mix(.62,.86,dd)+v*.16;vec3 m=nuoc*an*(1.-o)+vec3(o);float al=an+o*(1.-an);'+
      'float day=smoothstep(y0+.05,y0-.10,f.y);vec3 sd=mix(vec3(.047,.243,.294),vec3(.020,.120,.157),clamp((y0-f.y)*1.5,0.,1.))+vec3(.22,.55,.58)*(min(a,1.)*.42+v*.25)*clamp(1.-(y0-f.y)*1.35,.18,1.);'+
      'gl_FragColor=mix(vec4(m,al),vec4(sd,1.),day);}','r,t,s,d,y0,g');if(!k)return [c,null,[]];
    var G=[],lx=0,ly=0,ch=d.querySelector('.foot');H.classList.add('day-bien');
    function gon(e){if(Math.hypot(e.clientX-lx,e.clientY-ly)<150)return;lx=e.clientX;ly=e.clientY;G.unshift({x:lx/innerHeight,y:1-ly/innerHeight,t:0});G.length=Math.min(4,G.length)}
    var bo=[nghe(window,'resize',c.co),nghe(window,'pointermove',gon,{passive:true}),nghe(window,'pointerdown',function(e){lx=-999;gon(e)},{passive:true}),function(){H.classList.remove('day-bien')}];
    function ve(t,dt){var a=new Float32Array(16),Q=innerHeight,dai=Math.max(1,d.documentElement.scrollHeight-Q-(ch?ch.offsetHeight:0));for(var i=0;i<4;i++){var o=G[i];if(o){o.t+=dt||0;a.set([o.x,o.y,o.t,Math.max(0,1-o.t/2.2)*Math.min(1,o.t*5)],i*4)}}
      k.g.uniform1f(k.u.t,t*.2%600+20);k.g.uniform1f(k.u.s,-scrollY/Q*1.6);k.g.uniform1f(k.u.d,kep(scrollY/dai,0,1));k.g.uniform1f(k.u.y0,ch?1-ch.getBoundingClientRect().top/Q:-9);k.g.uniform4fv(k.u.g,a);k.ve()}
    ve(10);return [c,it?vong(function(){ve(10)},120):vong(ve,33),bo,k.bo]}

  /* ---------- Biển đêm: sao và nước phát quang ---------- */
  function navy(){
    var dp=Math.min(2,devicePixelRatio||1),c=lop('sau',dp),x=c.getContext('2d'),S=[],chu=vungChu();
    /* nước thật: giải dòng chảy trên lưới thưa. Con trỏ khuấy nước, sinh vật phù du sáng lên ở chỗ bị khuấy rồi trôi theo dòng xoáy và tắt dần. Không có hạt trang trí nào gắn cứng vào con trỏ */
    var O=12,nx,ny,U,Vv,U2,V2,Ap,Dv,E=2,mx,my,Ds,D2,k=d.createElement('canvas'),g=k.getContext('2d'),im,ngu=true,lx=null,ly=0,du=0,HAT=[],lang=0;
    function dung(){c.co();S=[];var n=Math.round(kep(innerWidth*innerHeight/12000,30,130));for(var i=0;i<n;i++){var m=Math.pow(Math.random(),3);S.push({x:Math.random(),y:Math.random(),r:.55+m*1.0,a:.3+m*.6,v:R(.25,.8),p:R(0,6.3),n:Math.random()<.3?.6:.12,z:.02+m*.05,am:Math.random()<.25})}
      nx=Math.ceil(innerWidth/O)+3;ny=Math.ceil(innerHeight/O)+3;n=nx*ny;U=new Float32Array(n);Vv=new Float32Array(n);U2=new Float32Array(n);V2=new Float32Array(n);Ap=new Float32Array(n);Dv=new Float32Array(n);
      mx=nx*E;my=ny*E;Ds=new Float32Array(mx*my);D2=new Float32Array(mx*my);k.width=mx;k.height=my;im=g.createImageData(mx,my);ngu=true;HAT=[]}
    dung();
    function lay(F,w,h,X,Y){X=X<.5?.5:X>w-1.5?w-1.5:X;Y=Y<.5?.5:Y>h-1.5?h-1.5:Y;var i=X|0,j=Y|0,a=X-i,b=Y-j,o=j*w+i;return (F[o]*(1-a)+F[o+1]*a)*(1-b)+(F[o+w]*(1-a)+F[o+w+1]*a)*b}
    function khuay(X,Y,a,b,sang){var i0=X/O+1,j0=Y/O+1,i,j,q,o;for(j=Math.max(1,(j0-3)|0);j<=Math.min(ny-2,j0+3);j++)for(i=Math.max(1,(i0-3)|0);i<=Math.min(nx-2,i0+3);i++){q=Math.exp(-((i-i0)*(i-i0)+(j-j0)*(j-j0))/1.5);o=j*nx+i;U[o]+=a*q;Vv[o]+=b*q}
      i0*=E;j0*=E;for(j=Math.max(1,(j0-4)|0);j<=Math.min(my-2,j0+4);j++)for(i=Math.max(1,(i0-4)|0);i<=Math.min(mx-2,i0+4);i++){q=Math.exp(-((i-i0)*(i-i0)+(j-j0)*(j-j0))/1.7);o=j*mx+i;Ds[o]=Math.min(1.25,Ds[o]+sang*q)}ngu=false}
    function dong(){ /* một bước 1/40 giây */
      var i,j,o,l,t,n=nx*ny;
      for(j=1;j<ny-1;j++)for(i=1,o=j*nx+1;i<nx-1;i++,o++)Dv[o]=(Vv[o+1]-Vv[o-1]-U[o+nx]+U[o-nx])*.5; /* giữ các xoáy nhỏ khỏi tan mất */
      for(j=2;j<ny-2;j++)for(i=2,o=j*nx+2;i<nx-2;i++,o++){var a=(Math.abs(Dv[o+1])-Math.abs(Dv[o-1]))*.5,b=(Math.abs(Dv[o+nx])-Math.abs(Dv[o-nx]))*.5,h=Math.sqrt(a*a+b*b)+1e-4;U[o]+=b/h*Dv[o]*.34;Vv[o]-=a/h*Dv[o]*.34}
      for(j=1;j<ny-1;j++)for(i=1,o=j*nx+1;i<nx-1;i++,o++)Dv[o]=-.5*(U[o+1]-U[o-1]+Vv[o+nx]-Vv[o-nx]);
      Ap.fill(0);for(l=0;l<12;l++)for(j=1;j<ny-1;j++)for(i=1,o=j*nx+1;i<nx-1;i++,o++)Ap[o]=(Dv[o]+Ap[o-1]+Ap[o+1]+Ap[o-nx]+Ap[o+nx])*.25;
      for(j=1;j<ny-1;j++)for(i=1,o=j*nx+1;i<nx-1;i++,o++){U[o]-=.5*(Ap[o+1]-Ap[o-1]);Vv[o]-=.5*(Ap[o+nx]-Ap[o-nx])}
      for(j=1;j<ny-1;j++)for(i=1,o=j*nx+1;i<nx-1;i++,o++){U2[o]=lay(U,nx,ny,i-U[o],j-Vv[o])*.975;V2[o]=lay(Vv,nx,ny,i-U[o],j-Vv[o])*.975}
      t=U;U=U2;U2=t;t=Vv;Vv=V2;V2=t;
      var P=im.data,cao=0;for(j=1;j<my-1;j++)for(i=1,o=j*mx+1;i<mx-1;i++,o++){var X=i/E,Y=j/E,vx=lay(U,nx,ny,X,Y),vy=lay(Vv,nx,ny,X,Y),v=lay(Ds,mx,my,i-vx*E,j-vy*E)*.982-.0016;if(v<0)v=0;D2[o]=v;if(v>cao)cao=v;
        var q=o*4,e=v>1?1:v;P[q]=18+190*e*e*e;P[q+1]=120+128*e;P[q+2]=176+76*e;P[q+3]=v<.004?0:228*Math.pow(e,1.12)}
      t=Ds;Ds=D2;D2=t;
      for(i=HAT.length;i--;){var f=HAT[i];f.t+=.025;if(f.t>f.l){HAT.splice(i,1);continue}f.x+=lay(U,nx,ny,f.x/O+1,f.y/O+1)*O*.9;f.y+=lay(Vv,nx,ny,f.x/O+1,f.y/O+1)*O*.9}
      if(cao<.005&&!HAT.length){ngu=true;U.fill(0);Vv.fill(0);Ds.fill(0)}}
    var bo=[nghe(window,'resize',dung),nghe(window,'pointermove',function(e){if(lx!==null){var a=e.clientX-lx,b=e.clientY-ly,s=Math.hypot(a,b);if(s<2)return;if(s<420){var n=Math.min(40,Math.ceil(s/5)),m=Math.min(1,s/34);for(var i=1;i<=n;i++)khuay(lx+a*i/n,ly+b*i/n,kep(a/O*.3,-1.7,1.7)/n*2.2,kep(b/O*.3,-1.7,1.7)/n*2.2,(.16+.34*m)/Math.sqrt(Math.max(1,n/7)));
        if(HAT.length<90&&Math.random()<.35+m*.5)HAT.push({x:e.clientX+R(-9,9),y:e.clientY+R(-9,9),t:0,l:R(.9,2.4),r:R(.5,1.15)})}}lx=e.clientX;ly=e.clientY},{passive:true}),
      nghe(window,'pointerdown',function(e){for(var i=0;i<14;i++){var a=i/14*6.283;khuay(e.clientX+Math.cos(a)*22,e.clientY+Math.sin(a)*22,Math.cos(a)*1.5,Math.sin(a)*1.5,.34)}},{passive:true}),nghe(window,'scroll',function(){lx=null},{passive:true})];
    function ve(t,dt){dt=dt||0;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,innerWidth,innerHeight);var W=innerWidth,Q=innerHeight;
      S.forEach(function(s){var y=((s.y*Q-scrollY*s.z)%Q+Q)%Q,a=(chu(s.x*W,y,t)?.22:1)*s.a*(1-s.n+s.n*(.5+.5*Math.sin(t*s.v+s.p)))*(1-.45*y/Q);x.fillStyle=(s.am?'rgba(255,232,196,':'rgba(224,234,255,')+a+')';x.beginPath();x.arc(s.x*W,y,s.r,0,6.3);x.fill()});
      if(ngu)return;du=Math.min(.10,du+dt);var co=false;while(du>=.025&&!ngu){dong();du-=.025;co=true}if(co)g.putImageData(im,0,0);
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.globalCompositeOperation='lighter';x.globalAlpha=.8;x.drawImage(k,-O-O/E*.5,-O-O/E*.5,mx*O/E,my*O/E);x.globalAlpha=1;
      HAT.forEach(function(f){var u=f.t/f.l,a=Math.min(1,u*8)*Math.pow(1-u,1.4)*(.6+.4*Math.sin(f.t*9+f.l*20));x.fillStyle='rgba(206,252,250,'+.85*a+')';x.beginPath();x.arc(f.x,f.y,f.r,0,6.3);x.fill()});x.globalCompositeOperation='source-over'}
    ve(3);return [c,it?null:vong(ve,25),bo]}

  /* ---------- Rừng đêm: đom đóm nháy cùng nhịp ---------- */
  function dusk(){
    var dp=Math.min(1.5,devicePixelRatio||1),c=lop('truoc',dp),x=c.getContext('2d'),nen=lop('sau',1),z=nen.getContext('2d'),F=[],n=innerWidth<700?9:20,P={x:-999,y:-999,yen:0},DOT=null;
    var k=d.createElement('canvas');k.width=k.height=64;var g=k.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(250,255,206,1)');q.addColorStop(.07,'rgba(240,250,160,.95)');q.addColorStop(.2,'rgba(206,224,110,.32)');q.addColorStop(.5,'rgba(170,200,90,.08)');q.addColorStop(1,'rgba(150,190,80,0)');g.fillStyle=q;g.fillRect(0,0,64,64);
    for(var i=0;i<n;i++)F.push({x:R(0,innerWidth),y:R(innerHeight*.15,innerHeight*.95),a:R(0,6.3),v:R(12,24),p:R(0,7),f:R(0,1),w:R(.13,.2),s:R(24,42),nghi:0,dich:null,cho:R(4,24),bk:R(80,190),chieu:Math.random()<.5?-1:1,loe:0});
    function tim(){var ds=[].filter.call(d.querySelectorAll(MEP),function(e){var r=e.getBoundingClientRect();return r.top>90&&r.top<innerHeight-60&&r.width>90});if(!ds.length)return null;return {e:ds[Math.random()*ds.length|0],u:R(.12,.88)}}
    var bo=[nghe(window,'resize',function(){c.co();nen.co()}),nghe(window,'pointermove',function(e){var v=Math.hypot(e.clientX-P.x,e.clientY-P.y);P.x=e.clientX;P.y=e.clientY;if(v>3)P.yen=0;if(v>26)F.forEach(function(f){var a=f.x-P.x,b=f.y-P.y,l=Math.hypot(a,b);if(l<130){f.dich=null;f.nghi=0;f.cho=R(8,20);f.a=Math.atan2(b,a)+R(-.4,.4);f.v=95}})},{passive:true}),
      nghe(window,'pointerdown',function(e){DOT={x:e.clientX,y:e.clientY,t:0}},{passive:true}),function(){nen.remove()}];
    function ve(t,dt){dt=dt||0;P.yen+=dt;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,innerWidth,innerHeight);x.globalCompositeOperation='lighter';z.clearRect(0,0,nen.width,nen.height);
      if(DOT){DOT.t+=dt;if(DOT.t>2.6)DOT=null}
      var goi=P.x>0&&P.yen>1.1&&P.yen<16,ds=goi?F.filter(function(f){return Math.hypot(f.x-P.x,f.y-P.y)<520}).sort(function(a,b){return Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)}).slice(0,8):[];
      var cs=0,sn=0;ds.forEach(function(f){cs+=Math.cos(f.f*6.283);sn+=Math.sin(f.f*6.283)});var tb=Math.atan2(sn,cs),do_=ds.length?Math.hypot(cs,sn)/ds.length:0;
      F.forEach(function(f){var gan=ds.indexOf(f)>=0;f.v+=((f.nghi>0?0:gan?30:17)-f.v)*dt*1.2;f.cho-=dt;if(!f.dich&&f.cho<0&&!gan)f.dich=tim()||(f.cho=6,null);
        if(gan){f.dich=null;f.nghi=0;var a=Math.atan2(f.y-P.y,f.x-P.x),l=Math.hypot(f.x-P.x,f.y-P.y),h=a+f.chieu*(Math.PI/2)-f.chieu*kep((f.bk-l)/90,-1,1)*1.2,e=Math.atan2(Math.sin(h-f.a),Math.cos(h-f.a));f.a+=e*dt*2.4;f.x+=Math.cos(f.a)*f.v*dt;f.y+=(Math.sin(f.a)*f.v+Math.sin(t*1.4+f.p)*4)*dt;
          f.w+=(.36-f.w)*dt*.6;f.f+=Math.sin(tb-f.f*6.283)*(.35+do_)*dt*.55} /* càng ở gần nhau càng nháy khớp nhịp, như bầy đom đóm thật */
        else if(f.dich){var r=f.dich.e.getBoundingClientRect(),X=r.left+r.width*f.dich.u,Y=r.top-1,l2=Math.hypot(X-f.x,Y-f.y);
          if(r.top<60||r.top>innerHeight||!r.width){f.dich=null;f.cho=R(5,14);f.nghi=0}
          else if(l2<3||f.nghi>0){f.x=X;f.y=Y;f.nghi+=dt;if(f.nghi>9){f.dich=null;f.nghi=0;f.a=-Math.PI/2+R(-.8,.8);f.v=30;f.cho=R(10,30)}}
          else{var h2=Math.atan2(Y-f.y,X-f.x),e2=Math.atan2(Math.sin(h2-f.a),Math.cos(h2-f.a));f.a+=e2*dt*(l2<120?4:1.1);var v=Math.min(26,8+l2*.3);f.x+=Math.cos(f.a)*v*dt;f.y+=Math.sin(f.a)*v*dt;if(l2<14){f.x+=(X-f.x)*dt*3;f.y+=(Y-f.y)*dt*3}}}
        else{f.a+=(Math.sin(t*.7+f.p*3)+Math.sin(t*1.9+f.p))*.75*dt;f.x+=Math.cos(f.a)*f.v*dt;f.y+=(Math.sin(f.a)*f.v*.75+Math.sin(t*1.4+f.p)*4)*dt;if(f.x<-20)f.x=innerWidth+20;if(f.x>innerWidth+20)f.x=-20;if(f.y<70)f.a=Math.PI/2;if(f.y>innerHeight+10)f.a=-Math.PI/2}
        if(!gan)f.w+=(R(.12,.2)-f.w)*dt*.2;f.f=(f.f+f.w*dt+1)%1;
        if(DOT){var dl=Math.hypot(f.x-DOT.x,f.y-DOT.y)/620;if(DOT.t>dl&&DOT.t-dt<=dl){f.loe=1;f.f=.16}}f.loe*=Math.exp(-dt*1.6);
        var u=f.f,s=u<.16?em(u/.16):u<.6?Math.pow(1-(u-.16)/.44,1.7):0;s=Math.min(1,Math.max(.05+.95*s,f.loe));x.globalAlpha=s;var zz=f.s*(.75+.35*s+.5*f.loe);x.drawImage(k,f.x-zz/2,f.y-zz/2,zz,zz);
        if(s>.12){var rr=120+60*f.loe,G=z.createRadialGradient(f.x,f.y,0,f.x,f.y,rr);G.addColorStop(0,'rgba(196,212,120,'+.13*s+')');G.addColorStop(1,'rgba(196,212,120,0)');z.fillStyle=G;z.fillRect(f.x-rr,f.y-rr,rr*2,rr*2); /* ánh sáng của nó hắt lên giấy, làm lưới nền hiện ra */
          var K=z.createRadialGradient(f.x,f.y,0,f.x,f.y,rr);K.addColorStop(0,'rgba(214,226,150,'+.34*s+')');K.addColorStop(1,'rgba(214,226,150,0)');z.strokeStyle=K;z.lineWidth=1;z.beginPath();for(var gx=Math.ceil((f.x-rr)/32)*32+.5;gx<f.x+rr;gx+=32){z.moveTo(gx,f.y-rr);z.lineTo(gx,f.y+rr)}var oy=-(scrollY%32);for(var gy=Math.ceil((f.y-rr-oy)/32)*32+oy+.5;gy<f.y+rr;gy+=32){z.moveTo(f.x-rr,gy);z.lineTo(f.x+rr,gy)}z.stroke()}});
      x.globalAlpha=1;x.globalCompositeOperation='source-over'}
    ve(3);return [c,it?null:vong(ve,33),bo]}

  /* ---------- Giáng sinh: ngoài lạnh, trong ấm ---------- */
  function noel(){
    var dp=Math.min(2,devicePixelRatio||1),c=lop('sau',dp),x=c.getContext('2d'),truoc=lop('truoc',dp),y=truoc.getContext('2d'),F=[],M=[],V=[],HOI=[],co=false,chu=vungChu(),hop=d.createElement('div');hop.className='kt-dong';hop.setAttribute('aria-hidden','true');d.body.appendChild(hop);
    var P={x:innerWidth*.72,y:innerHeight*.45,X:innerWidth*.72,Y:innerHeight*.45,m:0,Z:0},n=Math.round(kep(innerWidth/19,22,76));
    function bong(f,dau){f.z=Math.pow(Math.random(),1.8);f.r=.55+f.z*1.7;f.v=13+f.z*30;f.x=R(-40,innerWidth+40);f.y=dau?R(0,innerHeight):-6;f.p=R(0,6.3);f.w=R(.35,.9);f.a=.28+f.z*.55;return f}
    for(var i=0;i<n;i++)F.push(bong({},true));
    /* 1. Tuyết đọng: mỗi mép là một dải tuyết nằm cùng trang nên cuộn không lệch. Rê vào thì phần tử ấm lên, tuyết tan từ chỗ con trỏ lan ra, nước đọng thành giọt ở mép dưới rồi rơi, hơi ấm bốc lên */
    function mep(e){var r=e.getBoundingClientRect();if(r.width<90||r.height<30)return null;var k=d.createElement('canvas');hop.appendChild(k);var m={e:e,k:k,h:R(.35,.9),max:kep(r.width/48,4.6,10)*R(.85,1.1),rn:R(0,99),ve:-1,am:0,tan:-1,tx:0,nuoc:0};
      m.bo=nghe(e,'pointerenter',function(v){m.am=1;if(m.tan<0&&m.h>.12){m.tan=0;m.tx=v.clientX-e.getBoundingClientRect().left}});m.bo2=nghe(e,'pointerleave',function(){m.am=0});dat(m);return m}
    function dat(m){var r=m.e.getBoundingClientRect(),W=Math.round(r.width),b=parseFloat(getComputedStyle(m.e).borderTopLeftRadius)||0;m.W=W;m.X=r.left+scrollX;m.Y=r.top+scrollY;m.b=Math.min(b,r.height/2,W/2);m.H=14+Math.ceil(Math.min(m.b,26));
      m.k.width=W*dp;m.k.height=m.H*dp;m.k.style.cssText='width:'+W+'px;height:'+m.H+'px;left:'+(r.left+scrollX)+'px;top:'+(r.top+scrollY-12)+'px';m.ve=-1}
    function cao(m,X){var u=m.rn;return .72+.17*Math.sin(X*.021+u)+.11*Math.sin(X*.057+u*2.3)+.06*Math.sin(X*.13+u*1.7)}
    function mat(m,X){var b=m.b,i=X<b?b-X:X>m.W-b?X-(m.W-b):0;return i?b-Math.sqrt(Math.max(0,b*b-i*i)):0}
    function veMep(m){var kh=m.h+(m.tan>=0?m.tan*9:0);if(Math.abs(kh-m.ve)<.05)return;m.ve=kh;var g=m.k.getContext('2d'),W=m.W,h=m.h*m.max,tr=Math.max(3,m.b*.30);g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W,m.H);if(h<.25)return;
      var day=function(X){return 12+mat(m,X)},T=function(X){var u=kep((X-tr)/(18+m.b*.5),0,1),v=kep((W-tr-X)/(18+m.b*.5),0,1),q=m.tan<0?1:em(kep((Math.abs(X-m.tx)-m.tan)/46,0,1));return h*cao(m,X)*em(u)*em(v)*q};
      g.beginPath();for(var X=tr;X<=W-tr;X+=3){var yy=day(X)-T(X);X===tr?g.moveTo(X,yy):g.lineTo(X,yy)}for(X=W-tr;X>=tr;X-=3)g.lineTo(X,day(X)+Math.min(1.3,T(X)*.35));g.closePath();
      var q=g.createLinearGradient(0,12-h,0,13);q.addColorStop(0,'#FFFFFF');q.addColorStop(1,'#CFE0E8');g.fillStyle=q;g.shadowColor='rgba(0,0,0,.28)';g.shadowBlur=3*dp;g.shadowOffsetY=1*dp;g.fill();g.shadowColor='transparent'}
    function chay(m,dt){if(m.tan<0)return;var W=m.W,v=150+W*.55;m.tan+=v*dt;var r=m.e.getBoundingClientRect();
      if(Math.random()<dt*16&&HOI.length<46){var sd=Math.random()<.5?-1:1,X=m.tx+sd*Math.min(m.tan,W);if(X>m.b&&X<W-m.b)HOI.push({x:r.left+X,y:r.top-3,r:R(9,16),t:0,l:R(1.3,2.2),v:R(16,30),p:R(0,6.3)})} /* hơi nước bốc lên ở chỗ tuyết đang tan */
      m.nuoc+=dt*(5+W/60);while(m.nuoc>1){m.nuoc-=1;var X2=m.tx+R(-1,1)*Math.min(m.tan,W);if(X2>m.b*.7&&X2<W-m.b*.7&&V.length<60)V.push({e:m.e,u:X2,x:0,y:0,vy:0,r:R(1.3,2.5),t:0,cho:R(.35,1.3),roi:false})}
      if(m.tan>Math.max(m.tx,W-m.tx)+50){m.tan=-1;m.h=0}}
    function gom(){M=[].map.call(d.querySelectorAll(MEP),mep).filter(Boolean)}
    gom();
    /* 2. Băng trên kính: mọc từ mép màn hình vào, nhánh tẽ 60 độ như tinh thể đá thật; con trỏ đi qua thì tan, để yên thì đóng lại */
    var bang=lop('bang',1),bx=bang.getContext('2d'),G=d.createElement('canvas'),gx=G.getContext('2d'),T=d.createElement('canvas'),tx=T.getContext('2d'),NH=[],moc=0,ban=0,GIOT=[],hong=true;
    function gieo(){bang.co();G.width=T.width=innerWidth;G.height=T.height=innerHeight;NH=[];moc=0;var W=innerWidth,Q=innerHeight,sau=kep(W*.115,26,170);
      /* băng thật là một lớp mịn: rất nhiều nhánh ngắn, mảnh, uốn cong và đan vào nhau, đặc ở sát mép rồi loãng dần */
      function nhanh(X,Y,a,dai,t0,cap,ro){var s=0,b=cap?3.2:4.4,k=0,cg=R(-.05,.05)*(cap?1:.8);while(s<dai){var nx=X+Math.cos(a)*b,ny=Y+Math.sin(a)*b,con=1-s/dai;NH.push([t0+s/16,X,Y,nx,ny,(cap?.45:.75)*(.5+.5*con),ro*(.25+.75*con)]);X=nx;Y=ny;s+=b;a+=cg+R(-.07,.07);k++;
          if(cap<2&&Math.random()<(cap?.42:.62)&&s<dai*.95){var l=(dai-s)*R(.22,.5);if(l>4)nhanh(X,Y,a+(Math.random()<.5?-1:1)*R(.62,1.08),l,t0+s/16,cap+1,ro*.8)}}}
      function mam(X,Y,a){var goc=Math.min(Math.hypot(X,Q-Y),Math.hypot(W-X,Q-Y)),g=Math.exp(-goc/(sau*2.3));if(Y<Q*.5)g*=.5;var l=sau*(.12+.95*g)*Math.pow(Math.random(),.7);if(l>7)nhanh(X,Y,a+R(-.75,.75),l,R(0,2.5)+(1-g)*2.5,0,.16+.16*g)}
      var b=W<700?13:11,the=d.querySelector('.j3d-card')?W*(W<861?2:.34):0;for(var X=0;X<W;X+=b*R(.4,1.6))if(X>=the)mam(X,Q+2,-Math.PI/2);for(var Y=90;Y<Q;Y+=b*R(.4,1.6)){if(!the)mam(-2,Y,0);if(the<W)mam(W+2,Y,Math.PI)} /* the: chừa chỗ thẻ nội dung của Hành trình */
      NH.sort(function(a,b){return a[0]-b[0]});ban=0;
      [[0,Q],[W,Q]].slice(the?1:0,the>W?1:2).forEach(function(o){var q=gx.createRadialGradient(o[0],o[1],0,o[0],o[1],sau*2.1);q.addColorStop(0,'rgba(206,230,242,.17)');q.addColorStop(1,'rgba(214,234,244,0)');gx.fillStyle=q;gx.fillRect(0,0,W,Q)});hong=true}
    gieo();
    function veBang(dt){moc+=dt;var i=ban;gx.lineCap='round';while(i<NH.length&&NH[i][0]<moc){var s=NH[i];gx.beginPath();gx.moveTo(s[1],s[2]);gx.lineTo(s[3],s[4]);if(i%7===0){gx.strokeStyle='rgba(236,244,252,.036)';gx.lineWidth=16;gx.stroke()}gx.strokeStyle='rgba(228,242,250,'+s[6].toFixed(2)+')';gx.lineWidth=s[5];gx.stroke();i++;hong=true}ban=i;
      for(var k=GIOT.length;k--;){var o=GIOT[k];o.v=Math.min(130,o.v+dt*R(10,90));if(Math.random()<dt*2)o.v*=.25;o.y+=o.v*dt;o.x+=Math.sin(o.y*.05+o.p)*dt*6;tx.fillStyle='rgba(0,0,0,.95)';tx.beginPath();tx.arc(o.x,o.y,o.r*1.15,0,6.3);tx.fill();hong=true;if(o.y>innerHeight+10)GIOT.splice(k,1)} /* giọt nước chảy xuống, vạch một đường trong trên lớp băng */
      nguoi+=dt;if(nguoi>.12){nguoi=0;if(tan>0){tan-=.12;tx.globalCompositeOperation='destination-out';tx.fillStyle='rgba(0,0,0,.022)';tx.fillRect(0,0,T.width,T.height);tx.globalCompositeOperation='source-over';if(tan<=0)tx.clearRect(0,0,T.width,T.height);hong=true}}
      if(!hong)return;hong=false;bx.setTransform(1,0,0,1,0,0);bx.clearRect(0,0,bang.width,bang.height);bx.drawImage(G,0,0);bx.globalCompositeOperation='destination-out';bx.drawImage(T,0,0);bx.globalCompositeOperation='source-over';
      GIOT.forEach(function(o){var q=bx.createRadialGradient(o.x-o.r*.3,o.y-o.r*.4,0,o.x,o.y,o.r);q.addColorStop(0,'rgba(255,255,255,.85)');q.addColorStop(.45,'rgba(255,226,186,.28)');q.addColorStop(1,'rgba(220,238,248,.5)');bx.fillStyle=q;bx.beginPath();bx.ellipse(o.x,o.y,o.r*.85,o.r*1.1,0,0,6.3);bx.fill()})}
    var nguoi=0,tan=0;
    function ham(X,Y){var W=innerWidth,Q=innerHeight,s=kep(W*.17,40,250);if(X>s&&X<W-s&&Y<Q-s)return;var q=tx.createRadialGradient(X,Y,0,X,Y,64);q.addColorStop(0,'rgba(0,0,0,.34)');q.addColorStop(1,'rgba(0,0,0,0)');tx.fillStyle=q;tx.fillRect(X-64,Y-64,128,128);tan=20;hong=true;
      if(Math.random()<.07&&GIOT.length<7&&(X<s*.55||X>W-s*.55||Y>Q-s*.4))GIOT.push({x:X+R(-30,30),y:Y+R(0,24),r:R(1.8,3.4),v:R(4,16),p:R(0,6.3)})}
    var hen=0,lai=function(){clearTimeout(hen);hen=setTimeout(function(){M.forEach(dat);M.forEach(veMep)},180)},ro=window.ResizeObserver?new ResizeObserver(lai):null;ro&&ro.observe(d.body);
    var bo=[nghe(window,'resize',function(){c.co();truoc.co();lai();gx.clearRect(0,0,G.width,G.height);gieo()}),nghe(window,'load',lai),nghe(window,'pointermove',function(e){P.X=e.clientX;P.Y=e.clientY;P.Z=1;if(!it)ham(e.clientX,e.clientY)},{passive:true}),
      function(){ro&&ro.disconnect();M.forEach(function(m){m.bo();m.bo2()});hop.remove();truoc.remove();bang.remove()}],dem=0;
    M.forEach(function(m){if(it)m.h=.8;veMep(m)});
    function ve(t,dt){dt=dt||0;var W=innerWidth,Q=innerHeight,gio=7*Math.sin(t*.13)+4*Math.sin(t*.37),v0=1-Math.exp(-dt*5);x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,Q);
      P.x+=(P.X-P.x)*v0;P.y+=(P.Y-P.y)*v0;P.m+=(P.Z-P.m)*dt*1.5; /* ánh nến đi theo con trỏ, lay rất nhẹ */
      if(P.m>.01){var lay=1+.045*Math.sin(t*7.3)+.035*Math.sin(t*11.9+1)+.03*Math.sin(t*3.1),rr=300*lay,q=x.createRadialGradient(P.x,P.y,0,P.x,P.y,rr);q.addColorStop(0,'rgba(255,146,66,'+.30*P.m*lay+')');q.addColorStop(.3,'rgba(255,118,52,'+.15*P.m*lay+')');q.addColorStop(1,'rgba(255,96,48,0)');x.fillStyle=q;x.fillRect(P.x-rr,P.y-rr,rr*2,rr*2)}
      F.forEach(function(f){f.y+=f.v*dt;f.x+=(gio*(.4+f.z)+Math.sin(t*f.w+f.p)*7)*dt;var a=f.x-P.x,b=f.y-P.y,l=Math.hypot(a,b),am=P.m*Math.exp(-l*l/14000);if(l<170){f.y-=f.v*dt*am*1.5;f.x+=a/l*am*26*dt} /* bông tuyết tới gần nến thì chao lên và ngả vàng */
        if(f.y>Q+8||f.x<-60||f.x>W+60)bong(f);var dich=chu(f.x,f.y,t)?.12:1;f.m=f.m===undefined?dich:f.m+(dich-f.m)*Math.min(1,dt*5);x.fillStyle='rgba(255,'+Math.round(255-34*am)+','+Math.round(255-96*am)+','+f.a*f.m+')';x.beginPath();x.arc(f.x,f.y,f.r,0,6.3);x.fill()});
      if(V.length||HOI.length||co){co=V.length>0||HOI.length>0;y.setTransform(dp,0,0,dp,0,0);y.clearRect(0,0,W,Q)}
      for(var i=HOI.length;i--;){var h=HOI[i];h.t+=dt;if(h.t>h.l){HOI.splice(i,1);continue}var u=h.t/h.l;h.y-=h.v*dt;h.x+=Math.sin(h.t*2.4+h.p)*9*dt;var rh=h.r*(1+u*2.6),qh=y.createRadialGradient(h.x,h.y,0,h.x,h.y,rh);qh.addColorStop(0,'rgba(255,240,222,'+.10*Math.sin(u*Math.PI)+')');qh.addColorStop(1,'rgba(255,244,228,0)');y.fillStyle=qh;y.fillRect(h.x-rh,h.y-rh,rh*2,rh*2)}
      for(i=V.length;i--;){var v=V[i];v.t+=dt;var r=v.e.getBoundingClientRect(),bd=Math.min(parseFloat(getComputedStyle(v.e).borderBottomLeftRadius)||0,r.height/2),lk=v.u<bd?bd-v.u:v.u>r.width-bd?v.u-(r.width-bd):0,Yb=r.bottom-(lk?bd-Math.sqrt(Math.max(0,bd*bd-lk*lk)):0);
        if(!v.roi){v.x=r.left+v.u;v.y=Yb+v.r*.5;if(v.t>v.cho)v.roi=true}else{v.vy+=620*dt;v.y+=v.vy*dt;if(v.y>Yb+130||v.y>Q){V.splice(i,1);continue}}
        var lon=v.roi?1:em(kep(v.t/v.cho,0,1)),a2=v.roi?1-kep((v.y-Yb)/130,0,1):1,R1=v.r*lon;if(R1<.2)continue;y.globalAlpha=a2;y.fillStyle='rgba(206,232,244,.75)';y.beginPath();y.ellipse(v.x,v.y,R1*.85,R1*(v.roi?1.5:1.15),0,0,6.3);y.fill();y.fillStyle='rgba(255,255,255,.95)';y.beginPath();y.arc(v.x-R1*.25,v.y-R1*.3,R1*.32,0,6.3);y.fill();y.globalAlpha=1}
      M.forEach(function(m){if(m.tan>=0){chay(m,dt);veMep(m)}});
      dem+=dt;if(dem>.4){M.forEach(function(m){var r=m.e.getBoundingClientRect();if(Math.abs(r.left+scrollX-m.X)>1||Math.abs(r.width-m.W)>1||(Math.abs(r.top+scrollY-m.Y)>1&&!m.e.matches(':hover')))dat(m);if(m.tan<0&&!m.am)m.h=Math.min(1,m.h+(1-m.h)*dem/26+dem/200);veMep(m)});dem=0}
      veBang(it?60:dt)}
    ve(3);return [c,it?null:vong(ve,33),bo]}

  /* ---------- Tết Nguyên đán: cánh đào và nét vàng thếp ---------- */
  function tet(){
    var dp=Math.min(2,devicePixelRatio||1),c=lop('truoc',dp),x=c.getContext('2d'),F=[],n=Math.round(kep(innerWidth/58,9,24)),W0=0,W1=0,lx=null,ly=0,chu=vungChu(),MAU=[['#F9C9D1','#EE8FA3'],['#FBD9DE','#F2A3B3'],['#F5B4C1','#E27B92']],gx=innerWidth*.7,gy=innerHeight*.3,GX=gx,GY=gy;
    function canh(f,dau){f.z=R(.62,1);f.x=R(-60,innerWidth*1.05);f.y=dau?R(-innerHeight*.2,innerHeight):R(-90,-14);f.vx=0;f.vy=0;f.r=R(7,11.5)*f.z;f.a=R(0,6.3);f.va=R(-.5,.5);f.l=R(0,6.3);f.vl=R(.7,1.5)*(Math.random()<.5?-1:1);f.m=MAU[Math.random()*3|0];f.dau=null;f.thu=Math.random()<.55;f.mo=1;return f}
    for(var i=0;i<n;i++)F.push(canh({},true));
    function mep(){return [].filter.call(d.querySelectorAll(MEP),function(e){var r=e.getBoundingClientRect();return r.top>70&&r.top<innerHeight+40&&r.width>90}).map(function(e){return {e:e,r:e.getBoundingClientRect(),b:parseFloat(getComputedStyle(e).borderTopLeftRadius)||0}})}
    var DS=[],dem=1;
    function thoi(X,Y,vx,vy,k){F.forEach(function(f){var a=f.x-X,b=f.y-Y,l=Math.hypot(a,b);if(l>190)return;var q=Math.pow(1-l/190,1.4)*k;if(f.dau){if(q<.16)return;f.dau=null;f.thu=false;f.vy-=70*q}f.vx+=vx*q+(-b/(l+30))*60*q;f.vy+=vy*q*.8+(a/(l+30))*46*q-52*q;f.va+=R(-3,3)*q})} /* tay đi qua là một luồng gió: cánh hoa cuốn lên và xoáy nhẹ */
    var bo=[nghe(window,'resize',c.co),nghe(window,'pointermove',function(e){GX=e.clientX;GY=e.clientY;if(lx!==null){var a=e.clientX-lx,b=e.clientY-ly,s=Math.hypot(a,b);if(s<5)return;thoi(e.clientX,e.clientY,kep(a*4.2,-190,190),kep(b*4.2,-150,150),Math.min(1,s/34))}lx=e.clientX;ly=e.clientY},{passive:true}),
      nghe(window,'scroll',function(){lx=null},{passive:true}),function(){H.style.removeProperty('--gx');H.style.removeProperty('--gy')}];
    function ve(t,dt){dt=dt||0;var W=innerWidth,Q=innerHeight;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,Q);dem+=dt;if(dem>.25){dem=0;DS=mep()}
      var v=1-Math.exp(-dt*4);if(Math.abs(GX-gx)+Math.abs(GY-gy)>.5){gx+=(GX-gx)*v;gy+=(GY-gy)*v;H.style.setProperty('--gx',gx.toFixed(0)+'px');H.style.setProperty('--gy',gy.toFixed(0)+'px')}
      var gio=10+9*Math.sin(t*.17)+6*Math.sin(t*.43+1);
      F.forEach(function(f){
        if(f.dau){var r=f.dau.e.getBoundingClientRect();f.x=r.left+f.dau.u;f.y=r.top-1;f.dau.t+=dt;if(r.top<30||r.top>Q+60||f.dau.t>f.dau.l){f.thu=false;f.dau=null;f.vx=14}}
        else{f.l+=f.vl*dt*(1.1+Math.abs(f.vy)*.01);f.a+=f.va*dt;f.va*=1-dt*.7;var ng=Math.sin(f.l),can=1.5; /* cánh mỏng: nghiêng thì lướt ngang, ngửa thì hãm lại, nên rơi chao như thật */
          f.vx+=((gio*f.z+ng*30)-f.vx)*dt*can;f.vy+=((22+13*Math.abs(Math.cos(f.l)))*f.z-f.vy)*dt*can;var y0=f.y;f.x+=f.vx*dt;f.y+=f.vy*dt;
          if(f.thu&&f.vy>0&&dt)for(var i=0;i<DS.length;i++){var o=DS[i],r2=o.r=o.e.getBoundingClientRect(),X=f.x-r2.left,le=Math.min(o.b,r2.height/2)*.75+8;if(X>le&&X<r2.width-le&&y0<=r2.top&&f.y>=r2.top-1){f.dau={e:o.e,u:X,t:0,l:R(9,30)};f.a=R(-.35,.35)+(Math.random()<.5?0:Math.PI);f.vx=f.vy=0;break}}
          if(f.y>Q+20||f.x>W+80||f.x<-120)canh(f)}
        var dich=!f.dau&&chu(f.x,f.y,t)?.22:1;f.mo+=(dich-f.mo)*Math.min(1,dt*5);
        var g=f.r,be=f.dau?.42:.28+.72*Math.abs(Math.cos(f.l));x.save();x.translate(f.x,f.y-(f.dau?g*.18:0));x.rotate(f.a);x.scale(1,be);x.globalAlpha=.94*f.mo;
        if(f.dau){x.shadowColor='rgba(110,30,40,.30)';x.shadowBlur=3*dp;x.shadowOffsetY=1.2*dp}
        var q=x.createLinearGradient(-g,0,g,0);q.addColorStop(0,f.m[1]);q.addColorStop(.45,f.m[0]);q.addColorStop(1,'#FFF1F2');x.fillStyle=q;x.beginPath();x.moveTo(-g,0);x.bezierCurveTo(-g*.55,-g*.95,g*.55,-g*.98,g*.98,-g*.22);x.quadraticCurveTo(g*.80,0,g*.98,g*.22);x.bezierCurveTo(g*.55,g*.98,-g*.55,g*.95,-g,0);x.fill();x.restore()});x.globalAlpha=1}
    ve(3);return [c,it?null:vong(ve,25),bo]}

  var CO={forest:forest,reef:reef,navy:navy,dusk:dusk,noel:noel,tet:tet},BD={dusk:1,forest:1,noel:1,tet:1}; /* BD: bảng có hiện tượng trên bản đồ Hành trình; các bảng kia do journey3d.js lo */
  function doi(){if(now){var o=now;now=null;o[1]&&o[1]();o[2].forEach(function(f){f()});o[3]&&o[3]();o[0].remove()}
    var v=H.getAttribute('data-pal');if(CO[v]&&(BD[v]||!d.querySelector('.j3d[data-j3d="full"]')))now=CO[v]()}
  doi();d.addEventListener('pal',doi);
})();
