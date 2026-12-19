  function peacock(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,sh=v.shine/100,sp=mix(9,3.2,v.barbs/100)*max(1,sqrt(v.count/40)),D=v.spread*rad;
    const psi=P/2+sign()*pick(0,1.45),m=pick(150,300),o=min(abs((960+m)/cos(psi)),(540+m)/sin(psi)),O=[960+cos(psi)*o,540+sin(psi)*o];
    const th0=Math.atan2(470+pick(-120,120)-O[1],960+pick(-260,260)-O[0]),lt=-P/2+pick(-.7,.7),bend=sign()*pick(.02,.22);
    const near=hypot(O[0]-sat(O[0]/W)*W,O[1]-sat(O[1]/H)*H),far=max(...[[0,0],[W,0],[0,H],[W,H]].map(c=>hypot(c[0]-O[0],c[1]-O[1])));
    const inside=(x,y,m)=>x>-m&&x<W+m&&y>-m&&y<H+m;
    const d=sqrt(W*H*1.1/v.count),Eb=d*.3,E0=Eb*v.size/100;
    const fx=O[0]+cos(th0)*mix(near,far,.45),fy=O[1]+sin(th0)*mix(near,far,.45),bg=shade(.08);
    rect(radial(fx,fy,1500,shade(.22),[.55,shade(.1)],p[0]));
    const eyes=[];
    for(let r=near+d*.45,k=0;r<far+d*.3;r+=d*.87,k++){
      const n=max(1,round(r*D/d));
      for(let j=0;j<n;j++){
        const a=th0+D*((j+.5+(k%2?.25:-.25)+pick(-.15,.15))/n-.5),rr=r+pick(-.13,.13)*d;
        eyes.push([O[0]+rr*cos(a),O[1]+rr*sin(a),E0*mix(.8,1.12,sat((rr-near)/(far-near)))*pick(.9,1.1),rr+R()*d*.3]);
      }
    }
    const show=eyes.filter(e=>{for(let t=.3;t<=1;t+=.05)if(inside(mix(O[0],e[0],t),mix(O[1],e[1],t),e[2]*1.5))return true;return false}).sort((a,b)=>b[3]-a[3]);
    const c0=blend(p[1],p[2],.55),c1=blend(p[2],p[3],.5),c2=p[3],c3=blend(p[3],p[4],.6),tones=[c0,c1,c2,blend(p[3],p[4],.4),blend(p[4],p[0],.22)];
    const bronze=blend(p[4],p[0],.36),M=show.length;
    show.forEach((e,i)=>{
      const [qx,qy,E]=e,lit=exp(-((hypot(qx-fx,qy-fy)/1000)**2)),fog=sat(.55*(1-i/M)**2+.45*(1-lit)),rng=random(i+300);
      const fc=c=>blend(c,bg,fog);
      const dx=qx-O[0],dy=qy-O[1],L=hypot(dx,dy),ux=dx/L,uy=dy/L,mx=O[0]+dx/2-uy*bend*L,my=O[1]+dy/2+ux*bend*L;
      const at=t=>[(1-t)*(1-t)*O[0]+2*t*(1-t)*mx+t*t*qx,(1-t)*(1-t)*O[1]+2*t*(1-t)*my+t*t*qy];
      const tan=t=>{const x=(1-t)*(mx-O[0])+t*(qx-mx),y=(1-t)*(my-O[1])+t*(qy-my),l=hypot(x,y);return [x/l,y/l]};
      const ha=Math.atan2(qy-my,qx-mx),k=cos(ha-lt),ph=R()*T;
      const cols=tones.map(fc),paths=cols.map(()=>new Path2D()),t1=1-1.15*E/L,lb=mix(E,Eb*mix(.8,1.12,sat((L-near)/(far-near))),.6),pale=fc(blend(p[4],'#ffffff',.3));
      for(let t=.15;t<t1;t+=sp/L){
        const [sx,sy]=at(t),[tx,ty]=tan(t),x=(1-t)*L,env=.5+.5*exp(-(((x-2.6*E)/(3.4*E))**2));
        const band=.42+.15*sh*sin(x/E*.7+ph);
        for(const g of [-1,1]){
          const l=lb*(.8+.7*rng())*env,a=pick(.38,.7);
          if(!inside(sx,sy,l))continue;
          const q=round(4*sat(band+.5*sh*cos(ha+g*.6-lt)+.4*(rng()-.5)+.12*sat(1-x/(7*E)))),pa=paths[q];
          pa.moveTo(sx,sy);
          pa.quadraticCurveTo(sx+.55*l*(cos(a+.5)*tx-g*sin(a+.5)*ty),sy+.55*l*(cos(a+.5)*ty+g*sin(a+.5)*tx),sx+l*(cos(a)*tx-g*sin(a)*ty),sy+l*(cos(a)*ty+g*sin(a)*tx));
        }
      }
      C.lineWidth=1.6;C.globalAlpha=.82;
      paths.forEach((pa,q)=>{C.strokeStyle=cols[q];C.stroke(pa)});C.globalAlpha=1;
      if(v.shaft){const pts=[],bk=[];for(let t=.1;t<1.01;t+=.02){const [x,y]=at(t),[tx,ty]=tan(t),w=mix(2.3,.8,t);pts.push([x-ty*w,y+tx*w]);bk.unshift([x+ty*w,y-tx*w])}C.globalAlpha=.85;poly(pts.concat(bk),pale);C.globalAlpha=1}
      C.save();C.translate(qx,qy);C.rotate(ha);C.scale(1,.84);
      const hc=.14*E,A=1.3*E,B=1.2*E,head=[],hue=.5+.5*sh*k,fr=fc(blend(blend(c0,c2,.6),c3,.35*hue)),gold=fc(blend(c3,bronze,.5-.3*hue));
      for(let x=-1.35*E;x<1.1*E;x+=sp*.75)for(const g of [-1,1]){
        const a=mix(1.1,.25,(x+1.35*E)/(2.45*E))+pick(-.08,.08),cx=cos(a)/A,cy=sin(a)/B,px=(x-hc)/A;
        const a2=cx*cx+cy*cy,b2=2*px*cx,c=px*px-1;
        head.push([x,g,a,(-b2+sqrt(max(0,b2*b2-4*a2*c)))/(2*a2)*pick(.96,1.12)]);
      }
      const barbs=(off,scale)=>{const q=new Path2D();for(const [x,g,a,l] of head){const z=l*scale;q.moveTo(x+off,0);q.quadraticCurveTo(x+off+.5*z*cos(a+.25),g*.5*z*sin(a+.25),x+off+z*cos(a),g*z*sin(a))}return q},b1=barbs(0,1),b2=barbs(sp*.37,.96);
      const stroke=(q,c,w,a)=>{C.lineWidth=w;C.strokeStyle=c;C.globalAlpha=a;C.stroke(q);C.globalAlpha=1};
      const tl=fc(blend(p[2],'#ffffff',.12)),gl=blend(c3,p[4],.3*hue),ring=end=>stops(C.createRadialGradient(.12*E,0,0,-.06*E,0,E),[[0,tl],[.28,fc(blend(p[2],'#ffffff',.32))],[.44,tl],[.53,fc(blend(p[2],p[1],.5*(1-hue)))],
        [.55,fc(blend(bronze,p[0],.6))],[.565,fc(bronze)],[.64,fc(blend(bronze,gl,.4))],[.655,fc(gl)],[.76,fc(blend(gl,c2,.4))],[.775,fc(c2)],...end]);
      stroke(b1,ring([[.84,fc(blend(c2,c0,.3))],[.92,fr]]),1.6,.95);stroke(b2,gold,1.1,.4);
      circle(-.06*E,0,E,ring([[.83,fc(blend(c2,c0,.25))],[.88,alpha(fc(blend(c2,c0,.3)),0)]]));
      stroke(b1,fc(p[4]),1,.14);
      C.beginPath();
      for(let j=0;j<=120;j++){
        const f=j*T/120,q=(1-.34*exp(-(((P-abs(((f+P)%T)-P))/.55)**2)))*(1+.04*noise(4+2*cos(f),4+2*sin(f)+i*7));
        C.lineTo(.07*E+.36*E*cos(f)*q,.36*E*sin(f)*q);
      }
      fill(radial(.12*E,-.06*E,.42*E,fc(blend(p[1],p[2],.25+.25*hue)),[.6,fc(p[1])],fc(blend(p[1],p[0],.5))));line(fc(blend(p[1],p[0],.6)),1.4,.6);
      stroke(b2,fc(p[0]),1.2,.42);
      const lx=.45*E*cos(lt-ha),ly=.45*E*sin(lt-ha);
      oval(-.06*E,0,.94*E,.94*E,0,radial(lx,ly,1.5*E,alpha(p[4],.12),[.5,alpha(p[4],0)],alpha(p[0],.3)));
      C.globalCompositeOperation=dark?'screen':'source-over';
      halo(lx*.6,ly*.6,E*.4,blend(p[2],p[4],.3),.6*sh*(.6+.4*k)*(1-fog));
      C.globalCompositeOperation='source-over';
      if(v.shaft)segment(-1.4*E,0,-.3*E,0,pale,1.6,.6);
      C.restore();
    });
    C.globalCompositeOperation='soft-light';rect(radial(fx,fy,900,alpha(p[4],.5*sh),alpha(p[4],0)));C.globalCompositeOperation='source-over';
    rect(radial(fx,fy,1500,alpha(p[0],0),[.45,alpha(p[0],0)],alpha(p[0],.55)));
    rect(radial(O[0],O[1],near+420,alpha(p[0],.95),[near/(near+420),alpha(p[0],.55)],alpha(p[0],0)));
  }
