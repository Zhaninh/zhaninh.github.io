/* ===== Chủ đề của từng bảng màu (23/12/2026) =====
   main.js nạp tệp này sau khi trang đã hiện. Mỗi bảng màu có một "nét" riêng, vẽ bằng SVG sinh từ hạt giống cố định (lần nào cũng ra cùng một cảnh):
     clover  thảm cỏ ba lá có đúng một cây bốn lá       forest  rừng ban mai: tán lá, thân cây, dương xỉ, nắng xiên, lá rơi
     dusk    rừng đêm: rừng thông nhiều lớp, đom đóm     reef    rạn san hô: san hô, bọt khí, đàn cá đi ngang
     navy    biển đêm: đảo, thuyền câu, chòm sao cỏ bốn lá, sao băng     noel    Giáng sinh: mũ, dây đèn, thông phủ tuyết, tuyết rơi
   Ba chỗ vẽ: .scene (màn đầu trang chủ), .scene-foot (mép trên chân trang, mọi trang), canvas.fx (vật bay).
   Màu lấy từ biến --t1…--t5, --k1…--k4 trong style.css, không viết mã màu cảnh ở đây. Thêm bảng mới: thêm một mục trong CANH và khối [data-pal]. */
(function(){
var d=document,H=d.documentElement,W=0,EN=matchMedia('(prefers-reduced-motion: reduce)').matches;
var pal=function(){return H.getAttribute('data-pal')||'clover'};
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var n=function(x){return Math.round(x*10)/10};
function P(dd,fill,o){return '<path d="'+dd+'" style="fill:'+(fill||'none')+(o?';'+o:'')+'"/>'}
function S(dd,c,w,o){return '<path d="'+dd+'" style="fill:none;stroke:'+c+';stroke-width:'+n(w)+';stroke-linecap:round;stroke-linejoin:round'+(o?';'+o:'')+'"/>'}
/* đường đồi: nhiều sóng chồng nhau */
function hill(w,y,a,h,r){var p=[r()*6,r()*6,r()*6],s='M0 '+h;for(var x=0;x<=w+20;x+=20)s+='L'+x+' '+n(y+Math.sin(x/w*5+p[0])*a+Math.sin(x/w*11+p[1])*a*.45+Math.sin(x/w*23+p[2])*a*.16);return s+'L'+(w+20)+' '+h+'Z'}
function yHill(w,y,a,seed){var r=rng(seed),p=[r()*6,r()*6,r()*6];return function(x){return y+Math.sin(x/w*5+p[0])*a+Math.sin(x/w*11+p[1])*a*.45+Math.sin(x/w*23+p[2])*a*.16}}

/* ---- cây thông: từng tầng cành rủ, mép răng cưa ---- */
function pine(x,y,h,r,snow,be){var w=h*(be||.38),t=Math.max(5,Math.round(h/20)),L=[],R=[],sn='';
  for(var i=0;i<t;i++){var f=(i+1)/t,yy=y-h+h*.94*f,ww=w*.5*Math.pow(f,.86)*(.86+r()*.28),up=h/t*.55;L.push([x-ww,yy+r()*3],[x-ww*.5,yy-up*.7]);R.push([x+ww*(.92+r()*.16),yy+r()*3],[x+ww*.5,yy-up*.7]);
    if(snow&&(i>0||t<4)){var g=r()<.5?1:-1,a=ww*(.62+r()*.3),e=ww*(.1+r()*.34),q=yy-up*1.5;sn+='M'+n(x+g*a)+' '+n(yy-up*.12)+'Q'+n(x+g*a*.6)+' '+n(yy-up*1.02)+' '+n(x+g*a*.12)+' '+n(q)+'L'+n(x-g*e)+' '+n(q+up*.5)+'q'+n(g*e*.3)+' '+n(up*.34)+' '+n(g*e*.62)+' '+n(up*.08)+'q'+n(g*a*.12)+' '+n(up*.5)+' '+n(g*a*.3)+' '+n(up*.24)+'q'+n(g*a*.1)+' '+n(up*.5)+' '+n(g*a*.28)+' '+n(up*.36)+'Z'}}
  var s='M'+n(x)+' '+n(y-h);R.forEach(function(p){s+='L'+n(p[0])+' '+n(p[1])});s+='L'+n(x+h*.022)+' '+n(y-h*.06)+'V'+n(y+4)+'H'+n(x-h*.022)+'V'+n(y-h*.06);L.reverse().forEach(function(p){s+='L'+n(p[0])+' '+n(p[1])});
  return {d:s+'Z',snow:sn}}
function rows(w,h,y,a,seed,c,from,to,gap,snow){var r=rng(seed),f=yHill(w,y,a,seed),o='',sn='';for(var x=-20+r()*gap;x<w+30;x+=gap*(.5+r()*.9)){var p=pine(x,f(x)+6,from+r()*(to-from),r,snow);o+=p.d;sn+=p.snow}
  return P(o,c)+(snow?P(sn,snow):'')+P(hill(w,y,a,h,rng(seed)),c)}

/* ---- thân cây rừng lá rộng, có cành và vệt vỏ ---- */
function trunk(x,w,h,r,c,bark){var b=(r()-.5)*w*1.1,s='M'+n(x-w/2)+' '+h+'C'+n(x-w*.4+b)+' '+n(h*.62)+' '+n(x-w*.34-b)+' '+n(h*.3)+' '+n(x-w*.3)+' -20H'+n(x+w*.3)+'C'+n(x+w*.36-b)+' '+n(h*.3)+' '+n(x+w*.42+b)+' '+n(h*.62)+' '+n(x+w*.62)+' '+h+'Z',o=P(s,c);
  for(var i=0,k=2+Math.round(r()*2);i<k;i++){var yy=h*(.1+r()*.34),g=r()<.5?-1:1,l=w*(2.2+r()*3);o+=S('M'+n(x)+' '+n(yy)+'Q'+n(x+g*l*.5)+' '+n(yy-l*.2)+' '+n(x+g*l)+' '+n(yy-l*(.55+r()*.4)),c,w*(.16+r()*.12))}
  if(bark)for(i=0;i<w*.7;i++){var by=r()*h,bx=x-w*.26+r()*w*.5;o+=S('M'+n(bx)+' '+n(by)+'q'+n((r()-.5)*5)+' '+n(12+r()*16)+' '+n((r()-.5)*4)+' '+n(26+r()*34),bark,1+r()*1.6,'opacity:'+n(.25+r()*.5))}
  return o}
/* tán lá: chùm lá thật, lớp tối trước, lớp hứng nắng sau */
function canopy(cx,cy,rx,ry,num,r,cols){var o='';cols.forEach(function(c,li){var s='';for(var i=0;i<num;i++){var a=r()*6.283,q=Math.sqrt(r()),x=cx+Math.cos(a)*rx*q*(1-li*.08),y=cy+Math.sin(a)*ry*q-li*ry*.09,l=7+r()*9,t=r()*6.283,ux=Math.cos(t)*l,uy=Math.sin(t)*l;
    s+='M'+n(x-ux)+' '+n(y-uy)+'Q'+n(x-uy*.55)+' '+n(y+ux*.55)+' '+n(x+ux)+' '+n(y+uy)+'Q'+n(x+uy*.55)+' '+n(y-ux*.55)+' '+n(x-ux)+' '+n(y-uy)+'Z'}o+=P(s,c)});return o}
/* dương xỉ */
function fern(x,y,l,a,r,c){var o='M'+n(x)+' '+n(y),pts=[],cur=a,px=x,py=y,k=Math.round(l/7),s='';for(var i=0;i<k;i++){cur+=(a<-1.5708?-1:1)*(.012+i*.0032);px+=Math.cos(cur)*7;py+=Math.sin(cur)*7;pts.push([px,py,cur]);o+='L'+n(px)+' '+n(py)}
  pts.forEach(function(p,i){if(i<2)return;var m=l*.24*Math.sin(Math.min(1,(i+2)/(k*.35))*1.57)*(1-i/k*.94);[-1,1].forEach(function(g){var t=p[2]+g*1.15,ex=p[0]+Math.cos(t)*m,ey=p[1]+Math.sin(t)*m,nx=Math.cos(t+1.57)*m*.17,ny=Math.sin(t+1.57)*m*.17;s+='M'+n(p[0])+' '+n(p[1])+'Q'+n((p[0]+ex)/2+nx)+' '+n((p[1]+ey)/2+ny)+' '+n(ex)+' '+n(ey)+'Q'+n((p[0]+ex)/2-nx)+' '+n((p[1]+ey)/2-ny)+' '+n(p[0])+' '+n(p[1])+'Z'})});
  return S(o,c,1.6)+P(s,c)}
function ferns(x0,x1,y,num,l0,l1,r,cols){var o='';for(var i=0;i<num;i++){var x=x0+r()*(x1-x0),c=cols[Math.floor(r()*cols.length)],m=3+Math.floor(r()*3);for(var j=0;j<m;j++)o+=fern(x,y+r()*8,l0+r()*(l1-l0),-1.5708+(j-(m-1)/2)*.52+(r()-.5)*.2,r,c)}return o}

/* ---- san hô ---- */
function br(x,y,a,l,w,k,r,acc){var ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;(acc[k]=acc[k]||{d:'',w:w}).d+='M'+n(x)+' '+n(y)+'Q'+n(x+Math.cos(a+.25*(r()-.5))*l*.6)+' '+n(y+Math.sin(a)*l*.55)+' '+n(ex)+' '+n(ey);if(k>0){var c=2+(r()<.4?1:0);for(var i=0;i<c;i++)br(ex,ey,a+(i-(c-1)/2)*(.62+r()*.3)+(r()-.5)*.24,l*(.7+r()*.16),w*.74,k-1,r,acc)}}
function branch(x,y,h,r,c,tip){var acc=[],o='',m=3;for(var i=0;i<m;i++)br(x+(i-1)*h*.06,y,-1.5708+(i-1)*.42+(r()-.5)*.12,h*.3,h*.075,3,r,acc);for(i=acc.length-1;i>=0;i--)o+=S(acc[i].d,c,acc[i].w);return o+(tip?S(acc[0].d,tip,acc[0].w*.45,'stroke-dasharray:.1 '+n(h*.09)):'')}
function table(x,y,w,r,c,c2){var h=w*.36,o=P('M'+n(x-w*.07)+' '+n(y)+'C'+n(x-w*.05)+' '+n(y-h*.6)+' '+n(x-w*.2)+' '+n(y-h*.8)+' '+n(x-w*.5)+' '+n(y-h)+'H'+n(x+w*.5)+'C'+n(x+w*.2)+' '+n(y-h*.8)+' '+n(x+w*.06)+' '+n(y-h*.6)+' '+n(x+w*.09)+' '+n(y)+'Z',c2),s='';for(var i=0;i<w/5;i++){var bx=x-w*.5+i*5+r()*2;s+='M'+n(bx)+' '+n(y-h+2)+'v'+n(-5-r()*7)}return o+S(s,c,4.4)}
function brain(x,y,w,r,c,c2){var h=w*.62,s='';for(var i=1;i<6;i++){var k=i/6;s+='M'+n(x-w*.5*Math.cos(k*1.4))+' '+n(y-h*k*.86);for(var j=1;j<=8;j++)s+='q'+n(w*.5*Math.cos(k*1.4)/8)+' '+n((j%2?-1:1)*w*.05)+' '+n(w*Math.cos(k*1.4)/8)+' 0'}return P('M'+n(x-w/2)+' '+n(y)+'C'+n(x-w*.52)+' '+n(y-h*1.3)+' '+n(x+w*.52)+' '+n(y-h*1.3)+' '+n(x+w/2)+' '+n(y)+'Z',c)+S(s,c2,2)}
function tube(x,y,h,r,c,c2){var o='';for(var i=0;i<4;i++){var tx=x+(i-1.5)*h*.2,th=h*(.55+r()*.45),tw=h*.085;o+=P('M'+n(tx-tw)+' '+n(y)+'L'+n(tx-tw*1.25)+' '+n(y-th)+'H'+n(tx+tw*1.25)+'L'+n(tx+tw)+' '+n(y)+'Z',c)+'<ellipse cx="'+n(tx)+'" cy="'+n(y-th)+'" rx="'+n(tw*1.25)+'" ry="'+n(tw*.5)+'" style="fill:'+c2+'"/>'}return o}
function reefRow(x0,x1,y,step,h,r,cols,simple){var o='';for(var x=x0+r()*step*.6;x<x1;x+=step*(.7+r()*.6)){var t=r(),q=h*(.6+r()*.6),c=simple?cols[0]:cols[Math.floor(r()*cols.length)],c2=simple?cols[0]:'color-mix(in srgb,'+c+' 68%,var(--t5))',tip=simple?null:'color-mix(in srgb,'+c+' 45%,#fff)';o+=t<.5?branch(x,y+4,q,r,c,tip):t<.62?table(x,y+4,q*.95,r,c,c2):t<.84?brain(x,y+4,q*.9,r,c,c2):tube(x,y+4,q*.75,r,c,c2)}return o}

/* ---- cỏ ba lá, bốn lá: lá hình tim có vệt sáng chữ V như cỏ thật ---- */
function clover(x,y,h,k,rad,lean,c,v,st){var tx=x+lean,ty=y-h,o=S('M'+n(x)+' '+n(y)+'Q'+n(x+lean*.2)+' '+n(y-h*.6)+' '+n(tx)+' '+n(ty),st,Math.max(1.2,rad*.11)),s='',b;
  for(var i=0;i<k;i++){var a=-90+(k===4?45:0)+i*360/k,q='rotate('+a+' '+n(tx)+' '+n(ty)+')',R=rad;b=k===4?.78:.95;s+='<g transform="'+q+'"><path d="M'+n(tx)+' '+n(ty)+'C'+n(tx+R*.3)+' '+n(ty-R*.5*b)+' '+n(tx+R*.62)+' '+n(ty-R*.92*b)+' '+n(tx+R*.98)+' '+n(ty-R*.66*b)+'C'+n(tx+R*1.22)+' '+n(ty-R*.46*b)+' '+n(tx+R*1.12)+' '+n(ty-R*.14*b)+' '+n(tx+R*.9)+' '+n(ty)+'C'+n(tx+R*1.12)+' '+n(ty+R*.14*b)+' '+n(tx+R*1.22)+' '+n(ty+R*.46*b)+' '+n(tx+R*.98)+' '+n(ty+R*.66*b)+'C'+n(tx+R*.62)+' '+n(ty+R*.92*b)+' '+n(tx+R*.3)+' '+n(ty+R*.5*b)+' '+n(tx)+' '+n(ty)+'Z" style="fill:'+c+'"/><path d="M'+n(tx+R*.42)+' '+n(ty-R*.38*b)+'Q'+n(tx+R*.76)+' '+n(ty-R*.18*b)+' '+n(tx+R*.6)+' '+n(ty)+'Q'+n(tx+R*.76)+' '+n(ty+R*.18*b)+' '+n(tx+R*.42)+' '+n(ty+R*.38*b)+'" style="fill:none;stroke:'+v+';stroke-width:'+n(R*.12)+';stroke-linecap:round;opacity:.7"/></g>'}
  return o+'<g transform="translate(0 '+n(ty*.24)+') scale(1 .76)">'+s+'</g>'}
function meadow(w,y,h0,h1,gap,r,lucky){var o='',cs=['var(--t2)','var(--t3)','var(--t4)'],L=[];for(var x=-10;x<w+10;x+=gap*(.4+r()*.9))L.push([x,h0+r()*(h1-h0),r(),r()]);L.sort(function(a,b){return b[1]-a[1]});
  L.forEach(function(p){var i=Math.min(2,Math.floor((1-(p[1]-h0)/(h1-h0||1))*3));o+=clover(p[0],y+6,p[1],3,(7+p[2]*8)*(1.25-i*.16),(p[3]-.5)*26,cs[i],'var(--t1)',cs[Math.min(2,i+1)])});
  if(lucky!=null)o+='<g class="lucky">'+clover(lucky,y+6,h1*1.2,4,19,9,'var(--k1)','var(--k2)','var(--t4)')+'</g>';return o}

/* ---- đảo và thuyền ---- */
function isle(x,y,w,h,r,c){var s='M'+n(x)+' '+n(y),k=9;for(var i=1;i<k;i++){var f=i/k;s+='L'+n(x+w*f+(r()-.5)*w*.04)+' '+n(y-h*Math.pow(Math.sin(f*3.1416),.8)*(.62+r()*.42))}return P(s+'L'+n(x+w)+' '+n(y)+'Z',c,'stroke:'+c+';stroke-width:6;stroke-linejoin:round')}
function boat(x,y,k){return '<g transform="translate('+n(x)+' '+n(y)+') scale('+k+')"><g class="boat"><path d="M-34 -8C-30 4 -20 8 0 8S30 4 38 -11C24 -4 -18 -3 -34 -8Z" style="fill:var(--t5)"/><path d="M-6 -5V-34M-6 -30L14 -18" style="fill:none;stroke:var(--t5);stroke-width:2.4"/><path d="M-22 -6V-17H-8V-5Z" style="fill:var(--t5)"/><circle cx="14" cy="-15" r="15" style="fill:var(--k1);opacity:.22"/><circle cx="14" cy="-15" r="3.6" style="fill:var(--k1)"/></g><path d="M8 14h13M5 20h19M9 26h11" style="fill:none;stroke:var(--k1);stroke-width:2;stroke-linecap:round;opacity:.55"/></g>'}
/* chòm sao nối thành cỏ bốn lá */
function chom(cx,cy,R){var pts=[],s='',o='';for(var q=0;q<4;q++){var a=q*1.5708+.785;[[.0,0],[.72,-.42],[1.06,-.3],[.92,0],[1.06,.3],[.72,.42],[.0,0]].forEach(function(p,i){var x=cx+R*(p[0]*Math.cos(a)-p[1]*Math.sin(a)),y=cy+R*(p[0]*Math.sin(a)+p[1]*Math.cos(a));s+=(i?'L':'M')+n(x)+' '+n(y);if(i>0&&i<6)pts.push([x,y])})}
  s+='M'+n(cx)+' '+n(cy)+'Q'+n(cx+R*.1)+' '+n(cy+R*1)+' '+n(cx-R*.35)+' '+n(cy+R*1.75);pts.push([cx,cy],[cx-R*.35,cy+R*1.75]);pts.forEach(function(p,i){o+='<circle class="tw n'+i%4+'" cx="'+n(p[0])+'" cy="'+n(p[1])+'" r="'+(i%5===2?2.6:1.7)+'" style="fill:var(--k2)"/>'});return '<g class="chom">'+S(s,'var(--k2)',1,'opacity:.34')+o+'</g>'}

/* ---- dây đèn ---- */
function lights(w,y,r){var o='',b='',step=Math.max(150,w/Math.round(w/230)),cs=['--k1','--k2','--k3','--k4'],i=0;for(var x=0;x<w;x+=step){var s=26+r()*12;o+='M'+n(x)+' '+y+'Q'+n(x+step/2)+' '+n(y+s*2)+' '+n(x+step)+' '+y;for(var k=1;k<8;k++){var t=k/8,bx=x+step*t,by=y+4*s*t*(1-t),c='var('+cs[i++%4]+')';b+='<g class="bong n'+i*3%4+'"><circle cx="'+n(bx)+'" cy="'+n(by+11)+'" r="13" style="fill:'+c+';opacity:.2"/><rect x="'+n(bx-2.2)+'" y="'+n(by-1)+'" width="4.4" height="5" rx="1" style="fill:var(--t5)"/><path d="M'+n(bx-3.4)+' '+n(by+4)+'C'+n(bx-6.4)+' '+n(by+10)+' '+n(bx-3)+' '+n(by+17)+' '+n(bx)+' '+n(by+19)+'C'+n(bx+3)+' '+n(by+17)+' '+n(bx+6.4)+' '+n(by+10)+' '+n(bx+3.4)+' '+n(by+4)+'Z" style="fill:'+c+'"/><path d="M'+n(bx-2)+' '+n(by+7)+'q-1.6 3 0 6" style="fill:none;stroke:#fff;stroke-width:1.3;stroke-linecap:round;opacity:.8"/></g>'}}
  return S(o,'var(--t5)',1.8)+b}
/* cây thông Noel trang trí */
function xmas(x,y,h,r){var p=pine(x,y,h,r,true,.56),o=P(p.d,'var(--k5)')+P(p.snow,'var(--snow)','opacity:.92'),t=Math.max(5,Math.round(h/20)),cs=['--k1','--k2','--k4'],i=0;
  for(var k=1;k<t;k++){var f=(k+.75)/t,ww=h*.25*Math.pow(f,.86),yy=y-h+h*.94*f;for(var j=-1;j<=1;j++){if(k<2&&j||r()<.12)continue;var bx=x+j*ww*.62+(r()-.5)*8;o+='<g class="bong n'+i*3%4+'"><circle cx="'+n(bx)+'" cy="'+n(yy)+'" r="9" style="fill:var('+cs[i%3]+');opacity:.22"/><circle cx="'+n(bx)+'" cy="'+n(yy)+'" r="4.2" style="fill:var('+cs[i++%3]+')"/></g>'}}
  var sy=y-h-4,st='';for(k=0;k<10;k++){var a=-1.5708+k*.62832,R=k%2?5.4:13;st+=(k?'L':'M')+n(x+Math.cos(a)*R)+' '+n(sy+Math.sin(a)*R)}return o+'<circle cx="'+n(x)+'" cy="'+n(sy)+'" r="26" style="fill:var(--k2);opacity:.2"/>'+P(st+'Z','var(--k2)')}
function gift(x,y,s,c,c2){return '<g transform="translate('+n(x)+' '+n(y)+') scale('+s+')"><rect x="-22" y="-30" width="44" height="32" rx="2" style="fill:'+c+'"/><rect x="-25" y="-38" width="50" height="11" rx="2" style="fill:'+c+'"/><rect x="-25" y="-28" width="50" height="3" style="fill:var(--t5);opacity:.25"/><rect x="-4" y="-38" width="8" height="40" style="fill:'+c2+'"/><path d="M0 -38C-16 -56 -24 -42 0 -38C24 -42 16 -56 0 -38Z" style="fill:none;stroke:'+c2+';stroke-width:4.5;stroke-linejoin:round"/></g>'}

/* ---- từng cảnh: trả về danh sách lớp [độ sâu, nội dung]; m = lề ngoài khối nội dung ---- */
var CANH={
  clover:{hero:function(w,h,m){var r=rng(11),o=meadow(w,h-6,16,58,w<600?17:19,r,w<600?w*.82:w-m*.62);return [[0,o+P(hill(w,h-7,3,h,rng(3)),'var(--band)')]]},
    foot:function(w,h){return meadow(w,h,12,46,17,rng(5),w*.5)}},
  forest:{hero:function(w,h,m){var r=rng(23),o='',i,s=w<600;
      var ray='';for(i=0;i<5;i++){var x=w*(.42+i*.14),q=36+r()*70;ray+='<path d="M'+n(x)+' -10L'+n(x+q)+' -10L'+n(x+q-h*.62)+' '+h+'L'+n(x-h*.62-q*.7)+' '+h+'Z" style="fill:url(#nang)"/>'}ray='<g style="filter:blur(9px)">'+ray+'</g>'
      for(i=0;i<(s?6:15);i++)o+=trunk((i+.3+r()*.5)*w/(s?6:15),8+r()*13,h,r,'var(--t1)');
      var a='';if(!s)for(i=0;i<4;i++){a+=trunk(m*(.1+i*.26)+r()*14,13+r()*12,h,r,'var(--t2)');a+=trunk(w-m*(.08+i*.26)-r()*14,13+r()*12,h,r,'var(--t2)')}
      a+=canopy(s?0:m*.2,s?20:40,s?130:m*1.25+40,s?66:120,s?90:230,r,['var(--t2)','var(--t3)'])+canopy(s?w:w-m*.2,s?10:30,s?130:m*1.3+60,s?70:132,s?90:250,r,['var(--t2)','var(--t3)']);
      var b='';if(!s){b+=trunk(m*.13,30+m*.1,h,r,'var(--t5)','var(--k3)')+trunk(w-m*.1,34+m*.12,h,r,'var(--t5)','var(--k3)')}
      b+=canopy(s?-10:m*.05,s?-6:0,s?90:m*.95+20,s?44:86,s?80:210,r,['var(--t5)','var(--t4)','var(--k1)'])+canopy(s?w+10:w-m*.04,s?-10:-6,s?90:m*1+30,s?46:92,s?80:220,r,['var(--t5)','var(--t4)','var(--k1)']);
      var g=ferns(0,w,h-4,s?9:Math.round(w/70),26,46,r,['var(--t2)','var(--t3)'])+(s?'':ferns(0,m*1.05,h-2,8,56,104,r,['var(--t4)','var(--t3)','var(--t5)'])+ferns(w-m*1.05,w,h-2,8,56,108,r,['var(--t4)','var(--t3)','var(--t5)']));
      return [[.05,'<defs><linearGradient id="nang" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--k2)" stop-opacity=".62"/><stop offset="1" stop-color="var(--k2)" stop-opacity="0"/></linearGradient></defs>'+o+ray],[.1,a],[.16,b],[0,g+P(hill(w,h-9,4,h,rng(3)),'var(--band)')]]},
    foot:function(w,h){var r=rng(31),k=w<600?.62:1;return ferns(0,w,h+4,Math.round(w/40),44*k,84*k,r,['var(--t2)','var(--t3)'])+ferns(0,w,h+8,Math.round(w/54),34*k,66*k,r,['var(--t4)','var(--t5)','var(--t3)'])}},
  dusk:{hero:function(w,h,m){var s=w<600,r=rng(41),b='';if(!s){[.16,.62].forEach(function(f,i){b+=trunk(m*f,(i?14:34)+m*.05,h,r,'var(--t5)');b+=trunk(w-m*(f-.02),(i?16:38)+m*.05,h,r,'var(--t5)')});b+=canopy(m*.1,-6,m*.9+20,64,190,r,['var(--t5)'])+canopy(w-m*.1,-8,m*.9+30,70,200,r,['var(--t5)'])}
      return [[.03,rows(w,h,h*.74,26,51,'var(--t1)',90,190,30)],[.06,rows(w,h,h*.84,20,57,'var(--t2)',80,170,34)],[.1,rows(w,h,h*.93,12,63,'var(--t3)',60,130,40)],[.15,b+ferns(0,w,h,s?8:Math.round(w/80),24,54,r,['var(--t5)'])]]},
    foot:function(w,h){return rows(w,h,h*.95,5,71,'var(--t2)',40,92,24)+rows(w,h,h*1,3,77,'var(--t3)',26,58,30)}},
  reef:{hero:function(w,h,m){var s=w<600,r=rng(61),C=['var(--k1)','var(--k2)','var(--k3)','var(--k4)'],ray='';for(var i=0;i<7;i++){var x=w*(i*.15+r()*.1),q=16+r()*70;ray+='<path d="M'+n(x)+' -10h'+n(q)+'L'+n(x+q*2.4)+' '+n(h*.8)+'H'+n(x-q*.6)+'Z" style="fill:url(#nuoc)"/>'}
      var f=s?.62:1;ray='<g style="filter:blur(16px)">'+ray+'</g>';return [[.03,'<defs><linearGradient id="nuoc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'+ray],[.06,P(hill(w,h-52,14,h,rng(7)),'var(--t1)')+reefRow(0,w,h-52,70*f,86*f,r,['var(--t1)'],true)],[.1,P(hill(w,h-26,9,h,rng(9)),'var(--t2)')+reefRow(0,w,h-26,90*f,62*f,r,['var(--t2)'],true)],
        [0,(s?'':reefRow(m*.12,m*1.05,h-10,54,104,r,C)+reefRow(w-m*1.02,w-m*.1,h-10,54,108,r,C))+reefRow(0,w,h-8,s?74:150,34,r,C)+P(hill(w,h-9,4,h,rng(3)),'var(--band)')]]},
    foot:function(w,h){var r=rng(67);return reefRow(0,w,h,84,64,r,['var(--t2)'],true)+reefRow(0,w,h+2,110,52,r,['var(--k1)','var(--k2)','var(--k3)','var(--k4)'])}},
  navy:{hero:function(w,h,m){var s=w<600,r=rng(83),o='',i,y=h-(s?52:74);for(i=0;i<(s?60:190);i++){var q=r(),sx=r()*w,sy=r()*y*.96;if(s?sy>330&&sy<700&&sx>16&&sx<w-16:sx>m-10&&sx<m+560&&sy>150&&sy<600)continue;o+='<circle'+(q>.8?' class="tw n'+i%4+'" style="fill:var(--k2)"':' style="fill:var(--k2);opacity:'+n(.25+q*.5)+'"')+' cx="'+n(sx)+'" cy="'+n(sy)+'" r="'+n(.6+q*q*1.5)+'"/>'}
      o+=s?chom(w*.86,150,24):chom(w-m*.5,h*.36,Math.min(62,m*.3));
      var e=isle(w*-.03,y,w*.2,s?46:92,r,'var(--t2)')+isle(w*.13,y,w*.13,s?26:46,r,'var(--t1)')+isle(w*.72,y,w*.14,s?28:52,r,'var(--t1)')+isle(w*.82,y,w*.24,s?50:104,r,'var(--t2)'),sea='<rect x="0" y="'+n(y-1)+'" width="'+w+'" height="'+(h-y+2)+'" style="fill:url(#bien)"/>',ln='';for(i=0;i<w/26;i++){var ly=y+6+r()*(h-y-16);ln+='M'+n(r()*w)+' '+n(ly)+'h'+n(10+r()*34)}
      return [[.03,'<defs><linearGradient id="bien" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--t3)"/><stop offset="1" stop-color="var(--band)"/></linearGradient></defs>'+o],[.07,e],[0,sea+S(ln,'var(--t1)',1.4,'opacity:.7')+boat(s?w*.3:w*.205,y+16,s?.8:1.15)]]},
    foot:function(w,h){var r=rng(89);return isle(-w*.04,h,w*.2,h*.62,r,'var(--t2)')+isle(w*.3,h,w*.12,h*.3,r,'var(--t1)')+isle(w*.62,h,w*.1,h*.26,r,'var(--t1)')+isle(w*.8,h,w*.26,h*.7,r,'var(--t2)')+boat(w*.52,h-6,.95)}},
  noel:{hero:function(w,h,m){var s=w<600,r=rng(97),o='';for(var i=0;i<(s?40:110);i++)o+='<circle cx="'+n(r()*w)+'" cy="'+n(r()*h*.6)+'" r="'+n(.6+r()*1.1)+'" style="fill:var(--snow);opacity:'+n(.2+r()*.4)+'"/>';
      var f=yHill(w,h-30,11,3),near=P(hill(w,h-30,11,h,rng(3)),'var(--band)')+S(hill(w,h-30,11,h,rng(3)).replace(/^M0 [\d.]+L/,'M').replace(/L[\d.]+ [\d.]+Z$/,''),'#fff',3),t='';
      if(!s){var tx=Math.max(m*.5,88);t+=xmas(tx,f(tx)+8,Math.min(330,170+m*.75),r);var p2=pine(m*1.02,f(m)+8,120,r,true);t+=P(p2.d,'var(--t4)')+P(p2.snow,'var(--snow)');[[w-m*.3,250],[w-m*.78,170],[w-m*1.05,104]].forEach(function(q){var p=pine(q[0],f(q[0])+8,q[1],r,true);t+=P(p.d,'var(--t4)')+P(p.snow,'var(--snow)')});t=t+near+gift(tx+62,f(tx+62)+10,1,'var(--k1)','var(--k2)')+gift(tx+104,f(tx+104)+12,.74,'var(--k3)','var(--k4)')}
      else{t=xmas(w*.11,f(w*.11)+8,104,r);[[w*.9,88],[w*.78,58]].forEach(function(q){var p=pine(q[0],f(q[0])+8,q[1],r,true);t+=P(p.d,'var(--t4)')+P(p.snow,'var(--snow)')});t+=near}
      return [[.03,o+rows(w,h,h*.8,24,51,'var(--t1)',90,190,30)],[.07,rows(w,h,h*.885,16,57,'var(--t2)',70,150,36)],[0,t]]},
    foot:function(w,h){var r=rng(101),f=yHill(w,h-12,5,3),o='',L=[],k=w<600?.6:1;for(var x=-10;x<w+20;x+=(26+r()*r()*230)*k)if(Math.abs(x-w*.5)>70*k)L.push([x,(44+r()*62)*k]);L.sort(function(a,b){return b[1]-a[1]});L.forEach(function(q){var p=pine(q[0],f(q[0])+7,q[1],r,true,.46);o+=P(p.d,q[1]>80*k?'var(--t1)':'var(--t3)')+P(p.snow,'var(--snow)')});return o+P(hill(w,h-12,5,h,rng(3)),'#fff')+gift(w*.5-16,f(w*.5)+6,.95*k,'var(--k1)','var(--k2)')+gift(w*.5+26*k,f(w*.5)+8,.68*k,'var(--k3)','var(--k4)')}}
};

/* ---- mũ Noel: vẽ theo toạ độ điểm ảnh của ảnh chân dung (760 × 1000) và mang đúng lớp biến đổi của ảnh, nên ảnh đi đâu mũ đi đó ---- */
function hat(){var r=rng(7),fur='',B=[];for(var i=0;i<=46;i++){var t=i/46,x=270+t*322,y=168-Math.sin(t*3.1416)*46+(t-.5)*-6;B.push([x,y])}
  function blobs(dy,rr,c,j){var s='';B.forEach(function(b,i){var q=rr*(.8+r()*.4),e=Math.min(1,.62+Math.sin(i/46*3.1416)*.5);s+='<circle cx="'+n(b[0]+(r()-.5)*8)+'" cy="'+n(b[1]+dy+(r()-.5)*j)+'" r="'+n(q*e)+'" style="fill:'+c+'"/>'});return s}
  fur=blobs(9,29,'#B9C6CF',8)+blobs(2,28,'#DCE5EA',8)+blobs(-5,25,'#F3F7F9',9)+blobs(-12,17,'#FFFFFF',10);
  var pom='';for(i=0;i<34;i++){var a=r()*6.28,q=Math.sqrt(r())*30;pom+='<circle cx="'+n(652+Math.cos(a)*q)+'" cy="'+n(150+Math.sin(a)*q)+'" r="'+n(12+r()*7)+'" style="fill:'+(Math.sin(a)*q>9?'#C3D0D8':Math.sin(a)*q>-6?'#E8EEF2':'#FFFFFF')+'"/>'}
  return '<svg viewBox="0 0 760 1000" aria-hidden="true"><defs><linearGradient id="hg1" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="#EF3E4F"/><stop offset=".45" stop-color="#CF1F33"/><stop offset="1" stop-color="#8E0F21"/></linearGradient><linearGradient id="hg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E23447"/><stop offset="1" stop-color="#9C1326"/></linearGradient><filter id="hm" x="-20%" y="-60%" width="140%" height="260%"><feGaussianBlur stdDeviation="9"/></filter></defs>'
   +'<path d="M306 196C350 164 390 158 432 158S520 166 562 192C540 184 500 184 432 182S330 188 306 196Z" style="fill:#1A0F0C;opacity:.55;filter:url(#hm)"/>'
   +'<path d="M284 160C282 92 306 10 366 -38C410 -72 478 -78 536 -44C602 -6 650 62 662 140C640 150 624 146 614 134C602 104 588 84 568 72C580 100 584 132 580 162C480 120 380 118 284 160Z" style="fill:url(#hg1)"/>'
   +'<path d="M568 72C546 34 512 10 470 0C520 -2 574 26 604 74C616 94 624 114 630 142C622 144 617 140 614 134C602 104 588 84 568 72Z" style="fill:url(#hg2)"/>'
   +'<path d="M568 72C552 44 520 14 476 2" style="fill:none;stroke:#6F0A19;stroke-width:5;stroke-linecap:round;opacity:.5"/><path d="M330 118C338 62 362 18 402 -10M396 104C404 60 424 26 452 6M500 108C508 82 510 60 504 40" style="fill:none;stroke:#7E0D1D;stroke-width:7;stroke-linecap:round;opacity:.28"/><path d="M312 104C322 54 346 6 384 -24" style="fill:none;stroke:#FF8C95;stroke-width:9;stroke-linecap:round;opacity:.5"/>'
   +fur+pom+'</svg>'}

/* ---- vật bay: một canvas cho mọi bảng ---- */
var cv=null,x2=null,K=1,run=0,Q=[],heroB=0,footT=1e9;
function sprite(c0,c1,s){var c=d.createElement('canvas');c.width=c.height=s;var x=c.getContext('2d'),g=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,c0);g.addColorStop(.18,c1);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,s,s);return c}
var FX={
  noel:{n:function(){return Math.round(Math.min(120,innerWidth/11))},mk:function(i){return {x:Math.random(),y:Math.random(),r:.8+Math.random()*Math.random()*4,p:Math.random()*6.3,v:.03+Math.random()*.05}},
    ve:function(f,t,dt,w,h){f.y+=f.v*dt*(1+f.r*.22);if(f.y>1.03){f.y=-.03;f.x=Math.random()}var X=(f.x+Math.sin(t/2400+f.p)*.014)*w,Y=f.y*h,toi=Y<heroB||Y>footT;x2.globalAlpha=toi?.55+f.r*.09:.5;x2.fillStyle=toi?'#fff':'#B9D0DC';x2.beginPath();x2.arc(X,Y,f.r,0,6.3);x2.fill()}},
  dusk:{n:function(){return innerWidth<600?7:15},mk:function(i){return {x:.04+Math.random()*.92,y:.3+Math.random()*.66,p:Math.random()*6.3,q:Math.random()*6.3,s:.5+Math.random()*.7,nghi:Math.random()*14000,song:0}},
    ve:function(f,t,dt,w,h){if(EN){f.a=f.p>3?.7:0}else{if(!f.bat)f.bat=t+f.nghi*.4;if(t<f.bat)return;var u=(t-f.bat)/f.s/9000;if(u>=1){f.bat=t+3000+Math.random()*13000;f.x=.04+Math.random()*.92;f.y=.28+Math.random()*.68;return}f.a=Math.sin(u*3.1416)*(.35+.65*Math.pow(Math.max(0,Math.sin(t/640/f.s+f.p)),2))}
      var X=(f.x+Math.sin(t/3100+f.p)*.022+Math.sin(t/1300+f.q)*.006)*w,Y=(f.y+Math.cos(t/2700+f.q)*.03)*h,s=15*f.s+7;if(!FX.dusk.sp)FX.dusk.sp=sprite('rgba(255,255,224,1)','rgba(226,242,120,.78)',64);x2.globalAlpha=f.a||0;x2.drawImage(FX.dusk.sp,X-s,Y-s,s*2,s*2)}},
  forest:{n:function(){return innerWidth<600?3:6},mk:function(i){return {x:Math.random(),bat:i*2600+Math.random()*3000,p:Math.random()*6.3,s:7+Math.random()*5,c:i%3}},
    ve:function(f,t,dt,w,h){if(EN||t<f.bat)return;var u=(t-f.bat)/15000;if(u>=1){f.bat=t+4000+Math.random()*12000;f.x=Math.random();return}var X=(f.x+Math.sin(u*9+f.p)*.03-u*.08)*w,Y=(-.04+u*1.1)*h;x2.save();x2.globalAlpha=Math.min(1,u*12,(1-u)*8)*.92;x2.translate(X,Y);x2.rotate(Math.sin(u*14+f.p)*1.1+u*3);x2.scale(1,.35+.65*Math.abs(Math.cos(u*11+f.p)));x2.fillStyle=FX.mau[f.c];x2.beginPath();x2.moveTo(-f.s,0);x2.quadraticCurveTo(0,-f.s*.75,f.s,0);x2.quadraticCurveTo(0,f.s*.75,-f.s,0);x2.fill();x2.restore()},mau:['--t3','--k1','--k4']},
  clover:{n:function(){return innerWidth<600?1:2},mk:function(i){return {x:Math.random(),bat:3000+i*9000+Math.random()*4000,p:Math.random()*6.3,s:6+Math.random()*3,c:i%2}},
    ve:function(f,t,dt,w,h){if(EN||t<f.bat)return;var u=(t-f.bat)/17000;if(u>=1){f.bat=t+9000+Math.random()*12000;f.x=Math.random();return}var X=(f.x+Math.sin(u*8+f.p)*.03)*w,Y=(-.04+u*1.1)*h;x2.save();x2.globalAlpha=Math.min(1,u*12,(1-u)*8)*.8;x2.translate(X,Y);x2.rotate(u*4+f.p);x2.fillStyle=FX.mau[f.c];for(var k=0;k<4;k++){x2.rotate(1.5708);x2.beginPath();x2.moveTo(0,0);x2.bezierCurveTo(f.s*.35,-f.s*.75,f.s*1.12,-f.s*.7,f.s*.98,0);x2.bezierCurveTo(f.s*1.12,f.s*.7,f.s*.35,f.s*.75,0,0);x2.fill()}x2.restore()},mau:['--t3','--t2']},
  reef:{n:function(){return innerWidth<600?12:26},mk:function(i){if(i<9)return {ca:1,i:i,bat:2500,p:Math.random()*6.3,dy:(i%3-1)*.022+Math.random()*.012,dx:i*.016+Math.random()*.01,s:7+Math.random()*4};return {x:(i%4)*.27+.05+Math.random()*.03,bat:Math.random()*9000,p:Math.random()*6.3,r:2+Math.random()*4.5}},
    ve:function(f,t,dt,w,h){if(EN)return;if(f.ca){var G=FX.reef;if(!G.bat||t>G.bat+30000){G.bat=t+(G.bat?9000:1800);G.y=.16+Math.random()*.5;G.g=Math.random()<.5?-1:1}var u=(t-G.bat)/19000;if(u<0||u>1)return;var X=G.g>0?(u*1.5-.2-f.dx)*w:(1.2-u*1.5+f.dx)*w,Y=(G.y+f.dy+Math.sin(t/900+f.p)*.006)*h,s=f.s;x2.save();x2.translate(X,Y);x2.scale(G.g,1);x2.globalAlpha=.9;x2.fillStyle=FX.mau[0];x2.beginPath();x2.moveTo(s,0);x2.quadraticCurveTo(0,-s*.72,-s*.8,0);x2.quadraticCurveTo(0,s*.72,s,0);x2.fill();var v=Math.sin(t/110+f.p)*s*.18;x2.beginPath();x2.moveTo(-s*.66,0);x2.lineTo(-s*1.35,-s*.44+v);x2.lineTo(-s*1.12,v*.6);x2.lineTo(-s*1.35,s*.44+v);x2.fill();x2.fillStyle=FX.mau[1];x2.beginPath();x2.arc(s*.52,-s*.1,s*.1,0,6.3);x2.fill();x2.restore();return}
      if(t<f.bat)return;var q=(t-f.bat)/9000;if(q>=1){f.bat=t+Math.random()*8000;return}var bx=(f.x+Math.sin(q*12+f.p)*.004)*w,by=(1.02-q*1.05)*h,br=f.r*(.7+q*.5);x2.globalAlpha=Math.min(1,q*8,(1-q)*5)*.75;x2.lineWidth=1.3;x2.strokeStyle=FX.mau[2];x2.fillStyle='rgba(255,255,255,.35)';x2.beginPath();x2.arc(bx,by,br,0,6.3);x2.fill();x2.stroke();x2.fillStyle='#fff';x2.beginPath();x2.arc(bx-br*.35,by-br*.35,br*.22,0,6.3);x2.fill()},mau:['--k1','--t5','--t2']},
  navy:{n:function(){return 1},mk:function(){return {bat:3500}},
    ve:function(f,t,dt,w,h){if(EN||t<f.bat)return;if(!f.x){f.x=.25+Math.random()*.7;f.y=.04+Math.random()*.22;f.l=.16+Math.random()*.1}var u=(t-f.bat)/1100;if(u>=1){f.bat=t+7000+Math.random()*12000;f.x=0;return}var X=(f.x-u*f.l)*w,Y=f.y*h+u*f.l*w*.42,L=120*Math.sin(u*3.14),g=x2.createLinearGradient(X,Y,X+L,Y-L*.42);g.addColorStop(0,'rgba(255,246,220,.95)');g.addColorStop(1,'rgba(255,246,220,0)');x2.globalAlpha=1;x2.strokeStyle=g;x2.lineWidth=2;x2.lineCap='round';x2.beginPath();x2.moveTo(X,Y);x2.lineTo(X+L,Y-L*.42);x2.stroke()}}
};
function fx(p){run++;var F=FX[p];if(!F){if(cv){cv.remove();cv=null}return}
  if(!cv){cv=d.createElement('canvas');cv.className='fx';cv.setAttribute('aria-hidden','true');d.body.appendChild(cv);x2=cv.getContext('2d')}
  kich();Q=[];for(var i=0,k=F.n();i<k;i++)Q.push(F.mk(i));if(F.mau){var cs=getComputedStyle(H);FX.mau=F.mau.map(function(v){return cs.getPropertyValue(v).trim()||'#888'})}FX.reef.bat=0;
  var my=run,t0=0,b0=performance.now();function ve(t){if(my!==run||!cv)return;if(!EN)requestAnimationFrame(ve);if(d.hidden){t0=t;return}var dt=Math.min(.05,(t-t0)/1000||0);t0=t;x2.setTransform(K,0,0,K,0,0);x2.globalAlpha=1;x2.clearRect(0,0,innerWidth,innerHeight);
    var a=d.querySelector('.scene'),f=d.querySelector('.foot');heroB=a?a.getBoundingClientRect().bottom-34:-1;footT=f?f.getBoundingClientRect().top:1e9;Q.forEach(function(q){F.ve(q,t-b0,dt,innerWidth,innerHeight)})}
  if(EN)ve(b0+4000);else requestAnimationFrame(ve)}
function kich(){if(!cv)return;K=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*K;cv.height=innerHeight*K}

/* ---- ảnh trên nền tối: tự soi mép từng ảnh. Ảnh trong suốt mà nét tối thì đặt trên tấm nền sáng; ảnh đặc mà mép gần trùng màu nền thì viền sáng mảnh ---- */
function lum(r,g,b){return (.2126*r+.7152*g+.0722*b)/255}
function soi(im){if(im._soi)return im._soi;if(!im.complete||!im.naturalWidth)return null;try{var c=d.createElement('canvas');c.width=c.height=24;var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,24,24);var D=x.getImageData(0,0,24,24).data,tr=0,L=0,k=0,eL=0,e=0;for(var j=0;j<24;j++)for(var i=0;i<24;i++){var q=(j*24+i)*4,l=lum(D[q],D[q+1],D[q+2]);if(D[q+3]<40)tr++;else{L+=l;k++}if((i<1||j<1||i>22||j>22)&&D[q+3]>200){eL+=l;e++}}return im._soi={trong:tr/576,sang:k?L/k:1,mep:e?eL/e:1}}catch(_){return im._soi={trong:0,sang:1,mep:1}}}
function anh(){var c=getComputedStyle(d.body).backgroundColor.match(/[\d.]+/g)||[255,255,255],nen=lum(+c[0],+c[1],+c[2]),toi=nen<.25;d.querySelectorAll('main img:not(.me)').forEach(function(im){var lam=function(){var s=soi(im);im.classList.toggle('im-tam',!!s&&toi&&s.trong>.12&&s.sang<.45);im.classList.toggle('im-vien',!!s&&toi&&s.trong<=.12&&Math.abs(s.mep-nen)<.22)};if(im.complete&&im.naturalWidth)lam();else im.addEventListener('load',lam,{once:true})})}

/* ---- dựng ---- */
var sc=null,sf=null,mu=null,dl=null,lop=[],cur='';
function svg(w,h,s,z){return '<svg data-z="'+z+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+s+'</svg>'}
function dung(){var p=pal(),C=CANH[p],he=d.querySelector('.hero'),ft=d.querySelector('.foot');W=H.clientWidth;cur=p;
  if(sc){sc.remove();sc=null}if(sf){sf.remove();sf=null}if(dl){dl.remove();dl=null}lop=[];
  if(he&&C){var h=Math.round(he.getBoundingClientRect().bottom+scrollY),m=Math.max(24,(W-1120)/2);sc=d.createElement('div');sc.className='scene';sc.setAttribute('aria-hidden','true');sc.style.height=h+'px';sc.innerHTML=C.hero(W,h,m).map(function(l){return svg(W,h,l[1],l[0])}).join('');d.body.insertBefore(sc,d.body.firstChild);lop=[].slice.call(sc.children).map(function(e){return [e,+e.getAttribute('data-z')]}).filter(function(l){return l[1]})}
  if(ft&&C){var fh=W<600?70:118;sf=d.createElement('div');sf.className='scene-foot';sf.setAttribute('aria-hidden','true');sf.innerHTML=svg(W,fh,C.foot(W,fh),0);ft.insertBefore(sf,ft.firstChild)}H.classList.toggle('co-canh',!!sf);
  if(p==='noel'){dl=d.createElement('div');dl.className='day-den';dl.setAttribute('aria-hidden','true');dl.innerHTML=svg(W,150,lights(W,58,rng(5)),0);d.body.insertBefore(dl,d.body.firstChild)}
  var im=d.querySelector('.portrait img.me');if(p==='noel'&&im){if(!mu){mu=d.createElement('div');mu.className='hat';mu.innerHTML=hat();im.parentNode.insertBefore(mu,im.nextSibling)}}else if(mu){mu.remove();mu=null}
  cuon()}
var hen=0;function cuon(){if(hen||!lop.length||EN)return;hen=requestAnimationFrame(function(){hen=0;var y=scrollY;if(sc&&y>sc.offsetHeight)return;lop.forEach(function(l){l[0].style.transform='translate3d(0,'+n(y*l[1])+'px,0)'})})}
addEventListener('scroll',cuon,{passive:true});
function doi(){dung();fx(pal());anh()}
d.addEventListener('pal',doi);var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){kich();var h=d.querySelector('.hero');if(H.clientWidth!==W||(sc&&h&&Math.abs(h.getBoundingClientRect().bottom+scrollY-sc.offsetHeight)>2))dung()},180)});
var h0=d.querySelector('.hero');if(h0&&window.ResizeObserver)new ResizeObserver(function(){if(sc&&Math.abs(h0.getBoundingClientRect().bottom+scrollY-sc.offsetHeight)>2)dung()}).observe(h0);
doi()})();
