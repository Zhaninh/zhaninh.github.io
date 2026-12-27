/* ===== Hiện tượng tự nhiên của từng bảng màu =====
   Nguyên tắc: giao diện đứng yên, chỉ có một hiện tượng thật, chạm vào chính các phần có sẵn trên trang và đáp lại tay người xem. Không vẽ hình minh hoạ hay biểu tượng.
   forest  nắng sớm xuyên qua sương; rê chuột thì sương tan ra quanh đó
   reef    ánh nước; càng cuộn xuống nước càng sâu, chân trang là đáy biển
   navy    sao thưa ở trên; rê chuột thì mặt nước gợn và phát sáng theo vệt, như biển có sinh vật phù du
   dusk    đom đóm; để yên chuột thì chúng tìm tới và nháy cùng nhịp, bấm chuột thì một đợt sáng lan ra
   noel    căn nhà đêm đông như mọi ngày, trang trí thêm: vòng thông quanh ảnh, dây thông quấn đèn ở đầu các mục, chạm vào thì đung đưa; ngoài cửa có tuyết và băng, con trỏ là ngọn nến
   tet     nền giấy ngà như ngày thường, trang trí thêm: sơn mài đỏ rây vàng ở đầu trang, một mục giữa trang và chân trang, dải Tin tức màu vàng, đĩa vàng quỳ sau ảnh, vài cánh mai dát vàng; bụi vàng loé ở chỗ con trỏ soi tới
   Cỏ bốn lá (giao diện gốc) không có gì ở đây. Tắt hẳn khi người xem bật "giảm chuyển động", khi in, khi thẻ trình duyệt bị ẩn. */
(function(){
  var d=document,H=d.documentElement,it=matchMedia('(prefers-reduced-motion: reduce)').matches,now=null;
  var R=function(a,b){return a+Math.random()*(b-a)},kep=function(v,a,b){return v<a?a:v>b?b:v},em=function(t){return t*t*(3-2*t)};
  function lop(ten,ti){var c=d.createElement('canvas');c.className='kt '+ten;c.setAttribute('aria-hidden','true');
    c.co=function(){c.width=Math.round(innerWidth*ti);c.height=Math.round(innerHeight*ti)};c.co();d.body.appendChild(c);requestAnimationFrame(function(){requestAnimationFrame(function(){c.classList.add('len')})});return c}
  /* những mép có thật để tuyết đọng và đom đóm đậu */
  var MEP='.jbtn,.kbar,.rc,.pc,.mc,.rf,.shead-more,.btn.pri,.pj-b,.wl-img,.mx-ph,.ab-ri li,.x-cover,.pv-im';
  /* vùng có chữ đang thấy trên màn hình: hạt sáng đi qua thì mờ hẳn, để không trông như dấu của chữ */
  function vungChu(){var o=[],t=0;return function(x,y,now){if(now-t>.35||now<t){t=now;o=[];d.querySelectorAll('main h1,main h2,main h3,main p,main li,.hello,.role,.typed,.bio-more,.hslogan,.jbtn .jt,.kbar,.nav,.portrait .me,.sh-n,.foot .fbrand,.foot .fq,.foot .fmails,.foot .fl,.foot .fbot,.foot .ck').forEach(function(e){var r=e.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight&&r.width>20)o.push(r)})}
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

  /* cành thông: từng lá kim một, lớp tối ở dưới, lớp sáng ở trên, vài đầu lá bám sương. Mọc quanh một điểm, hướng về bên phải */
  function nhanhThong(g,X,Y,a,l,nd,M,f){for(var s=0;s<l;s+=1.35){var u=s/l,b=nd*(1-.5*u)*R(.78,1.12);for(var k=-1;k<2;k+=2){var q=a+k*R(.42,.86),x2=X+Math.cos(q)*b,y2=Y+Math.sin(q)*b;g.strokeStyle=M[Math.random()*M.length|0];g.lineWidth=R(.7,1.15);g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+Math.cos(a+k*.25)*b*.5,Y+Math.sin(a+k*.25)*b*.5,x2,y2);g.stroke();if(f&&Math.random()<f){g.strokeStyle='rgba(226,240,236,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(X+(x2-X)*.72,Y+(y2-Y)*.72);g.lineTo(x2,y2);g.stroke()}}X+=Math.cos(a)*1.35;Y+=Math.sin(a)*1.35;a+=R(-.02,.02)}}
  var LT=['#071A13','#0A2219','#0E2C20'],LS=['#143B2A','#1A4833','#23573E','#17412E'],CT=null;
  function cumThong(){if(CT)return CT;CT=[];for(var i=0;i<9;i++){var k=d.createElement('canvas');k.width=k.height=140;var g=k.getContext('2d'),j;g.scale(2,2);g.lineCap='round';for(j=0;j<4;j++)nhanhThong(g,30,35,R(-1.15,1.15),R(16,24),R(8,11),LT,0);for(j=0;j<3;j++)nhanhThong(g,30,35,R(-.8,.8),R(14,23),R(7,9.5),LS,.10);CT.push(k)}return CT}
  function qua(g,X,Y,r2,do2){g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=r2*.9;g.shadowOffsetY=r2*.35;var q=g.createRadialGradient(X-r2*.35,Y-r2*.4,r2*.05,X,Y,r2);(do2?['#F08A7E','#B71E28','#5E0A12']:['#FFF0CC','#D2A459','#73501F']).forEach(function(m,i){q.addColorStop([0,.45,1][i],m)});g.fillStyle=q;g.beginPath();g.arc(X,Y,r2,0,6.3);g.fill();g.restore()}
  /* vòng thông quanh ảnh chân dung, đèn nhỏ quấn quanh */
  function vongThong(){var pt=d.querySelector('.portrait'),me=pt&&pt.querySelector('.me');if(!me)return null;var k=d.createElement('canvas'),K=d.createElement('canvas'),m={k:k,D:[]};k.className='kt-vong';k.setAttribute('aria-hidden','true');pt.insertBefore(k,me);
    m.dat=function(){var W=Math.round(k.clientWidth*Math.min(2,devicePixelRatio||1));if(!W||W===m.W)return;m.W=W;k.width=k.height=K.width=K.height=W;var g=K.getContext('2d'),ti=W/k.clientWidth,S=k.clientWidth,RR=S*.445,co=S/530,C=cumThong(),n=Math.round(RR*6.283/(7.2*co)),i;m.ti=ti;m.S=S;g.setTransform(ti,0,0,ti,0,0);g.translate(S/2,S/2);
      for(var lop2=0;lop2<2;lop2++)for(i=0;i<n;i++){var a=i/n*6.283,rr=RR+R(-5,5)*co,z=(lop2?.74:.95)*co*R(.86,1.08);g.save();g.translate(Math.cos(a)*rr,Math.sin(a)*rr);g.rotate(a+1.571+(i%3-1)*.62+R(-.2,.2));g.drawImage(C[Math.random()*C.length|0],-30*z,-35*z,70*z,70*z);g.restore()}
      [.52,1.02,2.18,2.72,3.55,5.72].forEach(function(a,i){var X=Math.cos(a)*RR,Y=Math.sin(a)*RR;for(var j=0;j<3;j++)qua(g,X+Math.cos(j*2.1+i)*4.4*co,Y+Math.sin(j*2.1+i)*4.4*co,3.5*co,true)});[.78,2.45,3.95,5.4].forEach(function(a,i){qua(g,Math.cos(a)*(RR+3*co),Math.sin(a)*(RR+3*co),6.2*co,false)});
      m.D=[];var nd=Math.round(RR*6.283/(27*co));for(i=0;i<nd;i++){var a2=(i+.5)/nd*6.283;m.D.push([S/2+Math.cos(a2)*(RR+Math.sin(i*2.3)*8*co),S/2+Math.sin(a2)*(RR+Math.sin(i*2.3)*8*co),i])}};
    m.ve=function(t){var r=k.getBoundingClientRect();if(r.bottom<0||!m.W)return;var g=k.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,m.W,m.W);g.drawImage(K,0,0);g.setTransform(m.ti,0,0,m.ti,0,0);g.globalCompositeOperation='lighter';var z=m.S*.085;m.D.forEach(function(o){g.globalAlpha=kep((t-.6-o[2]*.05)*3,0,1)*(.72+.28*Math.sin(t*(.6+(o[2]*7%5)*.2)+o[2]*2.1));g.drawImage(sangDen(),o[0]-z/2,o[1]-z/2,z,z)});g.globalAlpha=1;g.globalCompositeOperation='source-over'};
    m.dat();return m}

  /* dây thông quấn đèn treo ở đầu mục: cành, dây và bóng đèn, dưới sức nặng của chính nó; tay đi ngang thì đung đưa rồi lắng lại. Sáng dần từng bóng khi mục đó hiện ra */
  var DEN=null;function sangDen(){if(DEN)return DEN;var k=d.createElement('canvas');k.width=k.height=96;var g=k.getContext('2d'),q=g.createRadialGradient(48,48,0,48,48,48);q.addColorStop(0,'rgba(255,236,196,1)');q.addColorStop(.06,'rgba(255,214,146,.95)');q.addColorStop(.16,'rgba(255,176,88,.42)');q.addColorStop(.45,'rgba(255,146,62,.12)');q.addColorStop(1,'rgba(255,130,50,0)');g.fillStyle=q;g.fillRect(0,0,96,96);return DEN=k}
  function dayDen(e,hop,dp,le){var k=d.createElement('canvas'),g=k.getContext('2d'),m={e:e,NH:[],on:0,bat:-1,dong:0},Hh=118;k.style.zIndex=1;hop.appendChild(k);
    m.dat=function(){var r=e.getBoundingClientRect(),W=Math.round(r.width);if(W===m.W&&Math.abs(r.top+scrollY-m.Y)<1)return;m.W=W;m.Y=r.top+scrollY;k.width=W*dp;k.height=Hh*dp;k.style.cssText='z-index:1;width:'+W+'px;height:'+Hh+'px;left:'+(r.left+scrollX)+'px;top:'+(m.Y+(le||0))+'px';
      m.NH=[];var n=Math.max(2,Math.round(W/330)),x=-30,i;for(i=0;i<n;i++){var w=(W+60)/n*(1+.16*Math.sin(i*2.4+W));if(i===n-1||x+w>W+30)w=W+30-x;m.NH.push({a:x,b:x+w,s:w*.10+8,g:0,v:0,n:Math.max(6,Math.round(w/30)),p:i*1.7});x+=w;if(x>=W+29)break}m.on=m.on||0;m.dong=1};
    m.cham=function(X,Y,vx,vy){var r=k.getBoundingClientRect();if(Y<r.top-10||Y>r.bottom+6)return;X-=r.left;m.NH.forEach(function(h){if(X>h.a&&X<h.b){h.v+=kep(vx*.022+vy*.012,-1.5,1.5);m.dong=1}})};
    m.ve=function(t,dt){var r=k.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(m.bat<0&&r.top<innerHeight*.86)m.bat=t;m.on=m.bat<0?0:t-m.bat;g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,m.W,Hh);
      var tt=0;m.NH.forEach(function(h){h.v+=(-h.g*26-h.v*1.5)*dt+Math.sin(t*.6+h.p)*.012*dt;h.g+=h.v*dt;var i,L=h.b-h.a,P=function(u){return [h.a+L*u+Math.sin(h.g)*h.s*4*u*(1-u),4*h.s*u*(1-u)*Math.cos(h.g)]};
        var C=cumThong(),nt=Math.round(L/8.5);for(i=0;i<nt;i++){var ut=(i+.5)/nt,pa=P(ut),pb=P(Math.min(1,ut+.01)),go=Math.atan2(pb[1]-pa[1],pb[0]-pa[0]),so=Math.sin(i*12.9898+h.p*78.2)*43758.5;so-=Math.floor(so);g.save();g.translate(pa[0],pa[1]+3);g.rotate(go+(i%3-1)*.6+(so-.5)*.5);var zt=.60+so*.16;g.drawImage(C[(so*97|0)%C.length],-30*zt,-35*zt,70*zt,70*zt);g.restore()}
        for(i=1;i<4;i++){var pq=P(i/4);if(i===2)qua(g,pq[0],pq[1]+13,5.2,false);else for(var j2=0;j2<3;j2++)qua(g,pq[0]+Math.cos(j2*2.1)*3.6,pq[1]+5+Math.sin(j2*2.1)*3.6,2.9,true)}
        for(i=0;i<h.n;i++){var u=(i+.5)/h.n,q=P(u),X=q[0]+Math.sin(h.g*1.4+Math.sin(t*.9+i)*.05)*7,Y=q[1]+7,den=kep((m.on-tt)*3.4,0,1),nh=den*(.80+.20*Math.sin(t*(.7+(i*7%5)*.23)+i*2.1+h.p));tt+=.045;Y=q[1]+3+Math.sin(i*2.6)*5;
                    g.globalCompositeOperation='lighter';g.globalAlpha=nh*.92;var z=44+8*Math.sin(i*3.7);g.drawImage(sangDen(),X-z/2,Y+2-z/2,z,z);g.globalAlpha=1;g.globalCompositeOperation='source-over';
          g.fillStyle=den>.1?'rgba(255,240,208,'+(.35+.6*nh)+')':'rgba(190,170,130,.45)';g.beginPath();g.ellipse(X,Y+2,1.7,2.6,0,0,6.3);g.fill()}})};
    m.dat();return m}

  /* ---------- Giáng sinh: ngoài lạnh, trong ấm ---------- */
  function noel(){
    var dp=Math.min(2,devicePixelRatio||1),c=lop('sau',dp),x=c.getContext('2d'),truoc=lop('truoc',dp),y=truoc.getContext('2d'),F=[],M=[],BUI=[],co=false,chu=vungChu(),hop=d.createElement('div');hop.className='kt-dong';hop.setAttribute('aria-hidden','true');d.body.appendChild(hop);
    var P={x:innerWidth*.72,y:innerHeight*.45,X:innerWidth*.72,Y:innerHeight*.45,m:0,Z:0,vx:0},n=Math.round(kep(innerWidth/19,22,76));
    function bong(f,dau){f.z=Math.pow(Math.random(),1.8);f.r=.55+f.z*1.7;f.v=13+f.z*30;f.x=R(-40,innerWidth+40);f.y=dau?R(0,innerHeight):-6;f.p=R(0,6.3);f.w=R(.35,.9);f.a=.28+f.z*.55;return f}
    for(var i=0;i<n;i++)F.push(bong({},true));
    /* 0. Đèn phố nhoè sau lớp kính: vòng sáng mờ nằm sau mọi thứ, tránh vùng chữ, nhích nhẹ theo con trỏ và theo cuộn */
    var NHOE=[],MN=[[255,190,104],[255,176,84],[255,206,138],[226,62,54],[206,44,50],[112,170,96]],BK={};
    function vong2(i){if(BK[i])return BK[i];var k=d.createElement('canvas');k.width=k.height=160;var g=k.getContext('2d'),c1=MN[i].join(','),q=g.createRadialGradient(80,80,0,80,80,78);q.addColorStop(0,'rgba('+c1+',.50)');q.addColorStop(.72,'rgba('+c1+',.56)');q.addColorStop(.88,'rgba('+c1+',.80)');q.addColorStop(.95,'rgba('+c1+',.40)');q.addColorStop(1,'rgba('+c1+',0)');g.fillStyle=q;g.fillRect(0,0,160,160);return BK[i]=k}
    (function(){var n2=innerWidth<700?9:19;for(var i=0;i<n2;i++){var ph=Math.random()<.68;NHOE.push({x:ph?.46+Math.pow(Math.random(),.8)*.56:R(-.02,.44),y:R(0,1.35),r:R(16,62)*(innerWidth<700?.7:1),a:R(.10,.30)*(ph?1:.45),m:Math.random()<.70?i%3:Math.random()<.78?3+i%2:5,p:R(0,6.3),w:R(.25,.6),z:R(.05,.16)})}})();
    var VT=vongThong(),DD=[];if(!d.querySelector('.j3d[data-j3d="full"]')){[].forEach.call(d.querySelectorAll('.news,.belief.dir,.mentors,.hlhome'),function(e){DD.push(dayDen(e,hop,dp))});if(!DD.length)[].slice.call(d.querySelectorAll('main section'),1,3).forEach(function(e){if(e.getBoundingClientRect().width>innerWidth*.9)DD.push(dayDen(e,hop,dp))})}
    /* 1. Tuyết đọng: mỗi mép là một dải tuyết nằm cùng trang nên cuộn không lệch. Rê vào thì lớp tuyết xốp tơi ra từ chỗ con trỏ, bay thành bụi tuyết theo hướng tay rồi lả tả rơi. theo() giữ dải tuyết dính đúng mép trên khi thẻ hiện dần hay nhấc lên */
    function mep(e){var r=e.getBoundingClientRect();if(r.width<90||r.height<30)return null;var k=d.createElement('canvas');hop.appendChild(k);var m={e:e,k:k,h:R(.35,.9),max:kep(r.width/48,4.6,10)*R(.85,1.1),rn:R(0,99),ve:-1,am:0,tan:-1,tx:0,rv:e.closest('.reveal'),op:-1,dx:0,dy:0,du:0};
      m.bo=nghe(e,'pointerenter',function(v){m.am=1;if(m.tan<0&&m.h>.12){m.tan=0;m.tx=v.clientX-e.getBoundingClientRect().left}});m.bo2=nghe(e,'pointerleave',function(){m.am=0});dat(m);return m}
    function dat(m){var r=m.e.getBoundingClientRect(),W=Math.round(r.width),b=parseFloat(getComputedStyle(m.e).borderTopLeftRadius)||0;m.W=W;m.X=r.left+scrollX;m.Y=r.top+scrollY;m.b=Math.min(b,r.height/2,W/2);m.H=14+Math.ceil(Math.min(m.b,26));
      m.k.width=W*dp;m.k.height=m.H*dp;m.k.style.cssText='width:'+W+'px;height:'+m.H+'px;left:'+(r.left+scrollX)+'px;top:'+(r.top+scrollY-12)+'px';m.ve=-1;m.op=-1;m.dx=m.dy=0}
    function cao(m,X){var u=m.rn;return .72+.17*Math.sin(X*.021+u)+.11*Math.sin(X*.057+u*2.3)+.06*Math.sin(X*.13+u*1.7)}
    function mat(m,X){var b=m.b,i=X<b?b-X:X>m.W-b?X-(m.W-b):0;return i?b-Math.sqrt(Math.max(0,b*b-i*i)):0}
    function veMep(m){var kh=m.h+(m.tan>=0?m.tan*9:0);if(Math.abs(kh-m.ve)<.05)return;m.ve=kh;var g=m.k.getContext('2d'),W=m.W,h=m.h*m.max,tr=Math.max(3,m.b*.30);g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W,m.H);if(h<.25)return;
      var day=function(X){return 12+mat(m,X)},T=function(X){var u=kep((X-tr)/(18+m.b*.5),0,1),v=kep((W-tr-X)/(18+m.b*.5),0,1),q=m.tan<0?1:em(kep((Math.abs(X-m.tx)-m.tan)/46,0,1));return h*cao(m,X)*em(u)*em(v)*q};
      g.beginPath();for(var X=tr;X<=W-tr;X+=3){var yy=day(X)-T(X);X===tr?g.moveTo(X,yy):g.lineTo(X,yy)}for(X=W-tr;X>=tr;X-=3)g.lineTo(X,day(X)+Math.min(1.3,T(X)*.35));g.closePath();
      var q=g.createLinearGradient(0,12-h,0,13);q.addColorStop(0,'#FFFFFF');q.addColorStop(1,'#CFE0E8');g.fillStyle=q;g.shadowColor='rgba(0,0,0,.28)';g.shadowBlur=3*dp;g.shadowOffsetY=1*dp;g.fill();g.shadowColor='transparent'}
    function theo(){var sx=scrollX,sy=scrollY,Q=innerHeight;M.forEach(function(m){if(m.Y+m.dy<sy-260||m.Y+m.dy>sy+Q+260)return;var r=m.e.getBoundingClientRect(),a=r.left+sx-m.X,b=r.top+sy-m.Y,o=m.rv?+getComputedStyle(m.rv).opacity:1;
      if(Math.abs(a-m.dx)>.1||Math.abs(b-m.dy)>.1){m.dx=a;m.dy=b;m.k.style.transform='translate('+a.toFixed(1)+'px,'+b.toFixed(1)+'px)'}if(o!==m.op){m.op=o;m.k.style.opacity=o}})}
    function chay(m,dt){if(m.tan<0)return;var W=m.W,v=190+W*.62,cu=m.tan;m.tan+=v*dt;var r=m.e.getBoundingClientRect(),h=m.h*m.max;
      for(var sd=-1;sd<2;sd+=2){m.du+=(m.tan-cu)*h*.085;while(m.du>1){m.du-=1;var X=m.tx+sd*R(cu,m.tan);if(X<m.b*.4||X>W-m.b*.4||BUI.length>420)continue;var u=Math.random(),k=u<.05?2:u<.17?1:0;
        BUI.push({x:r.left+X,y:r.top+mat(m,X)-R(0,h),vx:sd*R(6,58)+kep(P.vx*.35,-120,120),vy:-R(12,k===2?40:105),r:k===2?R(1.5,2.7):k?R(7,13):R(.5,1.35),k:k,t:0,l:k===1?R(.7,1.2):R(1.3,2.8),p:R(0,6.3),w:R(5,12),g:k===2?R(150,210):R(26,56)})}}
      if(m.tan>Math.max(m.tx,W-m.tx)+50){m.tan=-1;m.h=0}}
    /* bụi tuyết: hạt mịn lấp lánh, vài cụm nhỏ rơi nhanh hơn, một lớp bụi mỏng tan ngay; gần ánh nến thì ngả vàng */
    function veBui(t,dt){if(!BUI.length&&!co)return;co=BUI.length>0;y.setTransform(dp,0,0,dp,0,0);y.clearRect(0,0,innerWidth,innerHeight);var gio=9*Math.sin(t*.7);
      for(var i=BUI.length;i--;){var b=BUI[i];b.t+=dt;var u=b.t/b.l;if(u>=1){BUI.splice(i,1);continue}b.vx+=(gio+Math.sin(b.t*3+b.p)*16-b.vx)*Math.min(1,dt*2.3);b.vy+=(b.g-b.vy)*Math.min(1,dt*(b.k===2?1.5:2.6));b.x+=b.vx*dt;b.y+=b.vy*dt;
        var a=b.x-P.x,c2=b.y-P.y,am=P.m*Math.exp(-(a*a+c2*c2)/15000),mau='255,'+Math.round(255-26*am)+','+Math.round(255-78*am),mo=1-u*u;
        if(b.k===1){var rh=b.r*(1+u*1.7),q=y.createRadialGradient(b.x,b.y,0,b.x,b.y,rh);q.addColorStop(0,'rgba('+mau+','+(.15*mo*(1-u)).toFixed(3)+')');q.addColorStop(1,'rgba('+mau+',0)');y.fillStyle=q;y.fillRect(b.x-rh,b.y-rh,rh*2,rh*2)}
        else{y.fillStyle='rgba('+mau+','+(mo*(b.k?.92:.50+.45*Math.sin(b.t*b.w+b.p))).toFixed(3)+')';y.beginPath();y.arc(b.x,b.y,b.r,0,6.3);y.fill()}}}
    function khung(t,dt){theo();M.forEach(function(m){if(m.tan>=0){chay(m,dt);veMep(m)}});veBui(t,dt)}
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
    var bo=[nghe(window,'resize',function(){c.co();truoc.co();lai();gx.clearRect(0,0,G.width,G.height);gieo()}),nghe(window,'load',lai),nghe(window,'pointermove',function(e){var a=e.clientX-P.X,b=e.clientY-P.Y;if(P.Z&&Math.abs(a)+Math.abs(b)<400)DD.forEach(function(m){m.cham(e.clientX,e.clientY,a,b)});P.vx=kep(a*16,-420,420);P.X=e.clientX;P.Y=e.clientY;P.Z=1;if(!it)ham(e.clientX,e.clientY)},{passive:true}),
      function(){ro&&ro.disconnect();M.forEach(function(m){m.bo();m.bo2()});VT&&VT.k.remove();hop.remove();truoc.remove();bang.remove()}],dem=0;
    M.forEach(function(m){if(it)m.h=.8;veMep(m)});
    function ve(t,dt){dt=dt||0;var W=innerWidth,Q=innerHeight,gio=7*Math.sin(t*.13)+4*Math.sin(t*.37),v0=1-Math.exp(-dt*5);x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,Q);
      P.x+=(P.X-P.x)*v0;P.y+=(P.Y-P.y)*v0;P.m+=(P.Z-P.m)*dt*1.5; /* ánh nến đi theo con trỏ, lay rất nhẹ */
      if(P.m>.01){var lay=1+.045*Math.sin(t*7.3)+.035*Math.sin(t*11.9+1)+.03*Math.sin(t*3.1),rr=300*lay,q=x.createRadialGradient(P.x,P.y,0,P.x,P.y,rr);q.addColorStop(0,'rgba(255,146,66,'+.30*P.m*lay+')');q.addColorStop(.3,'rgba(255,118,52,'+.15*P.m*lay+')');q.addColorStop(1,'rgba(255,96,48,0)');x.fillStyle=q;x.fillRect(P.x-rr,P.y-rr,rr*2,rr*2)}
      x.globalCompositeOperation='lighter';NHOE.forEach(function(o){var X=o.x*W-(P.x/W-.5)*o.z*150,Y=((o.y*Q-scrollY*o.z)%(Q*1.35)+Q*1.35)%(Q*1.35)-Q*.12,l=Math.hypot(X-P.x,Y-P.y);x.globalAlpha=o.a*(.78+.22*Math.sin(t*o.w+o.p))*(1+.5*P.m*Math.exp(-l*l/40000));x.drawImage(vong2(o.m),X-o.r,Y-o.r,o.r*2,o.r*2)});x.globalAlpha=1;x.globalCompositeOperation='source-over';
      F.forEach(function(f){f.y+=f.v*dt;f.x+=(gio*(.4+f.z)+Math.sin(t*f.w+f.p)*7)*dt;var a=f.x-P.x,b=f.y-P.y,l=Math.hypot(a,b),am=P.m*Math.exp(-l*l/14000);if(l<170){f.y-=f.v*dt*am*1.5;f.x+=a/l*am*26*dt} /* bông tuyết tới gần nến thì chao lên và ngả vàng */
        if(f.y>Q+8||f.x<-60||f.x>W+60)bong(f);var dich=chu(f.x,f.y,t)?.12:1;f.m=f.m===undefined?dich:f.m+(dich-f.m)*Math.min(1,dt*5);x.fillStyle='rgba(255,'+Math.round(255-34*am)+','+Math.round(255-96*am)+','+f.a*f.m+')';x.beginPath();x.arc(f.x,f.y,f.r,0,6.3);x.fill()});
      DD.forEach(function(m){m.ve(it?99:t,dt)});VT&&VT.ve(it?99:t);
      dem+=dt;if(dem>.4){VT&&VT.dat();DD.forEach(function(m){m.dat()});M.forEach(function(m){var r=m.e.getBoundingClientRect();if(Math.abs(r.width-m.W)>1&&!m.e.matches(':hover'))dat(m);if(m.tan<0&&!m.am)m.h=Math.min(1,m.h+(1-m.h)*dem/26+dem/200);veMep(m)});dem=0}
      veBang(it?60:dt)}
    theo();ve(3);if(!it)bo.push(vong(khung,8));else bo.push(nghe(window,'scroll',theo,{passive:true}));return [c,it?null:vong(ve,33),bo]}

  /* ---------- Tết Nguyên đán: tranh sơn mài đỏ rây vàng ---------- */
  function tet(){
    var dp=Math.min(innerWidth>1800?1.25:1.5,devicePixelRatio||1),nen=d.createElement('canvas'),k=(nen.width=nen.height=16,kinh(nen,'uniform vec2 r,m;uniform float t,s,dp;'+
      'float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}'+
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
      'float b(vec2 p){return n(p)*.52+n(p*2.03+3.7)*.28+n(p*4.1+9.1)*.14+n(p*8.3+1.3)*.06;}'+
      /* một lớp vụn vàng: mỗi mảnh nghiêng một hướng nên chỉ loé khi ánh sáng chiếu đúng góc */
      'float hat(vec2 q,float o,float day,float k,float to){vec2 c=floor(q/o),f=fract(q/o)-.5;float a=h(c+k),e=h(c+k+17.1);vec2 v=f-(vec2(h(c+k+3.7),h(c+k+9.2))-.5)*.5;float g=e*6.283;v=mat2(cos(g),-sin(g),sin(g),cos(g))*v;'+
        'float l=max(abs(v.x)+abs(v.y)*.35,abs(v.y)*(1.15+e))*o,R=to*(.55+.45*h(c+k+5.5)),x=1.-smoothstep(R-.5/dp,R+.6/dp,l);vec2 u=q-m;float gan=exp(-dot(u,u)/90000.),lo=pow(max(0.,cos(h(c+k+23.)*6.283+dot(u,vec2(.009,.006))+t*.22)),9.);'+
        'return step(1.-day,a)*x*(.24+.22*e+lo*(.30+.80*gan)+gan*.24);}'+
      'void main(){vec2 f=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/dp,q=f+vec2(0.,s);'+
        'float w=b(q*.0021+vec2(3.1,1.7)),d=smoothstep(.46,.74,b(vec2(q.x*.0016+q.y*.0009,q.y*.0030-q.x*.0011)+w*.9+vec2(7.3,2.2)));'+
        /* mặt sơn: nhiều lớp đỏ mài lộ nhau, đậm nhạt rất nhẹ */
        'float to2=smoothstep(.42,.80,w)*.30,sa=smoothstep(.50,.20,w)*.12;vec4 o=vec4(vec3(.17,.004,.016)*to2,to2);o=o*(1.-sa)+vec4(vec3(.74,.07,.09)*sa,sa);'+
        /* bóng sơn: một vệt sáng mềm theo con trỏ */
        'vec2 u=f-vec2(m.x,m.y-s);u=mat2(.88,-.47,.47,.88)*u;float bo=exp(-u.x*u.x/210000.-u.y*u.y/26000.)*.085;o=o*(1.-bo)+vec4(vec3(1.,.56,.46)*bo,bo);'+
        /* giữa trang là chữ: ở đó chỉ còn bụi mịn, vụn to dạt ra hai bên */
        'float le=mix(.22,1.,smoothstep(.31,.46,abs(gl_FragCoord.x/r.x-.5))),mi=r.x/dp<700.?.4:1.;float v=hat(q,3.4,(d*.42+.004)*mi,0.,.66)*.85+hat(q,7.,(d*.26+.003)*le,40.,1.05)+hat(q,23.,(d*.16+.004)*le,80.,2.5);v=min(v,1.);vec3 mv=mix(vec3(.62,.38,.15),vec3(1.,.88,.62),smoothstep(.15,.95,v));float av=min(1.,v*1.25);o=o*(1.-av)+vec4(mv*av,av);gl_FragColor=o;}','r,m,t,s,dp'));
    /* đời sống vẫn vậy, chỉ trang trí thêm: nền giấy ngà giữ nguyên, sơn đỏ rây vàng nằm ở đầu trang, mục Hướng đi và chân trang */
    var ZO=[].map.call(d.querySelectorAll('.hero,.belief.dir,.foot'),function(e){var b=d.createElement('canvas');b.className='kt-son';b.setAttribute('aria-hidden','true');e.insertBefore(b,e.firstChild);return {e:e,b:b,W:0,H:0}});
    function coZo(){var a=16,b=16;ZO.forEach(function(z){z.W=Math.round(z.b.clientWidth*dp);z.H=Math.round(z.b.clientHeight*dp);if(z.b.width!==z.W||z.b.height!==z.H){z.b.width=z.W;z.b.height=z.H}a=Math.max(a,z.W);b=Math.max(b,z.H)});if(nen.width!==a||nen.height!==b){nen.width=a;nen.height=b}}
    coZo();
    var c=lop('truoc',Math.min(2,devicePixelRatio||1)),d2=Math.min(2,devicePixelRatio||1),x=c.getContext('2d'),F=[],n=Math.round(kep(innerWidth/84,6,18)),lx=null,ly=0,chu=vungChu(),gx=innerWidth*.72,gy=innerHeight*.34,GX=gx,GY=gy,T0=0;
    /* cánh mai dát vàng: hai bản tối và sáng, trộn theo góc nghiêng nên khi chao thì loé như lá vàng thật */
    function canhMai(s0,M){var k=d.createElement('canvas');k.width=k.height=112;var g=k.getContext('2d'),i,R0=52;g.translate(56,82);g.beginPath();g.moveTo(-R0*.045,0);g.bezierCurveTo(-R0*.10,-R0*.22,-R0*.43,-R0*.34,-R0*.41,-R0*.66);for(i=0;i<=14;i++){var u=i/14*Math.PI,e=1+.035*Math.sin(u*6+s0);g.lineTo(-Math.cos(u)*R0*.41*e,-R0*.66-Math.sin(u)*R0*.33*e)}g.bezierCurveTo(R0*.43,-R0*.34,R0*.10,-R0*.22,R0*.045,0);g.closePath();
      var q=g.createLinearGradient(-R0*.3,0,R0*.3,-R0);M.forEach(function(m,j){q.addColorStop(j/(M.length-1),m)});g.fillStyle=q;g.fill();g.clip();g.strokeStyle='rgba(90,48,10,.28)';g.lineWidth=.9;for(i=-2;i<=2;i++){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(i*R0*.10,-R0*.5,i*R0*.19,-R0*.95);g.stroke()}return k}
    var CM=[0,1.7,3.9].map(function(s0){return [canhMai(s0,['#7A4E1C','#B98A45','#D2AA66','#9C6C2E']),canhMai(s0,['#D8B06A','#F7E6BC','#FFF6DE','#E3BE7C'])]}),HV=['#F3DDAE','#D9B36C','#B98A45','#FFF1D0'];
    function sinh(f,dau){f.k=Math.random()<.82?0:2;f.z=R(.62,1);f.x=R(-60,innerWidth*1.05);f.y=dau?R(-innerHeight*.2,innerHeight):R(-90,-14);f.vx=f.vy=0;f.r=(f.k?R(1.2,2.2):R(9.5,14.5))*f.z;f.a=R(0,6.3);f.va=R(-.5,.5);f.l=R(0,6.3);f.vl=R(.7,1.5)*(Math.random()<.5?-1:1);f.s=Math.random()*12|0;f.dau=null;f.thu=Math.random()<.6;f.mo=1;f.tam=false;return f}
    for(var i=0;i<n;i++)F.push(sinh({},true));
    /* bấm chuột: rây một nắm vụn vàng */
    function ray(X,Y){for(var i=0;i<34&&F.length<n+90;i++){var f=sinh({},false),a=-Math.PI/2+R(-1.2,1.2),v=R(60,330);f.k=i%11===0?0:2;f.r=f.k?R(.8,2.3):R(6,8);f.x=X;f.y=Y;f.vx=Math.cos(a)*v;f.vy=Math.sin(a)*v;f.va=R(-9,9);f.vl=R(3,7)*(i%2?1:-1);f.tam=true;f.thu=Math.random()<.3;F.push(f)}}
    function mep(){return [].filter.call(d.querySelectorAll(MEP),function(e){var r=e.getBoundingClientRect();return r.top>70&&r.top<innerHeight+40&&r.width>90}).map(function(e){return {e:e,b:parseFloat(getComputedStyle(e).borderTopLeftRadius)||0}})}
    var DS=[],dem=1;
    function thoi(X,Y,vx,vy,k){F.forEach(function(f){var a=f.x-X,b=f.y-Y,l=Math.hypot(a,b);if(l>190)return;var q=Math.pow(1-l/190,1.4)*k;if(f.dau){if(q<.16)return;f.dau=null;f.thu=false;f.vy-=70*q}f.vx+=vx*q+(-b/(l+30))*60*q;f.vy+=vy*q*.8+(a/(l+30))*46*q-52*q;f.va+=R(-3,3)*q})} /* tay đi qua là một luồng gió */
    /* đĩa sau ảnh: vàng quỳ dát tay, từng lá vuông chồng mép nhau, vài chỗ rách lộ nền sơn đỏ */
    var dia=d.querySelector('.portrait .disc'),ld=null,an=null;if(dia){ld=d.createElement('canvas');ld.className='kt-thep';ld.setAttribute('aria-hidden','true');ld.width=ld.height=900;an=d.createElement('span');an.className='kt-thep kt-anh';dia.appendChild(ld);dia.appendChild(an);(function(g){
        var q=g.createRadialGradient(400,330,40,450,450,560),i,j,o=150;q.addColorStop(0,'#EBD09A');q.addColorStop(.45,'#D3AC68');q.addColorStop(1,'#9A6C32');g.fillStyle=q;g.fillRect(0,0,900,900);
        for(j=-1;j<7;j++)for(i=-1;i<7;i++){var X=i*o+R(-7,7),Y=j*o+R(-7,7),v=R(-1,1),w=o+R(6,16);g.save();g.translate(X+w/2,Y+w/2);g.rotate(R(-.022,.022));g.fillStyle=v>0?'rgba(255,240,206,'+(.15*v).toFixed(3)+')':'rgba(92,52,14,'+(-.16*v).toFixed(3)+')';g.fillRect(-w/2,-w/2,w,w);g.strokeStyle='rgba(255,243,214,.15)';g.lineWidth=1.2;g.strokeRect(-w/2,-w/2,w,w);g.strokeStyle='rgba(96,54,14,.13)';g.strokeRect(-w/2+1.5,-w/2+1.5,w,w);g.restore()}
        for(i=0;i<240;i++){var x0=R(0,900),y0=R(0,900),a=R(0,6.3),l=R(14,74);g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0+Math.cos(a)*l*.5+R(-9,9),y0+Math.sin(a)*l*.5+R(-9,9),x0+Math.cos(a)*l,y0+Math.sin(a)*l);g.lineWidth=R(.5,1.4);g.strokeStyle=i%2?'rgba(255,246,222,'+R(.08,.26).toFixed(2)+')':'rgba(98,56,16,'+R(.06,.17).toFixed(2)+')';g.stroke()}
        for(i=0;i<26;i++){var tr=i%2?Math.round(R(0,6))*o+R(-4,4):R(0,900),tc=i%2?R(0,900):Math.round(R(0,6))*o+R(-4,4),z=R(.8,3);g.fillStyle='rgba(112,22,20,'+R(.25,.55).toFixed(2)+')';g.beginPath();for(j=0;j<6;j++){var b2=j/6*6.283,z2=z*R(.5,1.3);j?g.lineTo(tr+Math.cos(b2)*z2*(i%2?.7:1.9),tc+Math.sin(b2)*z2*(i%2?1.9:.7)):g.moveTo(tr+z2,tc)}g.fill()}
      })(ld.getContext('2d'))}
    function soi(){if(!k)return;var g=k.g;ZO.forEach(function(z,i){var r=z.b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||!z.W)return;var S=i*1370+40;g.viewport(0,0,z.W,z.H);g.uniform2f(k.u.r,z.W,z.H);g.uniform2f(k.u.m,gx-r.left,gy-r.top+S);g.uniform1f(k.u.s,S);g.uniform1f(k.u.t,T0%4000);g.uniform1f(k.u.dp,dp);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3);var x2=z.b.getContext('2d');x2.clearRect(0,0,z.W,z.H);x2.drawImage(nen,0,nen.height-z.H,z.W,z.H,0,0,z.W,z.H)})}
    function sang(){H.style.setProperty('--gx',gx.toFixed(0)+'px');H.style.setProperty('--gy',gy.toFixed(0)+'px');if(dia){var r=dia.getBoundingClientRect();if(r.bottom>0){an.style.setProperty('--ax',((gx-r.left)/r.width*100).toFixed(1)+'%');an.style.setProperty('--ay',((gy-r.top)/r.height*100).toFixed(1)+'%')}}}
    var bo=[nghe(window,'resize',function(){c.co();coZo();soi()}),nghe(window,'pointermove',function(e){GX=e.clientX;GY=e.clientY;if(lx!==null){var a=e.clientX-lx,b=e.clientY-ly,s=Math.hypot(a,b);if(s<5)return;thoi(e.clientX,e.clientY,kep(a*4.2,-190,190),kep(b*4.2,-150,150),Math.min(1,s/34))}lx=e.clientX;ly=e.clientY},{passive:true}),
      nghe(window,'pointerdown',function(e){if(!it)ray(e.clientX,e.clientY)},{passive:true}),nghe(window,'scroll',function(){lx=null},{passive:true}),function(){H.style.removeProperty('--gx');H.style.removeProperty('--gy');ld&&(ld.remove(),an.remove());ZO.forEach(function(z){z.b.remove()})}];
    function ve(t,dt){dt=dt||0;T0=t;var W=innerWidth,Q=innerHeight;x.setTransform(d2,0,0,d2,0,0);x.clearRect(0,0,W,Q);dem+=dt;if(dem>.25){dem=0;DS=mep();coZo()}
      var v=1-Math.exp(-dt*4);if(!dt||Math.abs(GX-gx)+Math.abs(GY-gy)>.5){gx+=(GX-gx)*v;gy+=(GY-gy)*v;sang()}soi();
      var gio=10+9*Math.sin(t*.17)+6*Math.sin(t*.43+1);
      for(var k=F.length;k--;){var f=F[k],boi=false;
        if(f.dau){var r=f.dau.e.getBoundingClientRect();f.x=r.left+f.dau.u;f.y=r.top-1;f.dau.t+=dt;if(r.top<30||r.top>Q+60||f.dau.t>f.dau.l){f.thu=false;f.dau=null;f.vx=14}}
        else{f.l+=f.vl*dt*(1.1+Math.abs(f.vy)*.01);f.a+=f.va*dt;f.va*=1-dt*.7;var ng=Math.sin(f.l),can=f.tam&&f.vy<0?1.9:1.5; /* cánh mỏng: nghiêng thì lướt ngang, ngửa thì hãm lại, nên rơi chao như thật */
          f.vx+=((gio*f.z+ng*30)-f.vx)*dt*can;f.vy+=((22+13*Math.abs(Math.cos(f.l)))*f.z*(f.k?1.2:1)-f.vy)*dt*can;var y0=f.y;f.x+=f.vx*dt;f.y+=f.vy*dt;
          if(f.thu&&f.vy>0&&dt)for(var i=0;i<DS.length;i++){var o=DS[i],r2=o.e.getBoundingClientRect(),X=f.x-r2.left,le=Math.min(o.b,r2.height/2)*.75+8;if(X>le&&X<r2.width-le&&y0<=r2.top&&f.y>=r2.top-1){f.dau={e:o.e,u:X,t:0,l:f.tam?R(6,16):R(9,30)};f.a=R(-.35,.35)+(Math.random()<.5?0:Math.PI);f.vx=f.vy=0;break}}
          if(f.y>Q+24||f.x>W+80||f.x<-120)boi=true}
        if(boi){if(f.tam){F.splice(k,1);continue}sinh(f)}
        var dich=!f.dau&&!f.tam&&chu(f.x,f.y,t)?.05:1;f.mo+=(dich-f.mo)*Math.min(1,dt*5);
        var z=f.r,be=f.dau?.42:.30+.70*Math.abs(Math.cos(f.l)),loe=Math.pow(Math.abs(Math.sin(f.l*1.0+.6)),4);x.save();x.translate(f.x,f.y-(f.dau?z*.2:0));x.rotate(f.a);x.scale(1,be);
        if(!f.k){var w=z*2.1;x.globalAlpha=f.mo;x.drawImage(CM[f.s%3][0],-w/2,-w/2,w,w);x.globalAlpha=f.mo*(f.dau?.35:loe);x.drawImage(CM[f.s%3][1],-w/2,-w/2,w,w)}
        else{x.globalAlpha=f.mo*(.45+.55*loe);x.fillStyle=HV[f.s%4];x.beginPath();x.moveTo(-z,-z*.5);x.lineTo(z*.9,-z*.62);x.lineTo(z,z*.42);x.lineTo(-z*.2,z*.6);x.fill()}
        x.restore()}x.globalAlpha=1}
    ve(3);return [c,it?null:vong(ve,25),bo,k&&k.bo]}

  var CO={forest:forest,reef:reef,navy:navy,dusk:dusk,noel:noel,tet:tet},BD={dusk:1,forest:1,noel:1,tet:1}; /* BD: bảng có hiện tượng trên bản đồ Hành trình; các bảng kia do journey3d.js lo */
  function doi(){if(now){var o=now;now=null;o[1]&&o[1]();o[2].forEach(function(f){f()});o[3]&&o[3]();o[0].remove()}
    var v=H.getAttribute('data-pal');if(CO[v]&&(BD[v]||!d.querySelector('.j3d[data-j3d="full"]')))now=CO[v]()}
  doi();d.addEventListener('pal',doi);
})();
