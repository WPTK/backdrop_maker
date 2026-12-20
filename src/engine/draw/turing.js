  function turing(){
    const kind=+(v.pattern??0);
    // feed, kill, iterations, starting-seed scale
    const presets=[[.0545,.062,1800],[.03,.0625,1500],[.078,.061,1700]];
    let [f,k,ITER]=presets[kind];
    if(kind===0)f+=pick(-.001,.001);
    const GW=floor(v.fineness),GH=round(GW*9/16),S=GW+2,N=S*(GH+2),Db=.5;
    let A=new Float32Array(N).fill(1),B=new Float32Array(N),A2=new Float32Array(N),B2=new Float32Array(N);
    const rs=random(11),n=floor(v.seeds*GW/300);
    for(let q=0;q<n;q++){
      const cx=1+floor(rs()*(GW-8)),cy=1+floor(rs()*(GH-8));
      for(let y=0;y<6;y++)for(let x=0;x<6;x++){const i=(cy+y)*S+cx+x;A[i]=0;B[i]=1}
    }
    for(let y=1;y<=GH;y++)for(let x=1;x<=GW;x++){const i=y*S+x;B[i]=max(B[i],rs()*.02)}
    const wrap=M=>{
      for(let y=1;y<=GH;y++){M[y*S]=M[y*S+GW];M[y*S+GW+1]=M[y*S+1]}
      for(let x=0;x<S;x++){M[x]=M[GH*S+x];M[(GH+1)*S+x]=M[S+x]}
    };
    const fk=f+k;
    for(let it=0;it<ITER;it++){
      wrap(A);wrap(B);
      for(let y=1;y<=GH;y++){
        for(let i=y*S+1,e=i+GW;i<e;i++){
          const a=A[i],b=B[i];
          const la=.2*(A[i-1]+A[i+1]+A[i-S]+A[i+S])+.05*(A[i-S-1]+A[i-S+1]+A[i+S-1]+A[i+S+1])-a;
          const lb=.2*(B[i-1]+B[i+1]+B[i-S]+B[i+S])+.05*(B[i-S-1]+B[i-S+1]+B[i+S-1]+B[i+S+1])-b;
          const ab=a*b*b;
          A2[i]=a+la-ab+f*(1-a);
          B2[i]=b+Db*lb+ab-fk*b;
        }
      }
      let t=A;A=A2;A2=t;t=B;B=B2;B2=t;
    }
    const OW=960,OH=540,cv=offscreen(OW,OH),cx=cv.getContext('2d'),img=cx.createImageData(OW,OH),d=img.data;
    const bs=(x,y)=>{
      x=x*GW/OW-.5;y=y*GH/OH-.5;
      const i=floor(x),j=floor(y),a=x-i,b=y-j;
      const g=(u,w)=>B[(((w+GH)%GH)+1)*S+((u+GW)%GW)+1];
      return mix(mix(g(i,j),g(i+1,j),a),mix(g(i,j+1),g(i+1,j+1),a),b);
    };
    const gain=GW/300,relief=v.relief*.01*9*gain;
    for(let y=0;y<OH;y++)for(let x=0;x<OW;x++){
      const c=bs(x,y),gx=bs(x+1,y)-bs(x-1,y),gy=bs(x,y+1)-bs(x,y-1);
      const q=smooth(sat(c*3.2-.05));
      const lit=(-gx-gy)*relief;
      const vig=1-.35*pow(hypot((x/OW-.5)*1.1,(y/OH-.5)),2)*2;
      const t=sat((.06+.7*q+lit*.5)*vig+.03);
      const col=rgbRamp[round(512*t)],o=(y*OW+x)*4;
      d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255;
    }
    cx.putImageData(img,0,0);
    C.imageSmoothingEnabled=true;C.imageSmoothingQuality='high';
    C.drawImage(cv,0,0,W,H);
  }
