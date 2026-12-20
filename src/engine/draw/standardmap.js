  function standardmap(){
    // Orbits are traced in map space and binned on a fixed 1280 x 720 grid, then scaled to the canvas.
    const aw=1280,ah=720,ag=W/aw,per=1080*v.zoom*.01,pg=per/ag;
    const D=new Float32Array(aw*ah),Hh=new Float32Array(aw*ah);
    const rs=random(53),offx=rs()*pg,offy=rs()*pg,Kk=v.kick*.01*(.95+.1*rs()),orbits=v.orbits,steps=2600,G=40,seen=new Uint8Array(G*G);
    const tx=new Float32Array(steps),ty=new Float32Array(steps),ro=random(52);
    const mist=v.mist*.01,byOrbit=v.color===0;
    for(let o=0;o<orbits;o++){
      let th=ro()*T,pp=(ro()-.5)*T,mp=0;
      seen.fill(0);let cells=0;
      for(let s=0;s<steps;s++){
        pp+=Kk*sin(th);pp-=T*floor((pp+P)/T);
        th+=pp;th-=T*floor(th/T);
        tx[s]=th;ty[s]=pp;mp+=abs(pp);
        const g=((th/T*G)|0)*G+(((pp+P)/T*G)|0);if(!seen[g]){seen[g]=1;cells++}
      }
      const chaotic=cells>G*G*.2,hue=chaotic?.1+.4*mist:byOrbit?.35+.65*ro():.3+.7*sat(mp/steps/P*1.1),wt=chaotic?(.5+mist*1.6):1;
      for(let s=0;s<steps;s++){
        const a=(tx[s]-P)/T*pg,b=ty[s]/T*pg;
        const X=offx+aw/2+a,Y=offy+ah/2+b;
        for(let ky=-1;ky<=1;ky++){
          const yy=(Y+ky*pg)|0;if(yy<0||yy>=ah)continue;
          for(let kx=-2;kx<=2;kx++){
            const xx=(X+kx*pg)|0;
            if(xx>=0&&xx<aw){const q=yy*aw+xx;D[q]+=wt;Hh[q]+=hue*wt}
          }
        }
      }
    }
    const img=C.createImageData(aw,ah),dat=img.data,kd=.034*(1800/orbits);
    for(let j=0,k=0;j<ah;j++)for(let i=0;i<aw;i++,k+=4){
      let d=0,a=0;
      for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){
        const x=i+di,y=j+dj;
        if(x>=0&&y>=0&&x<aw&&y<ah){const r=y*aw+x;d+=D[r];a+=Hh[r]}
      }
      const hue=d?a/d:0,t=1-exp(-d*kd);
      const x=(i+.5)*ag,y=(j+.5)*ag,bg=.05+.07*exp(-2*pow(hypot((x-W/2)/1000,(y-H/2)/650),2));
      const c=rgbRamp[round(512*sat(bg+t*(.06+.9*pow(hue,1.6))))];
      dat[k]=c[0];dat[k+1]=c[1];dat[k+2]=c[2];dat[k+3]=255;
    }
    const oc=offscreen(aw,ah);oc.getContext('2d').putImageData(img,0,0);
    C.imageSmoothingEnabled=true;C.imageSmoothingQuality='high';
    C.drawImage(oc,0,0,W,H);
  }
