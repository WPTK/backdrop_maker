  function lavender(){
    const hy=H*(1-v.horizon/100),F=H-hy,hc=1,vx=pick(.3,.7)*W,flip=sign();
    const sp=W/(F*v.rows),bw=sp*.68,bh=sp*.32,cur=v.curve*.0005*sign(),tex=v.bloom/100,fl=F*.021*sqrt(sp);
    const zc=pick(10,20),lift=1+pick(14,52)*zc/F,ph=R()*T,ph2=R()*T,rl=pick(.3,.8);
    const g=(X,Z)=>{const u=Z/zc;return lift*(u*exp(1-u))**2+rl*sat(u*1.5)*(sin(X/9+ph)+.4*sin(X/3.7+ph2))};
    const X=(x,Z)=>(x-vx)*Z/F,py=(Xw,Z)=>hy+F*(hc-g(Xw,Z))/Z;
    const k=min(.045,bh*.4),zn=(hc-bh)*.92,zf=zc*3,dz=14,zt=max(zn,k*F/dz),u1=F/dz*(1/zn-1/zt),n=Math.ceil(u1+Math.log(zf/zt)/k);
    const zA=u=>u<u1?1/(1/zn-dz*u/F):zt*exp(k*(u-u1)),crest=x=>{let y=H,z=0;for(let i=n;i>=0;i--){const Z=zA(i),t=py(X(x,Z),Z);if(t<y){y=t;z=Z}}return [y,z]};
    const tx=flip>0?pick(.62,.8)*W:pick(.2,.38)*W,x0=W-tx+pick(-120,120),y0=max(v.sun+50,crest(x0)[0]-2-(pick(.25,1.8)-.45)*max(v.sun,30)*.85),[ty,tz]=crest(tx);
    const hz=blend(p[3],p[4],.4);
    rect(vertical(0,hy+20,shade(.4),[.5,shade(.6)],[.82,p[3]],hz));
    halo(x0,y0,900,p[3],.5);halo(x0,y0,420,p[4],.4);
    sun(x0,y0,v.sun);
    for(let j=0;j<14;j++){const t=R();fogBank(pick(-100,W+100),hy*(.16+.62*t),pick(180,520),pick(5,16),t<.5?shade(.62):p[4],.1+.14*t)}
    for(let j=0;j<2;j++)terrain(x=>hy+6-(34-14*j)*(1.2+noise(x*.004,j*9+ph))-j*4,blend(shade(.36),hz,.66-.3*j),8);
    const soil=blend(p[0],p[3],.1),q=random(55);
    const hash=r=>{const t=sin(r*127.1+ph*31)*43758.5;return t-floor(t)};
    for(let i=n;i>=0;i--){
      const Z=zA(i),Zn=zA(i-1),h=sat(Z/zf)**.75,ls=Math.log(Z/Zn)/k;
      C.beginPath();
      for(let x=-20;x<=W+60;x+=40)C.lineTo(x,py(X(x,Z),Z));
      for(let x=W+60;x>=-20;x-=40)C.lineTo(x,py(X(x,Zn),Zn)+2);
      fill(blend(soil,hz,h*.9));
      if(Z<3)for(const c of [p[0],p[3]]){
        C.beginPath();
        for(let j=0;j<50*ls;j++){const x=q()*W,y=py(X(x,Z),Z)+q()*F*hc*k*ls/Z,r=F/Z*.004*(.4+q());C.moveTo(x+r*1.6,y);C.ellipse(x,y,r*1.6,r,0,0,T)}
        fill(alpha(c,c===p[0]?.3:.09));
      }
      const o=cur*Z*Z,HW=F*bw/2/Z,HH=F*bh/Z;
      if(F*sp/Z>2.5){
        const k0=Math.ceil((X(-HW-20,Z)-o)/sp),k1=Math.floor((X(W+HW+20,Z)-o)/sp);
        const hc2=c=>blend(c,hz,h*.9),dark=hc2(shade(.1)),mid=hc2(shade(.27)),lit=hc2(blend(shade(.42),p[3],.16));
        const L=max(2,fl*1.5/Z),wd=max(1.25,L*.27),cnt=tex*.6/(L*wd),pale=hc2(shade(.41)),glow=blend(blend(shade(.45),p[3],.32),hz,h*.7);
        const sets=[[],[],[],[]],grads={};
        const bush=(r,j)=>{
          const Zr=zA(j+hash(r)),u=noise(Zr/sp*1.7,r*5.3),Xc=r*sp+cur*Zr*Zr+noise(Zr/sp*1.7+40,r*5.3)*sp*.05;
          return [vx+F*Xc/Zr,py(Xc,Zr),F*bw/2/Zr*(1+.13*u),F*bh/Zr*(1+.12*u)];
        };
        const shape=(r,ox,oy,sx,sy)=>{
          const [xc,yb,hw,hh]=bush(r,i),[xn,yn,wn]=bush(r,i-1);
          C.moveTo((xc-hw-ox)/sx,(yb-oy)/sy);C.ellipse((xc-ox)/sx,(yb-oy)/sy,hw/sx,hh/sy,0,P,T);
          C.lineTo((xn+wn-ox)/sx,(yn+1-oy)/sy);C.lineTo((xn-wn-ox)/sx,(yn+1-oy)/sy);C.closePath();
        };
        if(HH<5){
          C.beginPath();for(let r=k0;r<=k1;r++)shape(r,0,0,1,1);fill(mid);
        }else for(let r=k0;r<=k1;r++){
          const [xc,yb,hw,hh]=bush(r,i),lx=round(max(-1,min(1,(x0-xc)/900))*3)/3;
          C.save();C.translate(xc,yb);C.scale(hw,hh);
          C.fillStyle=grads[lx]||(grads[lx]=stops(C.createRadialGradient(lx*.25,-1.5,0,lx*.25,-1.5,2.7),[lit,[.3,mid],[.78,dark]]));
          C.beginPath();shape(r,xc,yb,hw,hh);C.fill();C.restore();
          for(let j=round(min(500,cnt*hw*hh*ls)+q()-.5);j>0;j--){
            const a=(q()-.5)*2.8,rr=1.02-.32*sqrt(ls)*q(),l=L*(.6+.7*q());
            const sx=xc+sin(a)*hw*rr,sy=yb-cos(a)*hh*rr,dx=sin(a)*.35+(q()-.5)*.3,up=rr-a*a*.1+lx*sin(a)*.2+q()*.25;
            sets[up>1.12-h*.1?(q()<.25+lx*sin(a)*.3?3:2):up>.85?1:0].push(sx,sy,sx+dx*l,sy-l);
          }
        }
        if(L>4)for(const arr of sets){
          C.beginPath();for(let j=0;j<arr.length;j+=4){C.moveTo(arr[j],arr[j+1]+L*.5);C.lineTo(arr[j],arr[j+1])}
          line(dark,wd*.3,.8);
        }
        [hc2(shade(.18)),hc2(shade(.33)),pale,glow].forEach((c,m)=>{
          const arr=sets[m];if(!arr.length)return;C.beginPath();
          for(let j=0;j<arr.length;j+=4){C.moveTo(arr[j],arr[j+1]);C.lineTo(arr[j+2],arr[j+3])}
          line(c,wd);
        });
      }
      if(v.tree&&Z>=tz&&Zn<tz){
        const th=min(240,max(110,F*6/tz),(ty-64)/1.02),c=blend(p[0],hz,h*.45),yb=ty+th*.04,t=random(77);
        C.beginPath();C.moveTo(tx-th*.045,yb);C.quadraticCurveTo(tx-th*.02,yb-th*.25,tx-th*.012,yb-th*.4);
        C.lineTo(tx+th*.014,yb-th*.4);C.quadraticCurveTo(tx+th*.02,yb-th*.25,tx+th*.05,yb);fill(c);
        for(const d of [-1,-.3,.45,1]){C.beginPath();C.moveTo(tx,yb-th*.36);C.quadraticCurveTo(tx+th*.06*d,yb-th*.5,tx+th*.3*d,yb-th*(.66-.08*abs(d)));line(c,th*.026)}
        const cp=(a,r)=>{r*=1+.2*fbm(cos(a)*1.3+3,sin(a)*1.3+tz,3);return [tx+cos(a)*r*th*.5,yb-th*.69+sin(a)*r*th*(sin(a)>0?.15:.27)]};
        C.beginPath();for(let j=0;j<=96;j++)C.lineTo(...cp(j/96*T,.94));fill(c);
        C.beginPath();for(let j=0;j<120;j++){const [x,y]=cp((j+t())/120*T,.9+.06*t()),r=th*(.022+.022*t());C.moveTo(x+r,y);C.arc(x,y,r,0,T)}fill(c);
      }
    }
    C.globalCompositeOperation='screen';fogBank(x0,hy,1000,110,p[3],.5);fogBank(x0,hy+40,1300,300,p[3],.22);C.globalCompositeOperation='source-over';
    rect(vertical(hy+(H-hy)*.35,H,alpha(p[0],0),alpha(p[0],.4)));
  }
