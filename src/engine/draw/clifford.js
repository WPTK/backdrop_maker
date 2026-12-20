  function clifford(){
    // the orbit of a two-dimensional map is counted into a fixed 1280 x 720 grid, then scaled to the canvas
    const GW=1280,GH=720,fam=v.family,fold=v.fold,steps=round(v.detail*1e6),gam=100/v.glow,fillK=v.fill/100;
    const rr=random(31),ra=()=>rr()*4.4-2.2;
    const dj=fam===1;
    const test=(a,b,c,d)=>{
      let x=.1,y=.1,mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;
      for(let i=0;i<14000;i++){
        let nx,ny;
        if(dj){nx=sin(a*y)-cos(b*x);ny=sin(c*x)-cos(d*y)}else{nx=sin(a*y)+c*cos(a*x);ny=sin(b*x)+d*cos(b*y)}
        x=nx;y=ny;
        if(i<100)continue;
        if(x<mnx)mnx=x;if(x>mxx)mxx=x;if(y<mny)mny=y;if(y>mxy)mxy=y;
      }
      const sx=mxx-mnx,sy=mxy-mny;if(!(sx>1.4&&sy>1.4))return null;
      const seen=new Uint8Array(4096);let cells=0;x=.1;y=.1;
      for(let i=0;i<14000;i++){
        let nx,ny;
        if(dj){nx=sin(a*y)-cos(b*x);ny=sin(c*x)-cos(d*y)}else{nx=sin(a*y)+c*cos(a*x);ny=sin(b*x)+d*cos(b*y)}
        x=nx;y=ny;
        if(i<100)continue;
        const k=floor((x-mnx)/sx*63.99)+64*floor((y-mny)/sy*63.99);if(!seen[k]){seen[k]=1;cells++}
      }
      return cells>1000&&cells<2800?[mnx,mxx,mny,mxy]:null;
    };
    let a,b,c,d,bb=null;
    for(let t=0;t<600&&!bb;t++){a=ra();b=ra();c=ra();d=ra();bb=test(a,b,c,d)}
    if(!bb){a=-1.4;b=1.6;c=1;d=.7;bb=[-2.5,2.5,-2.5,2.5]}
    const sx=bb[1]-bb[0],sy=bb[3]-bb[2],uni=min(GW*.92/sx,GH*.92/sy);
    const kx=mix(uni,GW*.92/sx,fillK),ky=mix(uni,GH*.92/sy,fillK);
    const ox=GW/2-(bb[0]+bb[1])/2*kx,oy=GH/2-(bb[2]+bb[3])/2*ky;
    const D=new Float32Array(GW*GH);let hs=(seed*2654435761)|0;
    let x=.1,y=.1;
    for(let i=0;i<steps;i++){
      let nx,ny;
      if(dj){nx=sin(a*y)-cos(b*x);ny=sin(c*x)-cos(d*y)}
      else{nx=sin(a*y)+c*cos(a*x);ny=sin(b*x)+d*cos(b*y)}
      x=nx;y=ny;
      hs=(Math.imul(hs,1664525)+1013904223)|0;
      const px=(x*kx+ox+(hs>>>8)/16777216-.5)|0;
      hs=(Math.imul(hs,1664525)+1013904223)|0;
      const py=(y*ky+oy+(hs>>>8)/16777216-.5)|0;
      if(px>=0&&py>=0&&px<GW&&py<GH){
        D[py*GW+px]++;
        if(fold>=1)D[py*GW+(GW-1-px)]++;
        if(fold>=2){D[(GH-1-py)*GW+px]++;D[(GH-1-py)*GW+(GW-1-px)]++}
      }
    }
    const E=new Float32Array(GW*GH);
    for(let j=1;j<GH-1;j++)for(let i=1;i<GW-1;i++){
      const k=j*GW+i;
      E[k]=(D[k]*4+(D[k-1]+D[k+1]+D[k-GW]+D[k+GW])*2+D[k-GW-1]+D[k-GW+1]+D[k+GW-1]+D[k+GW+1])/16;
    }
    const smp=[];for(let k=0;k<GW*GH;k+=5)if(E[k]>0)smp.push(E[k]);
    smp.sort((m,n)=>m-n);
    const ref=smp.length?smp[floor(smp.length*.997)]*2.2:1,lm=Math.log(1+ref);
    const cv=offscreen(GW,GH),cx=cv.getContext('2d'),img=cx.createImageData(GW,GH),px=img.data;
    for(let k=0,q=0;k<GW*GH;k++,q+=4){
      const t=pow(sat(Math.log(1+E[k])/lm),gam)*.97,col=rgbRamp[round(sat(t)*512)];
      px[q]=col[0];px[q+1]=col[1];px[q+2]=col[2];px[q+3]=255;
    }
    cx.putImageData(img,0,0);
    C.imageSmoothingEnabled=true;C.imageSmoothingQuality='high';
    C.drawImage(cv,0,0,W,H);
  }
