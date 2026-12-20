  function curlsmoke(){
    // Everything is simulated on a fixed 960 x 540 grid (2 design units a cell), then scaled up, so every size matches.
    const gw=480,gh=272,gs=W/gw,fs=1/v.scale,ox=R()*200,oy=R()*200;
    const psi=new Float32Array((gw+2)*(gh+2));
    for(let j=0;j<gh+2;j++)for(let i=0;i<gw+2;i++)psi[j*(gw+2)+i]=fbm(i*gs*fs+ox,j*gs*fs+oy,4);
    const vx=new Float32Array(gw*gh),vy=new Float32Array(gw*gh);
    for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){
      const q=(j+1)*(gw+2)+i+1,k=j*gw+i;
      vx[k]=(psi[q+gw+2]-psi[q-gw-2])/2;vy[k]=-(psi[q+1]-psi[q-1])/2;
    }
    const aw=960,ah=540,ag=W/aw;
    const D=new Float32Array(aw*ah),A=new Float32Array(aw*ah);
    const rs=random(61),n=v.sources;
    const src=[];for(let i=0;i<n;i++)src.push([n<2?W/2+(rs()-.5)*500:mix(260,W-260,(i+.5+(rs()-.5)*.5)/n),mix(250,H-250,rs())]);
    const steps=v.length,hs=pick(70,100)*v.scale/260,per=floor(48000/n);
    const gauss=()=>{let a=0;for(let i=0;i<4;i++)a+=R();return(a-2)*1.7};
    for(let m=0;m<per*n;m++){
      const sc=src[m%n];let x=sc[0]+gauss()*45,y=sc[1]+gauss()*45;
      for(let st=0;st<steps;st++){
        const gx=x/gs,gy=y/gs;
        if(gx<0||gy<0||gx>=gw-1||gy>=gh-1)break;
        const i=gx|0,j=gy|0,fx=gx-i,fy=gy-j,k=j*gw+i;
        const ux=mix(mix(vx[k],vx[k+1],fx),mix(vx[k+gw],vx[k+gw+1],fx),fy);
        const uy=mix(mix(vy[k],vy[k+1],fx),mix(vy[k+gw],vy[k+gw+1],fx),fy);
        x+=ux*hs+(R()-.5)*1.1;y+=uy*hs+(R()-.5)*1.1;
        const ax=x/ag-.5,ay=y/ag-.5,ix=floor(ax),iy=floor(ay);
        if(ix<0||iy<0||ix>=aw-1||iy>=ah-1)continue;
        const fx2=ax-ix,fy2=ay-iy,q=iy*aw+ix,a=st/steps;
        const w0=(1-fx2)*(1-fy2),w1=fx2*(1-fy2),w2=(1-fx2)*fy2,w3=fx2*fy2;
        D[q]+=w0;D[q+1]+=w1;D[q+aw]+=w2;D[q+aw+1]+=w3;
        A[q]+=w0*a;A[q+1]+=w1*a;A[q+aw]+=w2*a;A[q+aw+1]+=w3*a;
      }
    }
    // soften: two box-blur passes, the radius set by the Softness setting
    const rad2=v.soft;
    const blur=(buf)=>{
      const t=new Float32Array(buf.length),r=rad2,inv=1/(2*r+1);
      for(let pass=0;pass<2;pass++){
        for(let j=0;j<ah;j++){let s0=0;const o=j*aw;
          for(let i=-r;i<=r;i++)s0+=buf[o+min(aw-1,max(0,i))];
          for(let i=0;i<aw;i++){t[o+i]=s0*inv;s0+=buf[o+min(aw-1,i+r+1)]-buf[o+max(0,i-r)]}}
        for(let i=0;i<aw;i++){let s0=0;
          for(let j=-r;j<=r;j++)s0+=t[min(ah-1,max(0,j))*aw+i];
          for(let j=0;j<ah;j++){buf[j*aw+i]=s0*inv;s0+=t[min(ah-1,j+r+1)*aw+i]-t[max(0,j-r)*aw+i]}}
      }
    };
    blur(D);blur(A);
    const img=C.createImageData(aw,ah),dat=img.data,gl=v.glow*.01;
    const kd=.07*(.4+1.2*gl)*(320/steps)**.6;
    for(let j=0,k=0,q=0;j<ah;j++)for(let i=0;i<aw;i++,k+=4,q++){
      const x=(i+.5)*ag,y=(j+.5)*ag,d=D[q];
      const age=d>1e-6?A[q]/d:0,t=1-exp(-d*kd);
      const bg=.07+.07*exp(-2*pow(hypot((x-W/2)/1100,(y-H/2)/700),2));
      const c=rgbRamp[round(512*sat(bg+pow(t,.9)*(.22+.5*age)*(.7+.5*gl)))];
      dat[k]=c[0];dat[k+1]=c[1];dat[k+2]=c[2];dat[k+3]=255;
    }
    const oc=offscreen(aw,ah),ox2=oc.getContext('2d');ox2.putImageData(img,0,0);
    C.imageSmoothingEnabled=true;C.imageSmoothingQuality='high';
    C.drawImage(oc,0,0,W,H);
  }
