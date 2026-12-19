  function dragon(){
    const n=v.order,N=1<<n,one=v.copies===1,dark=rgb(p[0]).reduce((a,b)=>a+b)<430,lite=dark?p[4]:p[0],fade=dark?blend(p[0],'#000000',.6):p[0];
    const k0=floor(R()*4),gap=R()<.5&&v.copies===2?2:1,quarter=one?0:P/2,r0=R();
    const spin=(one?floor(r0*2)*P+(r0*2%1-.5)*.4:r0*T)+v.tilt*rad,ox=pick(-300,300)*(one?.3:1),oy=pick(-80,80)*(one?.3:1);
    const flip=sign(),zoom=pick(.88,1.14),c0=floor(R()*4),used=Array.from({length:v.copies},(_,j)=>(k0+j*gap)*quarter);
    const X=new Int32Array(N+1),Y=new Int32Array(N+1);
    for(let i=0,d=0;i<N;i++){
      if(i)d=(d+((((i&-i)<<1)&i)?3:1))&3;
      X[i+1]=X[i]+(d===0?1:d===2?-1:0);Y[i+1]=Y[i]+(d===1?flip:d===3?-flip:0);
    }
    const a0=spin-Math.atan2(Y[N],X[N]),L=hypot(X[N],Y[N]);
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    const rot=used.map(k=>[cos(a0+k)/L,sin(a0+k)/L]);
    for(const [c,q] of rot)for(let i=0;i<=N;i++){
      const x=X[i]*c-Y[i]*q,y=X[i]*q+Y[i]*c;
      x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y);
    }
    const sc=zoom*[.82,1.1,1.3,1.55][v.copies-1]*min(W/(x1-x0),H/(y1-y0)),seg=sc/L,w=seg*v.width/100;
    const cx=960+ox-(x0+x1)/2*sc,cy=540+oy-(y0+y1)/2*sc;
    const chunk=max(1,N>>8),GW=256,GH=151,G=new Float32Array(GW*GH*4),tone=[.98,.55,.8,.46];
    const curves=rot.map(([c,q],j)=>{
      const px=new Float32Array(N+1),py=new Float32Array(N+1),parts=[],all=new Path2D();
      for(let i=0;i<=N;i++){px[i]=cx+(X[i]*c-Y[i]*q)*sc;py[i]=cy+(X[i]*q+Y[i]*c)*sc}
      for(let a=0;a<N;a+=chunk){
        const u=a/N,col=blend(shade(one?.98-.44*u:tone[(j+c0)%4]+.04-.26*u),fade,.28*u*u),cc=rgb(col),path=new Path2D();
        path.moveTo((px[a]+px[a+1])/2,(py[a]+py[a+1])/2);
        for(let i=a+1;i<=a+chunk;i++){
          if(i===N)path.lineTo(px[i],py[i]);
          else if(v.rounded)path.arcTo(px[i],py[i],(px[i]+px[i+1])/2,(py[i]+py[i+1])/2,seg*.5);
          else{path.lineTo(px[i],py[i]);if(i===a+chunk)path.lineTo((px[i]+px[i+1])/2,(py[i]+py[i+1])/2)}
          const ix=floor((px[i]+px[i-1])/16+8),iy=floor((py[i]+py[i-1])/16+8);
          if(ix>=0&&iy>=0&&ix<GW&&iy<GH){const k=(iy*GW+ix)*4,m=seg*w/64;G[k]+=cc[0]*m;G[k+1]+=cc[1]*m;G[k+2]+=cc[2]*m;G[k+3]+=m}
        }
        all.addPath(path);parts.push([path,col]);
      }
      return [all,parts];
    });
    const tmp=new Float32Array(G.length),r=4;
    for(let pass=0;pass<6;pass++){
      const hor=pass%2===0,len=hor?GW:GH,other=hor?GH:GW;
      for(let o=0;o<other;o++)for(let ch=0;ch<4;ch++){
        const at=i=>(hor?o*GW+i:i*GW+o)*4+ch;let acc=0;
        for(let i=0;i<=r;i++)acc+=G[at(i)];
        for(let i=0;i<len;i++){
          tmp[at(i)]=acc/(2*r+1);
          if(i-r>=0)acc-=G[at(i-r)];if(i+r+1<len)acc+=G[at(i+r+1)];
        }
      }
      G.set(tmp);
    }
    const F=new Float32Array(GW*GH*3),gain=v.glow/100,o1=pick(0,99),o2=pick(0,99),pc=rgb(p[4]),sig=2*(80+seg*1.8)**2,glare=(one?.12:.25)+.45*gain;
    for(let iy=0,k=0;iy<GH;iy++)for(let ix=0;ix<GW;ix++,k++){
      const x=ix*8-60,y=iy*8-60,t=smooth(sat(hypot(x-960-ox,y-540-oy)/1250)),e=glare*exp(-((x-cx)**2+(y-cy)**2)/sig);
      const b=rgbRamp[round(512*sat(.2*(1-t)+.075*fbm(x*.0016+o1,y*.0016+o2,4)*(1-.4*t)))];
      const m=G[k*4+3],a=gain*(1-exp(-m*1.6))*.64;
      for(let c=0;c<3;c++)F[k*3+c]=mix(m>1e-6?mix(b[c],G[k*4+c]/m,a):b[c],pc[c],e);
    }
    const out=[0,0,0];
    field((x,y)=>{
      const gx=x/8+7.5,gy=y/8+7.5,ix=floor(gx),iy=floor(gy),fx=gx-ix,fy=gy-iy,k=(iy*GW+ix)*3,K=k+GW*3;
      for(let c=0;c<3;c++)out[c]=mix(mix(F[k+c],F[k+3+c],fx),mix(F[K+c],F[K+3+c],fx),fy);
      return out;
    });
    C.globalAlpha=.75;C.lineWidth=w+seg*.22;C.strokeStyle=p[0];
    for(const [all] of curves)C.stroke(all);
    C.globalAlpha=1;C.lineWidth=w;
    for(const [,parts] of curves)for(const [path,col] of parts){C.strokeStyle=col;C.stroke(path)}
    C.save();C.translate(-w*.16,-w*.2);C.lineWidth=w*.28;
    for(const [,parts] of curves)for(const [path,col] of parts){C.strokeStyle=blend(col,lite,.3);C.stroke(path)}
    C.restore();
    const pr=max(10,seg*.6),hi=dark?blend(p[4],'#ffffff',.5):p[4];
    halo(cx,cy,pr*3.4,hi,.3+.4*gain);
    circle(cx,cy,pr+seg*.1,alpha(p[0],.6));
    circle(cx,cy,pr,radial(cx-pr*.35,cy-pr*.4,pr*1.5,hi,[.45,p[4]],shade(.8)));
  }
