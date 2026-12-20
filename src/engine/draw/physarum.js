  function physarum(){
    // A slime-mould agent simulation on a fixed 640 x 360 wrapped grid, so every output size shows the same network.
    const mw=640,mh=360,N=mw*mh;
    const A=new Float32Array(N),B=new Float32Array(N);
    const na=floor(v.agents*1000),ax=new Float32Array(na),ay=new Float32Array(na),ah=new Float32Array(na),r1=random(11),r2=random(12);
    for(let i=0;i<na;i++){ax[i]=r1()*mw;ay[i]=r1()*mh;ah[i]=r1()*T}
    const SD=v.reach,SA=.7,TA=.5,SP=1.4,DEP=5,DEC=v.fade/100,steps=95;
    const at=(x,y)=>{let ix=x|0,iy=y|0;if(x<0)ix=mw-1-((-x|0)%mw);else if(ix>=mw)ix%=mw;if(y<0)iy=mh-1-((-y|0)%mh);else if(iy>=mh)iy%=mh;return A[iy*mw+ix]};
    const box=(src,dst,dec)=>{
      for(let y=0;y<mh;y++){const o=y*mw;for(let x=0;x<mw;x++){dst[o+x]=src[o+(x?x-1:mw-1)]+src[o+x]+src[o+(x<mw-1?x+1:0)]}}
      for(let y=0;y<mh;y++){const o=y*mw,u=(y?y-1:mh-1)*mw,d=(y<mh-1?y+1:0)*mw;for(let x=0;x<mw;x++){src[o+x]=(dst[u+x]+dst[o+x]+dst[d+x])*dec/9}}
    };
    for(let step=0;step<steps;step++){
      for(let i=0;i<na;i++){
        let x=ax[i],y=ay[i],h=ah[i];
        const c=at(x+cos(h)*SD,y+sin(h)*SD),l=at(x+cos(h-SA)*SD,y+sin(h-SA)*SD),r=at(x+cos(h+SA)*SD,y+sin(h+SA)*SD);
        if(c>l&&c>r){}else if(c<l&&c<r)h+=r2()<.5?-TA:TA;else if(l>r)h-=TA;else if(r>l)h+=TA;
        x+=cos(h)*SP;y+=sin(h)*SP;
        if(x<0)x+=mw;else if(x>=mw)x-=mw;if(y<0)y+=mh;else if(y>=mh)y-=mh;
        ax[i]=x;ay[i]=y;ah[i]=h;A[(y|0)*mw+(x|0)]+=DEP;
      }
      box(A,B,DEC);
    }
    // Normalise by a high percentile so the look does not depend on agent count.
    const S=new Float32Array(1200);for(let i=0;i<1200;i++)S[i]=A[(i*191)%N];S.sort();const ref=S[1170]+1e-3;
    const G=A.slice();for(let k=0;k<5;k++)box(G,B,1);
    let gmax=0;for(let i=0;i<N;i++)if(G[i]>gmax)gmax=G[i];
    const f=(arr,fx,fy,sc)=>{const x=fx/3-.5,y=fy/3-.5,i=floor(x),j=floor(y),a=x-i,b=y-j,ii=(i+mw)%mw,jj=(j+mh)%mh,i2=(ii+1)%mw,j2=(jj+1)%mh;
      return mix(mix(arr[jj*mw+ii],arr[jj*mw+i2],a),mix(arr[j2*mw+ii],arr[j2*mw+i2],a),b)/sc};
    const glow=v.glow/100;
    field((x,y)=>{
      const t=sat(f(A,x,y,ref)),bl=sat(f(G,x,y,gmax*.5));
      const dx=(x-W/2)/(W/2),dy=(y-H/2)/(H/2),vg=1-.22*smooth(sat((dx*dx+dy*dy-.25)/1.1));
      return (.8*pow(t,.85)+.7*glow*pow(bl,1.4))*vg;
    });
  }
