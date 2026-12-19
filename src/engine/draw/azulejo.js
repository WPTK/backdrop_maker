  function azulejo(){
    const lite=rgb(p[0]).reduce((a,b)=>a+b)>rgb(p[4]).reduce((a,b)=>a+b),c=lite?p:[...p].reverse();
    const S=v.size,h=S/2,gz=v.glaze/100,det=v.detail,gr=v.grout,lw=max(1.1,v.stroke*S/220)/h,m=random(31),q=(a,b)=>mix(a,b,m()),any=a=>a[floor(m()*a.length)];
    const {atan2,asin,log,SQRT2:Q}=Math,Pa=r=>{const z=new Path2D();z.r=r;return z},L=Array.from({length:11},()=>Pa());
    // layers: 0 wash, 1 sky, 2 band, 3 band core, 4 cobalt, 5 reserve, 6 sky detail, 7 navy, 8 outline, 9 fine line, 10 ground wash
    const add=(k,z,x=0,y=0,a=0)=>{if(!(abs(x)-z.r>1.03||abs(y)-z.r>1.03))L[k].addPath(z,{a:cos(a),b:sin(a),c:-sin(a),d:cos(a),e:x,f:y})};
    const orb=(k,z,r,n=4,a0=0,x=0,y=0)=>{for(let i=0;i<n;i++){const a=a0+i*T/n;add(k,z,x+r*cos(a),y+r*sin(a),a)}};
    const corners=[[1,1],[-1,1],[-1,-1],[1,-1]],edges=[[1,0],[0,1],[-1,0],[0,-1]];
    const disc=r=>{const z=Pa(r);z.arc(0,0,r,0,T);z.closePath();return z};
    function petal(l,w,k){
      const z=Pa(l);
      if(!k){z.moveTo(0,0);z.bezierCurveTo(l*.28,-w*.78,l*.72,-w*.62,l,0);z.bezierCurveTo(l*.72,w*.62,l*.28,w*.78,0,0);return z}
      const r=w*(k>1?.34:.5),e=k>1?r*.62:0,d=max(l-r,r*1.05),a=atan2(-e,d)-asin(min(1,r/hypot(d,e)))-P/2,g=asin(e/r);
      z.moveTo(0,0);z.arc(d,-e,r,a,g);z.arc(d,e,r,-g,-a);z.closePath();return z;
    }
    function scallop(n,R,dp){
      const b=P/n,rr=R*dp,d=R-rr,u=d*cos(b)+sqrt(max(0,rr*rr-(d*sin(b))**2)),a=atan2(u*sin(b),u*cos(b)-d),z=Pa(R);
      for(let i=0;i<n;i++){const t=2*b*i;z.arc(d*cos(t),d*sin(t),rr,t-a,t+a)}
      z.closePath();return z;
    }
    function star(n,R,r,a0=0){const z=Pa(R);for(let i=0;i<2*n;i++){const t=a0+i*P/n,u=i%2?r:R;z.lineTo(u*cos(t),u*sin(t))}z.closePath();return z}
    function flower(k,x,y,n,l,w,kind,a0=0,o=1){const z=petal(l,w,kind);orb(k,z,0,n,a0,x,y);if(o)orb(8,z,0,n,a0,x,y)}
    function shape(k,z,x=0,y=0,a=0,o=1){add(k,z,x,y,a);if(o)add(8,z,x,y,a)}
    // one tile's motif, drawn from its own stream
    const n=any([8,8,8,12,16,4]),pk=any([0,1,2,0,2]),fT=floor(m()*4),lT=floor(m()*3),cT=floor(m()*4),eT=floor(m()*3),sT=floor(m()*3);
    const fr=q(.48,.58),rc=q(.4,.56),re=q(.17,.25),pl=fr*q(.72,.86),swap=m()<.3,fa=any([0,P/n]),n2=any([8,12,16]),fo=any([0,P/4]),bg=m()<.3;
    const sky=swap?4:1,cob=swap?1:4,pw=pl*(n>8?.32:n>4?.46:.7);
    const frame=[disc(fr),star(8,fr*1.18,fr*.92,any([0,P/8])),scallop(n2,fr*1.14,sin(P/n2)/(1+sin(P/n2))*1.35),scallop(4,fr*1.2,.56)][fT];
    if(det>=1){shape(bg?10:0,frame,0,0,fT===3?fo:0);if(bg)L[10].rect(-1.1,-1.1,2.2,2.2)}
    if(det>=2){
      const z=Pa();
      if(lT===0)z.arc(0,0,mix(max(.8,fr*1.35),1,random(32)()),0,T);
      else if(lT===1){z.moveTo(1.2,-.2);z.lineTo(0,1);z.lineTo(-1,0);z.lineTo(0,-1);z.lineTo(1.2,.2)}
      else for(const [x,y] of corners){z.moveTo(x+.92,y);z.arc(x,y,.92,0,T)}
      add(2,z);add(3,z);
    }
    flower(cob,0,0,n,pl,pw,pk,fa);
    if(det>=3)flower(6,0,0,n,pl*.62,pw*.6,0,fa+P/n,0);
    shape(7,disc(pl*.2));add(5,disc(pl*.08));
    for(const [x,y] of corners){
      const a=atan2(-y,-x);
      if(cT===0){shape(cob,disc(rc),x,y);flower(5,x,y,8,rc*.8,rc*.32,pk,0,0);add(7,disc(rc*.12),x,y)}
      else if(cT===1){shape(1,disc(rc),x,y);add(9,disc(rc*.72),x,y);flower(cob,x,y,4,rc*.62,rc*.4,1,P/4);add(7,disc(rc*.1),x,y)}
      else if(cT===2){shape(0,scallop(8,rc,.4),x,y);flower(cob,x,y,8,rc*.7,rc*.3,0);add(7,disc(rc*.12),x,y)}
      else {for(const t of [-.62,0,.62])shape(t?sky:cob,petal(rc*(t?.72:1.05),rc*(t?.3:.4),t?0:pk),x,y,a+t);add(7,disc(rc*.16),x,y)}
    }
    for(const [x,y] of edges){
      const a=atan2(-y,-x);
      if(eT===0){shape(cob,disc(re),x,y);add(5,disc(re*.4),x,y)}
      else if(eT===1)shape(sky,petal(re*2,re*1.1,1),x,y,a);
      else{shape(0,scallop(8,re*1.1,.4),x,y);add(7,disc(re*.3),x,y)}
    }
    const s0=fr*1.22,s1=Q-rc*(cT===3?1.1:1)-.06,sl=s1-s0;
    if(det>=3&&sl>.1){
      if(sT===2)for(let i=0;i<4;i++){const a=P/4+i*P/2;flower(sky,(s0+sl/2)*cos(a),(s0+sl/2)*sin(a),4,sl*.5,sl*.32,1,a)}
      else{const z=petal(sl,sl*(sT?.55:.42),sT?2:0);orb(sky,z,s0,4,P/4);orb(8,z,s0,4,P/4)}
    }
    if(det>=4)orb(7,disc(.035),fr*1.13,n,fa);
    if(det>=5){const z=Pa();z.arc(0,0,fr*1.3,0,T);add(9,z);orb(5,disc(.022),pl*.32,n,fa+P/n)}
    // lay the tiles: each hand-painted a little differently, fired with crazing, maybe chipped
    const tr=random(77),cr=random(78),wr=random(79),cols=Math.ceil((W/2+h)/S)+1,rows=Math.ceil((H/2+h)/S)+1,chips=[],px=z=>round(z*s)/s;
    const ox=W/2+(m()<.5?0:h),oy=H/2+(m()<.5?0:h),grout=blend(c[0],c[4],.2),clay=blend(grout,'#b4855c',.6);
    const order=[10,0,1,2,3,4,5,6,7,8,9],fills=[c[1],c[2],c[3],0,c[3],0,c[2],c[4],c[4],c[3],c[1]],widths=[0,0,.11,.045,0,0,0,0,lw,lw*.55,0];
    for(let j=-rows;j<=rows;j++)for(let i=-cols;i<=cols;i++){
      const cx=ox+i*S,cy=oy+j*S,r1=tr()-.5,r2=tr(),jx=tr()-.5,jy=tr()-.5,jr=tr()-.5;
      if(cx<-h||cx>W+h||cy<-h||cy>H+h)continue;
      // pixel-aligned tile edges keep the clip identical in a worker
      const x0=px(cx-h),y0=px(cy-h),w=px(cx+h)-x0,wh=px(cy+h)-y0;
      const base=r1>0?blend(c[0],c[1],r1*gz*.45):blend(c[0],'#ffffff',-r1*gz*.7);
      C.save();C.beginPath();C.rect(x0,y0,w,wh);C.clip();rect(base,x0,y0,w,wh);
      C.translate(cx+jx*S*.016*gz,cy+jy*S*.016*gz);C.rotate(jr*.02*gz);C.scale(h,h);
      for(const k of order){
        const res=k===3||k===5;
        C.globalCompositeOperation=res?'source-over':'multiply';C.globalAlpha=res?1:k===8?.85:1-gz*.25*r2;
        if(widths[k]){C.lineWidth=widths[k];C.strokeStyle=res?base:fills[k];C.stroke(L[k])}
        else{C.fillStyle=res?base:fills[k];C.fill(L[k],k===10?'evenodd':'nonzero')}
      }
      C.globalCompositeOperation='multiply';C.beginPath();
      for(let k=round(gz*7*cr());k>0;k--){
        let x=cr()*2-1,y=cr()*2-1,a=cr()*T;C.moveTo(x,y);
        for(let t=0;t<7;t++){a+=(cr()-.5)*1.3;x+=cos(a)*.1;y+=sin(a)*.1;C.lineTo(x,y)}
      }
      line(c[3],1.2/h,.16);C.restore();
      if(v.wear)for(let k=floor(wr()*3.5);k>=0;k--){
        const side=floor(wr()*4),t=wr()<.55?(wr()<.5?-1:1)*(wr()<.5?1:.9):wr()*1.6-.8,rr=.06+.24*wr()**2,pts=[];
        const ph=wr()*T;for(let a=0;a<=7;a++){const z=rr*(.8+.22*sin(a*2.3+ph)+.18*wr());pts.push([1-sin(a*P/7)*z,t+cos(a*P/7)*z])}
        chips.push([cx,cy,side,pts]);
      }
    }
    // glaze: uneven cobalt, cushioned bevels, a window reflected in tiles that are not quite flat
    const cw=canvas.width,ch=canvas.height,img=C.getImageData(0,0,cw,ch),D=img.data,dx=W/cw;
    const G=rgb(grout),g0=rgb(c[0]),L0=g0[0]*.3+g0[1]*.59+g0[2]*.11,ln=g0.map(g=>Array.from({length:256},(_,i)=>log((i+1)/(g+1))));
    const ba=pick(.45,.85),bx=cos(ba),by=sin(ba),lx=pick(300,1620),ly=pick(120,480),q0=lx*bx+ly*by,bw=pick(110,190),ff=7/S,sk=S*(.08+.4*gz),bev=2+S*.008,gl=.3*sat((L0-60)/160);
    for(let j=0,k=0;j<ch;j++){
      const y=(j+.5)*dx,vv=(y-oy)/S+.5,tj=floor(vv),fv=vv-tj,dv=(fv<.5?fv:fv-1)*S,ey=abs(dv)-gr/2;
      for(let i=0;i<cw;i++,k+=4){
        const x=(i+.5)*dx,u=(x-ox)/S+.5,ti=floor(u),fu=u-ti,du=(fu<.5?fu:fu-1)*S,ex=abs(du)-gr/2;let e=min(ex,ey);
        const a=gr?sat(.5-e/dx):0,t=a&&(.93+.07*noise(x*.21,y*.21))*(1-.35*sat(.5-(ex<ey?du:dv)/gr)**2);
        if(a>=1){D[k]=G[0]*t;D[k+1]=G[1]*t;D[k+2]=G[2]*t;continue}
        let r=D[k],g=D[k+1],b=D[k+2],f=.94,wm=0;
        if(v.wear&&e<S*.1){wm=sat((S*(.006+.09*(noise(x*.022+ti*3,y*.022+tj*7)*.5+.5)**4)+noise(x*.15,y*.15)*3-e)/2.5)}
        if(L0-r*.3-g*.59-b*.11>L0*.03){
          const n=(1+(noise(x*ff+ti*9.1,y*ff+tj*5.3)+.35*noise(x*ff*2.3,y*ff*2.3))*gz*.55)*(1-.85*wm);
          r=(g0[0]+1)*exp(ln[0][r|0]*n)-1;g=(g0[1]+1)*exp(ln[1][g|0]*n)-1;b=(g0[2]+1)*exp(ln[2][b|0]*n)-1;
        }
        e=max(e,0);if(e<S*.08){const t=1-e/(S*.08);f-=(.04+.1*gz)*t*t}
        if(e<bev){const t=(1-e/bev)**2;if(ex<ey?fu<.5:fv<.5){r=mix(r,255,.35*t);g=mix(g,255,.35*t);b=mix(b,255,.35*t)}else f-=.13*t}
        const hs=noiseData[(ti*37+tj*101+999)&65535],qq=abs(x*bx+y*by-q0+hs*sk)-bw;
        if(qq<18){const al=(x-lx)*by-(y-ly)*bx,sh=gl*smooth(sat(.5-qq/36))*exp(-al*al/9e5)*(1+.3*hs);r=mix(r*f,255,sh);g=mix(g*f,255,sh);b=mix(b*f,255,sh);f=1}
        D[k]=mix(r*f,G[0]*t,a);D[k+1]=mix(g*f,G[1]*t,a);D[k+2]=mix(b*f,G[2]*t,a);
      }
    }
    C.putImageData(img,0,0);
    for(const [cx,cy,sd,pts] of chips){const x0=px(cx-h+gr/2),y0=px(cy-h+gr/2);C.save();C.beginPath();C.rect(x0,y0,px(cx+h-gr/2)-x0,px(cy+h-gr/2)-y0);C.clip();C.translate(cx,cy);C.scale(h,h);C.rotate(sd*P/2);poly(pts,clay);line(blend(clay,c[4],.5),1.3/h,.6);C.restore()}
    C.fillStyle=radial(lx,ly,1900,alpha(c[4],0),[.35,alpha(c[4],0)],alpha(c[4],.32));C.fillRect(0,0,W,H);
  }
