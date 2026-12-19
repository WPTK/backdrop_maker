  function brush(){
    const coh=v.flow/100,tex=v.bristles/100,ang=pick(-.45,.45),ca=cos(ang),sa=sin(ang),swirl=R()<.4,turn=sign();
    const cx=pick(700,1220),cy=swirl?pick(470,610):pick(400,680),amp=pick(110,240)*sign(),fq=pick(.0021,.0034),ph=pick(0,T),o1=pick(0,99),o2=pick(0,99),r0=pick(240,310),gap=pick(0,T);
    const along=(x,y)=>(x-cx)*ca+(y-cy)*sa;
    const flow=(x,y)=>(swirl?Math.atan2(y-cy,x-cx)+turn*1.37:ang+Math.atan(amp*fq*cos(along(x,y)*fq+ph)))+(1.2-coh)*2.2*noise(x*.0014+o1,y*.0014+o2);
    const cw=canvas.width,ch=canvas.height,Pt=6.5,wr=random(77);
    const axis=len=>{const o=new Float32Array(len*3),th=Array.from({length:round(len/s/Pt)+2},()=>wr()-.5);
      for(let i=0;i<len;i++){const u=(i+.5)/s/Pt,f=floor(u);o[3*i]=sin(P*(u-f))**.7;o[3*i+1]=f&1;o[3*i+2]=.03*th[f]}return o};
    const X=v.canvas&&axis(cw),Y=v.canvas&&axis(ch);
    function weave(){
      const img=C.getImageData(0,0,cw,ch),d=img.data,A=sat((Pt*s-1.6)/3.5),[pr,pg,pb]=rgb(p[0]),dk=pr+pg+pb<430,ga=dk?.11:.05,lift=dk?A*9:0;
      for(let j=0,k=0;j<ch;j++){
        const sv=Y[3*j],pv=Y[3*j+1],gv=Y[3*j+2];
        for(let i=0;i<cw;i++,k+=4){
          const su=X[3*i],g=max(0,1-(abs(d[k]-pr)+abs(d[k+1]-pg)+abs(d[k+2]-pb))/70);
          const w=(X[3*i+1]===pv?sv*(.55+.45*su):su*(.55+.45*sv))-.62,m=1+A*(.05+ga*g)*w+gv+X[3*i+2],l=lift*g*w;
          d[k]=d[k]*m+l;d[k+1]=d[k+1]*m+l;d[k+2]=d[k+2]*m+l*1.3;
        }
      }
      C.putImageData(img,0,0);
    }
    rect(linear(cx-900*ca,cy-900*sa,cx+900*ca,cy+900*sa,p[0],shade(.07),p[0]));halo(cx,cy,1100,shade(.16),.5);
    for(let i=0;i<6;i++)fogBank(pick(0,W),pick(0,H),pick(150,400),pick(60,180),shade(.2),.16);
    const L=[-.6,-.8],kd=min(1,sqrt(7e6/(v.strokes*v.size*v.length)));
    function stroke(x,y,len,w,t,a0,rng,dry){
      const pk=(a,b)=>mix(a,b,rng()),step=max(20,len/32),n=max(3,round(len/step)),dev=(1-coh)*(rng()-.5)*2.4+(rng()<.5?P:0),c=[],z=rng()*99;
      let a=flow(x,y)+dev;x-=cos(a)*len/2;y-=sin(a)*len/2;
      for(let i=0;i<=n+1;i++){a=flow(x,y)+dev;c.push([x,y,-sin(a),cos(a)]);x+=cos(a)*step;y+=sin(a)*step}
      const hw=w*.5,cap=w*pk(.06,.3)/len,ce=pk(1.6,3),sk=w*pk(-.3,.3)/len,tp=pk(.05,.4),bw=pk(-.06,.16),col=shade(t),ix=min(4,max(1,round(t*4))),other=p[ix==4?3:ix==1?2:ix+(rng()<.5?-1:1)],dual=rng()<.3,split=pk(-.3,.5);
      const at=(t,o)=>{const f=sat(t)*n,i=min(n-1,floor(f)),u=f-i,A=c[i],B=c[i+1],r=o*hw*(1-tp*t*t+bw*sin(P*t));
        return [mix(A[0],B[0],u)+mix(A[2],B[2],u)*r,mix(A[1],B[1],u)+mix(A[3],B[3],u)*r]};
      const start=o=>cap*(1-pow(max(0,1-abs(o)**ce),1/ce))+abs(sk)*(1+(sk>0?o:-o))/2;
      const wob=(t,o,k)=>at(t,o+.03*noise(t*len*.011+k,k)),run=(G,t0,t1,o,k=z)=>{if(t1<=t0)return;G.moveTo(...wob(t0,o,k));for(let i=floor(t0*n)+1;i<t1*n;i++)G.lineTo(...wob(i/n,o,k));G.lineTo(...wob(t1,o,k))};
      const tb=mix(.86,pk(.45,.72),tex)*(dry?.6:1),tones=[blend(col,shade(t-.3),.6*tex),blend(col,other,dual?.6:.45*tex),col,blend(col,shade(t+.22),.5*tex),blend(shade(t+.25),'#ffffff',.25*tex)];
      const G=tones.map(()=>[0,0,0,0,0,0].map(()=>new Path2D())),M=max(4,round(w/(dry?11:8)*kd)),lw=2.8*hw/M;
      for(let m=0;m<M;m++){
        const o=((m+.5)/M*2-1)*(1-lw/w),e=o*o,g=G[dual&&o>split?1:rng()<.7?2:rng()<.5?0:3];
        const te=min(.99,tb+(1-tb)*pk(-.2,.3)-e*tex*pk(.05,.3)),tend=min(1,te+(1-te)*pk(.25,1)*(1-.5*e));
        run(g[3],start(o)+lw*.5/len+(dry?pk(0,.25):0),te,o);
        for(let a=te-.01;a<tend;){const u=(a-te)/(tend-te+.01),b=min(tend,a+pk(.03,.16)*(1-.7*u)),oo=o+pk(-.35,.35)*lw/hw,k=rng()*50;
          if(rng()<.95-.5*u){run(g[u<.4?4:5],a,b,oo,k);run(g[5],b-.01,min(1,b+pk(.01,.05)),oo,k)}a=b+pk(.004,.03)*(.4+2*u)}
      }
      if(!dry){const e=1-1/M,q=[];for(let i=0;i<=16;i++)q.push(wob(start(i/8-1),(i/8-1)*e,z));for(let i=16;i>=0;i--)q.push(wob(start(i/8-1)+lw/len,(i/8-1)*e,z));C.globalAlpha=a0;poly(q,tones[2])}
      const K=round(w/(dry?9:4.6)*kd);
      for(let b=0;b<K;b++){
        const o=((b+rng())/K*2-1)*.98,e=o*o,g=G[dual&&o>split&&rng()<.7?1:min(4,floor(2.5+(rng()+rng()-1)*2.4))],k=rng()*50;
        const t0=start(o)+(rng()<.5?.02:.4)*rng(),t1=rng()<.4?min(tb,t0+pk(.1,.5)):min(1,tb+(1-tb)*pk(-.3,.5)-e*.2*rng()),Gx=g[rng()<.4?0:1];
        const seg=(a,z)=>{if(a<tb)run(Gx,a,min(z,tb),o,k);if(z>tb)run(g[2],max(a,tb),z,o,k)};
        if(rng()<tex*.7){const m=pk(.4,.9)*t1;seg(t0,m);seg(m+pk(.02,.09),t1)}else seg(t0,t1);
      }
      G.forEach((g,k)=>g.forEach((P2,i)=>{C.strokeStyle=tones[k];C.globalAlpha=a0*[.5,.7,.6,1,.85,.65][i];C.lineWidth=[4.2,2.4,1.6,lw,lw*.5,lw*.28][i]*(i<3?kd**-.5:1);C.stroke(P2)}));
      const side=c[0][2]*L[0]+c[0][3]*L[1]>0?1:-1,K2=dry?0:round(w/10*kd),d=1.5/hw*side,dk=blend(col,'#000000',.32),lt=blend(col,'#ffffff',.42);
      for(let h=0;h<2;h++){
        const dg=new Path2D(),lg=new Path2D();
        for(let b=h;b<K2;b+=2){const o=pk(-.95,.95),t0=start(o)+pk(0,.1),t1=tb*pk(.45,1.05),k=rng()*50;run(dg,t0,t1,o,k);run(lg,t0,t1,o+d,k)}
        if(h&&!dry){run(dg,start(.95),tb*pk(.5,.9),-.95*side);run(lg,start(.95),tb*pk(.3,.7),.95*side)}
        C.globalAlpha=(.25+.2*h)*tex*a0;C.lineWidth=1.9;C.strokeStyle=dk;C.stroke(dg);C.lineWidth=1.5;C.strokeStyle=lt;C.stroke(lg);
      }
      C.globalAlpha=1;
    }
    const N=v.strokes,U=8;
    for(let j=0;j<N+U;j++){
      const under=j<U,q=under?0:(j-U)/N,rng=random(900+j);
      let x,y;
      if(under){x=pick(-100,W+100);y=pick(-100,H+100)}
      else if(swirl){const f=pick(.05,1),b=gap+turn*f*(T-.4),r=r0*(.5+.75*f)*(1+(R()+R()-1)*(.38-.2*q));x=cx+r*cos(b)*1.15;y=cy+r*sin(b)}
      else{const u=pick(-1,1),d=(R()+R()+R()-1.5)*pick(140,380)*(1.1-.5*q)*(1-.75*u*u),w=amp*sin(u*fq*900+ph)+d;x=cx+u*900*ca-w*sa;y=cy+u*900*sa+w*ca}
      const hero=q<.07?1.35:q>.9?.6:1,width=under?pick(260,420):v.size*pick(.55,1.25)*(1.15-.4*q)*hero,len=under?pick(700,1200):v.length*pick(.6,1.35)*hero;
      let t=under?pick(.16,.32):sat(.22+.66*q+pick(-.34,.34));t=mix(t,round(t*4)/4,.6);
      stroke(x,y,swirl?min(len,max(150,2.3*hypot(x-cx,y-cy))):len,width,t,under?.3:1,rng,under);
    }
    C.fillStyle=radial(cx,cy,1250,alpha(p[0],0),[.55,alpha(p[0],0)],alpha(p[0],.55));C.fillRect(0,0,W,H);
    if(v.canvas)weave();
  }

