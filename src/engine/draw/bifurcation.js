  function bifurcation(){
    const kind=v.map|0;
    const horiz=!(v.flip|0),mirror=!!v.mirror;
    const zoom=v.zoom/100,glow=v.glow/100;
    // each map is traced over the range of its parameter that goes from one steady value to chaos
    const lo=[2.9,-.4,1.8][kind],hi0=[4,1,3.2][kind],wa=[0,-1,0][kind],wb=[1,1.4,2.8][kind];
    const hi=hi0-(hi0-lo)*pick(0,.14),flipS=sign()>0,r0=min(hi-(hi-lo)*.2,max(lo,mix(lo,hi-(hi-lo)*.42,zoom*.8)+pick(-.16,.16)*(hi-lo))),po=pick(-.14,.14);
    const f=[
      (r,x)=>r*x*(1-x),
      (r,x)=>exp(-6.2*x*x)-r,
      (r,x)=>x*exp(r*(1-x))
    ][kind];
    // fixed simulation grid: parameter across NR cells, state up NV cells, whatever the canvas size
    const NR=1920,NV=1080,sub=NR*2,dens=new Float32Array(NR*NV);
    const rj=random(11);
    for(let c=0;c<sub;c++){
      const r=r0+(hi-r0)*(c+.5)/sub;let x=[.5,.1,1][kind]+(rj()-.5)*.1;
      for(let i=0;i<300;i++)x=f(r,x);
      const col=c>>1;
      for(let i=0;i<2000;i++){
        x=f(r,x);
        const yy=(x-wa)/(wb-wa),j=round((flipS?yy:1-yy)*(NV-1)+(rj()-.5)*1.2);
        if(j>=0&&j<NV)dens[j*NR+col]+=1;
      }
    }
    const blurV=(src,r,out)=>{
      const wgt=r+1;
      for(let j=0;j<NV;j++)for(let i=0;i<NR;i++){
        let a=0;
        for(let d=-r;d<=r;d++){const jj=j+d;if(jj>=0&&jj<NV)a+=src[jj*NR+i]*(wgt-abs(d))}
        out[j*NR+i]=a/(wgt*wgt);
      }
      return out;
    };
    const bl=blurV(dens,2,new Float32Array(NR*NV));
    // soft glow: a wide box blur in both directions
    const box=(src,r)=>{
      const tmp=new Float32Array(NR*NV),out=new Float32Array(NR*NV),inv=1/(2*r+1);
      for(let j=0;j<NV;j++){let a=0;const o=j*NR;for(let i=-r;i<=r;i++)a+=src[o+min(NR-1,max(0,i))];
        for(let i=0;i<NR;i++){tmp[o+i]=a*inv;a+=src[o+min(NR-1,i+r+1)]-src[o+max(0,i-r)]}}
      for(let i=0;i<NR;i++){let a=0;for(let j=-r;j<=r;j++)a+=tmp[min(NV-1,max(0,j))*NR+i];
        for(let j=0;j<NV;j++){out[j*NR+i]=a*inv;a+=tmp[min(NV-1,j+r+1)*NR+i]-tmp[max(0,j-r)*NR+i]}}
      return out;
    };
    const gl=box(box(bl,7),7);
    let mx=0,mg=0;for(let i=0;i<bl.length;i+=3){if(bl[i]>mx)mx=bl[i];if(gl[i]>mg)mg=gl[i]}
    const lm=Math.log(1+mx*.3),lg=Math.log(1+mg*.3),b0=rgb(p[0]),b1=rgb(blend(p[0],p[1],.7));
    const img=offscreen(1920,1080),X=img.getContext('2d'),id2=X.createImageData(1920,1080),dd=id2.data;
    for(let py=0,k=0;py<1080;py++)for(let px=0;px<1920;px++,k+=4){
      const fv=horiz?(py+.5)/1080:(px+.5)/1920,mv=mirror?.5*abs(2*fv-1):fv;
      const vr=min(NV-1,floor(mv*NV)),rc=horiz?px:min(NR-1,floor((py+.5)*NR/1080)),q=vr*NR+rc;
      const t=Math.log(1+bl[q]*.3)/lm,tg=Math.log(1+gl[q]*.3)/lg,u=rc/NR;
      const px2=px+.5,py2=py+.5;
      const vg=sat(1-hypot((px2-1920*.55)/1920,(py2-540)/1080)*.9);
      const c=rgbRamp[round(512*sat(.2+po+.48*u+.3*t))],cg=rgbRamp[round(512*sat(.3+po+.5*u))];
      const kk=pow(t,.62),kg=min(1,pow(tg,.9)*glow*1.15);
      for(let m=0;m<3;m++){
        let a=b0[m]+(b1[m]-b0[m])*vg;
        a+=(cg[m]-a)*kg;
        a+=(c[m]-a)*kk;
        dd[k+m]=a;
      }
      dd[k+3]=255;
    }
    X.putImageData(id2,0,0);
    C.imageSmoothingEnabled=true;C.imageSmoothingQuality='high';
    C.drawImage(img,0,0,W,H);
  }
