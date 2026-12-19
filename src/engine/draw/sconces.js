  function sconces(){
    const n=v.lights,hb=v.brick,L=hb*3.1,m2=hb*.05+.6,bv=hb*.13,rr=bv*.6,dep=v.depth/100,md=hb*.11*dep+.01,gl=v.glow/100,sp=v.spread/100,st=v.style;
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,tone=t=>shade(dark?t:1-t),ps=1/s,ox=pick(0,L*8),oy=pick(0,hb),sd=floor(R()*4294967296)|0;
    const sw=pick(.68,1),cx=pick(sw/2-.04,1.04-sw/2),z=1.25/(1+.22*(n-1)/sw),fw=165*z,ly=pick(130,370),lz=fw*(st>1?.4:.3),lz2=lz*lz,tn=Math.tan((9+50*sp)*rad),lm=-1/((.7+.8*gl)*fw*(st>1?.42+.36*sp:1)),ih=1/(.16*fw*fw),I0=2+1.2*gl,uw=fw*.19,uh=fw*.4,uy=ly+fw*.7,gr=fw*.27,gy=ly+gr*1.5;
    const ax=W/2+sign()*pick(500,1100),ar=1/pick(1.4e6,2.6e6),aa=pick(.05,.1),pa=pick(.012,.04);
    const em=[],fx=[];
    for(let i=0;i<n;i++){
      const x=W*(cx+sw*((i+.5)/n-.5)),k=I0*pick(.72,1.1);fx.push(x);
      if(st===0)em.push([x,ly,1,k,tn,fw*.42/tn]);
      else if(st===1)em.push([x,uy+uh,1,k,tn*.55,uw*.9/tn/.55],[x,uy-uh,-1,k*.7,tn*.55,uw*.9/tn/.55]);
      else em.push([x,gy,0,k*1.2,0,0]);
    }
    const m=em.length,EX=em.map(e=>e[0]),EY=em.map(e=>e[1]),ED=em.map(e=>e[2]),EI=em.map(e=>e[3]),ET=em.map(e=>e[4]),EA=em.map(e=>e[5]);
    let h=0,key=NaN,bt=0,tx=0,ty=0,j0=0,j1=0,j2=0,j3=0;
    const rn=()=>{h=Math.imul(h^h>>>15,2246822519)+1013904223|0;h^=h>>>13;return (h>>>0)/4294967296};
    const mw=min(1,2*m2/ps),fd=sat(s*1.6-.45),o=[0,0,0];
    field((x,y)=>{
      const Y=y+oy,r=floor(Y/hb),fv=Y-r*hb,U=x+ox+(r&1)*L*.5,c=floor(U/L),fu=U-c*L;
      const kk=r*9973+c;
      if(kk!==key){key=kk;h=Math.imul(r,374761393)+Math.imul(c,668265263)+sd|0;rn();rn();bt=(rn()-.5)*.06+(rn()<.07?-.03:0);tx=(rn()-.5)*.3;ty=(rn()-.5)*.3;const jj=hb*.035;j0=rn()*jj;j1=rn()*jj;j2=rn()*jj;j3=rn()*jj}
      const tx0=fd*noise(x/6.5,y/6.5),rg=.5*tx0*hb/40,ex0=fu-m2-j0+rg,ex1=L-m2-fu-j1+rg,ey0=fv-m2-j2+rg,ey1=hb-m2-fv-j3+rg,ex=ex0<ex1?ex0:ex1,ey=ey0<ey1?ey0:ey1,sx=ex0<ex1?-1:1,sy=ey0<ey1?-1:1;
      let e,nx,ny;
      if(ex<rr&&ey<rr){const ax=rr-ex,ay=rr-ey,d=sqrt(ax*ax+ay*ay)||1;e=rr-d;nx=sx*ax/d;ny=sy*ay/d}
      else if(ex<ey){e=ex;nx=sx;ny=0}else{e=ey;nx=0;ny=sy}
      let E=0,Lx=0,Ly=0,Lz=0;
      for(let i=0;i<m;i++){
        const dx=x-EX[i],dy=y-EY[i],d2=dx*dx+dy*dy,dr=ED[i];
        let cn=1;
        if(dr){const yy=dy*dr+EA[i];const q=dx/(yy*ET[i]);cn=yy>0?sat(1-q*q/1.8)**2*sat(dy*dr/12+.5):0}
        else cn=dy<0?1-.45*sat(-dy/fw):1;
        if(cn<=0)continue;
        const D2=d2+lz2,D=sqrt(D2),k=EI[i]*cn*(exp(D*lm)+.7/(1+D2*ih)),iD=k/D;
        E+=k;Lx-=iD*dx;Ly-=iD*dy;Lz+=iD*lz;
      }
      const amb=.15+.07*(1-y/H)+aa*max(0,1-((x-ax)*(x-ax)+(y+150)*(y+150))*ar)+pa*noise(x/210+ox,y/210),tex=.04*tx0+.012*noise(x/23+9,y/23),gain=.985-amb,lv=1-exp(-1.5*E*(1+bt*2+tex));
      // brick face: edges facing the lamp catch its light, the others fall away
      const sl=e>0?sat(1-e/bv):1,hl=sl*sl,up=E>1e-5?hl*(nx*Lx+ny*Ly)/E:0,tilt=E>1e-5?(tx*Lx+ty*Ly)/E:0;
      const tB=amb+bt*.5-dep*.06*ny*hl+gain*lv*(1+dep*(.8*max(0,up)+.12*tilt)),mB=1+dep*(.6*lv*min(0,up)-.08*hl);
      // mortar: recessed, and shadowed by the brick between it and the lamp
      let shd=1;
      if(md>.02&&E>1e-5){
        const iz=1/(Lz+1e-9);
        if(ey<ps){const td=ey0<0?fv+m2:fv-(hb-m2-j3),len=md*abs(Ly)*iz,tt=Ly<0?td:2*m2-td,sf=.5+.25*len;shd*=sat((tt-len)/sf+.5)}
        if(ex<ps){const td=ex0<0?fu+m2:fu-(L-m2-j1),len=md*abs(Lx)*iz,tt=Lx<0?td:2*m2-td,sf=.5+.25*len;shd*=sat((tt-len)/sf+.5)}
      }
      const tM=amb-.03*dep+gain*(1-exp(-1.5*E*(.12+.4*shd))),mM=.84-dep*(.12+.4*lv*(1-shd));
      const w=1-(1-sat(e/ps+.5))*mw,t=mix(tM,tB,w),mu=mix(mM,mB,w),cc=rgbRamp[round(512*sat(dark?t:1-t))];
      o[0]=cc[0]*mu;o[1]=cc[1]*mu;o[2]=cc[2]*mu;return o;
    });
    const hi=p[dark?4:0],glow=(x,y,r,k,a)=>{C.save();C.translate(x,y);C.scale(1,k);halo(0,0,r,hi,a);C.restore()};
    const rbox=(x,y,w,h,r)=>{C.beginPath();C.moveTo(x+r,y);C.arcTo(x+w,y,x+w,y+h,r);C.arcTo(x+w,y+h,x,y+h,r);C.arcTo(x,y+h,x,y,r);C.arcTo(x,y,x+w,y,r);C.closePath()};
    for(const x of fx){
      if(st===0){
        const b=fw/2,a=fw*.4,y0=ly-fw*.42,box=g=>[[x-a-g,y0-g],[x+a+g,y0-g],[x+b+g,ly],[x-b-g,ly]];
        for(let g=9;g>0;g-=3)poly(box(g),alpha(tone(0),.12));
        poly(box(0),linear(0,y0,0,ly,tone(.11),[.7,tone(.17)],tone(.25)));
        path([[x-b,ly],[x-a,y0],[x+a,y0],[x+b,ly]]);line(tone(.4),1.6,.8);
        rect(alpha(tone(.32),.7),x-b+3,ly-9,fw-6,2.5);
        glow(x,ly+5,fw*.85,.28,.55);
        poly([[x-b-1,ly-5],[x+b+1,ly-5],[x+b-3,ly+2],[x-b+3,ly+2]],linear(x-b,0,x+b,0,tone(.7),[.2,hi],[.8,hi],tone(.7)));
      }else if(st===1){
        const w=uw,h=uh,y=uy;
        rbox(x-w-4,y-h*.3,2*w+8,h*.6,3);fill(alpha(tone(0),.35));
        rect(linear(x-w,0,x+w,0,tone(.1),[.3,tone(.24)],[.55,tone(.17)],tone(.08)),x-w,y-h,2*w,2*h);
        for(const k of [-1,1]){
          rect(alpha(tone(.4),.6),x-w,y+k*(h-5)-1,2*w,2);
          glow(x,y+k*h,fw*.5,.3,.55);rect(linear(x-w,0,x+w,0,tone(.75),hi,tone(.75)),x-w,y+k*h-(k>0?3:0),2*w,3);
        }
      }else{
        const y=gy,r=gr;
        rbox(x-r*.3,y-r*2,r*.6,r*1.6,r*.3);fill(tone(.13));line(tone(.32),1.5,.7);
        rect(tone(.2),x-r*.09,y-r*1.6,r*.18,r*.6);
        halo(x,y,r*4.2,hi,.42);halo(x,y,r*1.9,hi,.5);
        circle(x,y,r,radial(x,y+r*.15,r*1.05,blend(hi,'#ffffff',.5),[.45,hi],blend(hi,tone(.7),.55)));halo(x,y+r*.15,r*.75,blend(hi,'#ffffff',.6),.7);
        rbox(x-r*.45,y-r*1.06,r*.9,r*.24,2);fill(tone(.2));
      }
    }
  }
