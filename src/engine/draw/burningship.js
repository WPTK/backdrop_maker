  function burningship(){
    const wins=[[-1.7,-0.05,.25],[-1.62,-0.03,.15],[-1.7615,-0.0265,.13]];
    const rj=random(8),[bx,by,wd]=wins[round(v.region)],jx=(rj()-.5)*wd*.7,jy=(rj()-.5)*wd*.4;
    const x0=bx+jx,y0=by+jy;
    const ss=min(s,1),w=round(W*ss),h=round(H*ss),k=wd/W,N=round(v.depth),rim=v.rim*.01;
    const G=new Float32Array(w*h);
    for(let j=0;j<h;j++){
      const ci=y0+((j+.5)/ss-H/2)*k;
      for(let i=0;i<w;i++){
        const cr=x0+((i+.5)/ss-W/2)*k;
        let zr=0,zi=0,n=0,r2=0;
        for(;n<N;n++){const t=zr*zr-zi*zi+cr;zi=abs(2*zr*zi)+ci;zr=t;r2=zr*zr+zi*zi;if(r2>256)break}
        G[j*w+i]=n>=N?0:1-exp(-(n+1-Math.log(Math.log(r2)*.5)/Math.LN2)/20);
      }
    }
    const B=new Float32Array(w*h);
    for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const q=j*w+i;
      B[q]=(G[q]*4+G[q-1]*2+G[q+1]*2+G[q-w]*2+G[q+w]*2+G[q-w-1]+G[q-w+1]+G[q+w-1]+G[q+w+1])/16}
    const lr=rgb(p[0]),l4=rgb(p[4]),flip=lr[0]+lr[1]+lr[2]>l4[0]+l4[1]+l4[2];
    field((x,y)=>{
      const i=min(w-2,max(1,floor(x*ss))),j=min(h-2,max(1,floor(y*ss))),q=j*w+i;
      const b=B[q],gx=B[q+1]-B[q-1],gy=B[q+w]-B[q-w];
      const hl=sat(.5-(gx+gy)*.7*ss*12);
      const o=sat(b*.78+(hl-.5)*.6*rim*sat(b*3)+(y/H-.5)*.06);return flip?1-o:o;
    });
    C.fillStyle=radial(W/2,H/2,W*.75,alpha(p[0],0),alpha(p[0],.35));C.fillRect(0,0,W,H);
  }
