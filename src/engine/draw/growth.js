  function growth(){
    // Folds grow by reaction-diffusion on a fixed grid (a grid cell is a fixed patch of the 1920 x 1080 space),
    // so the pattern is identical at every output size.
    const gw=round(mix(320,220,sat((v.size-40)/160))),gh=round(gw*H/W),N=gw*gh,cellW=W/gw;
    const modes=[[.037,.06],[.046,.063]],F=modes[v.kind][0],K=modes[v.kind][1];
    const relief=v.relief/100,tints=v.tints/100,rs=random(21);
    let U=new Float32Array(N).fill(1),V=new Float32Array(N),U2=new Float32Array(N),V2=new Float32Array(N);
    const seedCount=round(N/500);
    for(let s=0;s<seedCount;s++){
      const cx=floor(rs()*gw),cy=floor(rs()*gh);
      for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){
        const x=cx+a,y=cy+b;if(x<0||y<0||x>=gw||y>=gh)continue;
        const k=y*gw+x;U[k]=.5;V[k]=.25;
      }
    }
    for(let k=0;k<N;k++)V[k]+=.01*rs();
    const iters=2000,du=.2,dv=.1;
    for(let it=0;it<iters;it++){
      for(let y=0;y<gh;y++){
        const ym=(y>0?y-1:y)*gw,yp=(y<gh-1?y+1:y)*gw,y0=y*gw;
        for(let x=0;x<gw;x++){
          const xm=x>0?x-1:x,xp=x<gw-1?x+1:x,k=y0+x,u=U[k],w=V[k];
          const lu=U[ym+x]+U[yp+x]+U[y0+xm]+U[y0+xp]-4*u,lv=V[ym+x]+V[yp+x]+V[y0+xm]+V[y0+xp]-4*w;
          const uvv=u*w*w;
          U2[k]=u+du*lu-uvv+F*(1-u);
          V2[k]=w+dv*lv+uvv-(F+K)*w;
        }
      }
      let t=U;U=U2;U2=t;t=V;V=V2;V2=t;
    }
    // height from the V chemical; normalise to its own range so every kind fills the palette the same way
    let lo=1e9,hi=-1e9;
    for(let k=0;k<N;k++){if(V[k]<lo)lo=V[k];if(V[k]>hi)hi=V[k]}
    const sc=1/max(.05,hi-lo);
    const hAt=(i,j)=>V[min(gh-1,max(0,j))*gw+min(gw-1,max(0,i))];
    const sample=(gx,gy)=>{
      const i=floor(gx),j=floor(gy),a=smooth(gx-i),b=smooth(gy-j);
      return mix(mix(hAt(i,j),hAt(i+1,j),a),mix(hAt(i,j+1),hAt(i+1,j+1),a),b);
    };
    const ox=pick(0,100),oy=pick(0,100),lx=-.6,ly=-.8;
    const cA=rgbRamp[0];
    field((x,y)=>{
      const gx=x/cellW-.5,gy=y/cellW-.5;
      const hh=(sample(gx,gy)-lo)*sc,hx=(sample(gx+.5,gy)-sample(gx-.5,gy))*sc,hy=(sample(gx,gy+.5)-sample(gx,gy-.5))*sc;
      const rid=sat(hh*1.25);
      // coral tint drifts slowly across the surface
      const tint=.34+.3*tints*(fbm(x/520+ox,y/520+oy,2)+.3);
      const lit=sat(.5-(hx*lx+hy*ly)*relief*3.2);
      const vx=(x-W/2)/(W/2),vy=(y-H/2)/(H/2),vig=1-.28*(vx*vx*.6+vy*vy*.8);
      const tt=sat((tint*.55+.1)*(.55+.45*rid)+rid*.28*lit*(.4+relief)+.14*(lit-.5)*relief);
      const c=rgbRamp[round(512*sat(tt*vig+ .0))];
      // valleys sink toward the shadow colour
      const sh=sat(1-rid*1.5)*.4;
      return [mix(c[0],cA[0],sh),mix(c[1],cA[1],sh),mix(c[2],cA[2],sh)];
    });
  }
