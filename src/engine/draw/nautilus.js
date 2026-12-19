  function nautilus(){
    const g=2.2+v.growth*.024,b=Math.log(g)/T,L=T*b,n=v.chambers,pearl=v.pearl/100;
    const dark=rgb(p[0]).reduce((a,c)=>a+c)<430,ink=dark?p[0]:p[4],hi=dark?p[4]:p[0],ph=pick(0,T);
    const big=v.size*6.3*pick(.9,1.12),dir=sign(),side=sign(),cx=960+side*pick(150,320)*v.size/100,cy=pick(450,620),rot=(v.tilt+pick(-40,40))*rad;
    rect(radial(cx,cy,1400,shade(.22),[.5,shade(.1)],p[0]));
    halo(cx,cy,big*1.6,p[2],.2);
    const sn=random(77);
    for(let i=0;i<150;i++){const x=sn()*W,y=sn()*H,z=sn()**2;halo(x,y,3+z*14,i%3?hi:p[3],.06+.22*sn()*(1-z*.7))}
    function shell(cx,cy,S,rot,dir,fade){
      const P2=(a,l)=>{const r=S*exp(b*a+l),t=rot+dir*a;return [cx+r*cos(t),cy+r*sin(t)]};
      const amin=Math.log(1.6/S)/b,wall=.04,step=T/n,phi=-.05*L,bow=.2*L,body=1.85,rho=a=>S*exp(b*a);
      const sept=(a,u,k=1)=>P2(a+phi*u-k*bow*1.27*sin(P*u)*(1-.45*u),-wall-(L-wall)*u);
      const seg=(a0,a1,l,m)=>Array.from({length:m+1},(_,i)=>P2(mix(a0,a1,i/m),l));
      const lip=Array.from({length:25},(_,i)=>{const u=i/24;return P2(.3*u+.07*sin(P*u),-L*u)}),outline=[...seg(.3-T,0,0,160),...lip];
      C.save();C.shadowColor=alpha(ink,dark?.75:.4);C.shadowBlur=S*.07*s;C.shadowOffsetX=S*.015*s;C.shadowOffsetY=S*.035*s;
      poly(outline,shade(.3));C.restore();
      poly(outline,radial(...P2(-1,-wall),S*.95,shade(.66),[.5,shade(.42)],shade(.24)));
      const sa=[];for(let a=-body;a>amin;a-=step)sa.push(a);
      for(let k=0;k<sa.length-1;k++){
        const a1=sa[k],a0=sa[k+1],m=8,pts=seg(a0,a1,-wall,m);
        for(let i=0;i<=m;i++)pts.push(sept(a1,i/m));
        for(let i=m;i>=0;i--)pts.push(P2(mix(a0,a1,i/m)+phi,-L));
        for(let i=m;i>=0;i--)pts.push(sept(a0,i/m));
        const t=.54+(.03+.15*pearl)*sin(k*.55+ph),h=P2(a1-step*.3,-wall-L*.18),r=rho(a1)*1.05;
        poly(pts,radial(...h,r,blend(shade(t+.3),hi,.4*pearl),[.4,shade(t+.06)],shade(t-.22)));
      }
      path(lip);line(shade(.85),max(1,S*.006),.7);
      if(pearl)for(let a=0;a>amin+T;a-=T)for(const [l0,l1,c,o] of [[.16,.34,hi,.5],[.56,.7,p[3],.4]]){
        const band=[...seg(a-T,a,-L*l0,60),...seg(a,a-T,-L*l1,60)];
        C.save();C.shadowColor=alpha(c,o*pearl);C.shadowBlur=rho(a)*.07*s;C.shadowOffsetX=1e4*s;
        C.translate(-1e4,0);poly(band,'#000');C.restore();
      }
      for(let a=-.25,i=0;a>amin;a-=step/(7+sin(i*1.7)*2),i++){
        path(Array.from({length:11},(_,j)=>sept(a,j/10,.6)));line(hi,max(.7,rho(a)*.0022),.05+.06*(i%3?.4:1)+.03*sin(i*2.3));
      }
      const sip=a=>sept(a,.47),ns=round((sa[0]-sa.at(-1))*20)+2;
      path(Array.from({length:ns+1},(_,i)=>sip(mix(sa[0],sa.at(-1),i/ns))));line(ink,max(1.2,S*.016),.15);line(shade(.8),max(.8,S*.007),.25);
      for(const a of sa){
        const w=max(1.1,rho(a)*.015),m=10+round(rho(a)/12);
        for(const [d,k,o] of [[.035,3.2,.07],[.022,1.8,.12]]){path(Array.from({length:m+1},(_,i)=>sept(a-d,i/m)));line(ink,w*k,o)}
        path(Array.from({length:m+1},(_,i)=>sept(a,i/m)));line(shade(dark?.97:.86),w,1);
        circle(...sip(a),rho(a)*.014,alpha(shade(.25),.35));
      }
      const N=round((-amin)*30)+2,tw=a=>-wall*min(1,.25-a*1.5),band=[...seg(amin,0,0,N),...Array.from({length:N+1},(_,i)=>{const a=mix(0,amin,i/N);return P2(a,tw(a))})];
      poly(band,shade(dark?.92:.74));
      path(Array.from({length:N+1},(_,i)=>{const a=mix(amin,0,i/N);return P2(a,tw(a)*.45)}));line(shade(.7),max(.7,S*.0018),.5);
      path(seg(amin,0,0,N));line(shade(.55),max(.9,S*.0028),.8);
      if(fade)poly(outline,alpha(shade(.12),fade));
    }
    const S0=mix(630,big,.6),smalls=[],count=2+floor(R()*3);
    for(let i=0;i<count;i++){
      const r=S0*(i?pick(.08,.15):pick(.19,.27));let best,bs=0;
      for(let j=0;j<30;j++){
        const x=pick(150+r,W-150-r),y=pick(120+r,H-120-r),d=min(160,hypot(x-cx,y-cy)-big*1.05-r*1.2,...smalls.map(q=>hypot(q[0]-x,q[1]-y)-(q[2]+r)*1.4));
        if(d>bs){bs=d;best=[x,y,r]}
      }
      if(best){smalls.push(best);shell(...best,pick(0,T),sign(),.68-1.3*r/S0)}
    }
    shell(cx,cy,big,rot,dir,0);
    if(v.guides){
      const q=exp(b*P/2),r=k=>big/q**k,E=k=>[round(cos(k*P/2)),-round(sin(k*P/2))];
      const X=(i,j)=>{const a=E(i),c=E(j);return [r(i)*a[0]+r(j)*c[0],r(i)*a[1]+r(j)*c[1]]},K=floor(Math.log(big/5)/Math.log(q));
      const gl=(w,o)=>{line(ink,w*2.8,o*.3);line(p[3],w,o)},sp=[];
      for(let a=Math.log(1.6/big)/b;a<P/2;a+=.04)sp.push([big*exp(b*a)*cos(a),big*exp(b*a)*sin(a)]);
      C.save();C.translate(cx,cy);C.rotate(rot);C.scale(1,dir);
      path([X(-1,0),X(0,1),X(1,2),X(2,-1)],true);gl(1.6,.55);
      for(let k=3;k<=K;k++){path([X(k,k-1),X(k,k-3)]);gl(1.4,.5)}
      for(const k of [-1,0]){path([X(k,k+1),X(k+2,k+3)]);gl(1.2,.32)}
      path(sp.filter(([x,y])=>hypot(x,y)<=big));gl(2.4,.8);
      C.setLineDash([9,9]);path(sp.filter(([x,y])=>hypot(x,y)>=big*.99));gl(2.4,.7);C.setLineDash([]);
      for(let k=-1;r(k)>30;k++)circle(...E(k).map(c=>c*r(k)),4,p[3]);
      C.restore();circle(cx,cy,5,hi);
    }
  }
