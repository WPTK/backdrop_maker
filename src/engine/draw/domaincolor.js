  function domaincolor(){
    const nz=round(v.zeros),np=round(v.poles),S=2.25*100/v.zoom,twist=v.twist/100,rings=!!v.rings,lines=!!v.lines;
    const cx=pick(-.4,.4),cy=pick(-.3,.3),zr=[],pl=[],rp=random(3);
    // zeros and poles sit on a loose ring of radius .3 to 1.6, kept apart so no knot swallows another
    const place=(list,n)=>{
      for(let i=0;i<n;i++){
        for(let tries=0;tries<30;tries++){
          const a=rp()*T,r=mix(.3,1.6,rp()),q=[cos(a)*r,sin(a)*r];
          if(list.every(o=>hypot(o[0]-q[0],o[1]-q[1])>.45)||tries===29){list.push(q);break}
        }
      }
    };
    place(zr,nz);place(pl,np);
    const cr=pick(-.12,.12)*twist,ci=pick(.25,.55)*sign()*twist;
    const b0=rgb(p[0]),b1=rgb(blend(p[0],p[1],.45));
    const GW=1280,GH=720,img=offscreen(GW,GH),X=img.getContext('2d'),id2=X.createImageData(GW,GH),dd=id2.data;
    for(let j=0,k=0;j<GH;j++)for(let i=0;i<GW;i++,k+=4){
      const px=(i+.5)*W/GW,py=(j+.5)*H/GH;
      const x=(px-W/2)/540*S+cx,y=(py-H/2)/540*S+cy;
      let lm=cr*x-ci*y,ph=ci*x+cr*y;
      for(let q=0;q<nz;q++){const a=x-zr[q][0],b=y-zr[q][1];lm+=.5*Math.log(a*a+b*b+1e-12);ph+=Math.atan2(b,a)}
      for(let q=0;q<np;q++){const a=x-pl[q][0],b=y-pl[q][1];lm-=.5*Math.log(a*a+b*b+1e-12);ph-=Math.atan2(b,a)}
      const t=((ph/T)%1+1)%1,u=.5+.5*cos(T*t);
      const ring=rings?.6+.4*cos(T*lm*.9):.85,ph2=abs((t*10)%1-.5);
      const line=lines?.84+.16*smooth(sat(ph2*9)):1;
      const f=sat(1-abs(lm)/9);
      const c=rgbRamp[round(512*sat(u*.85+.1))];
      const vg=sat(1-hypot(px-W/2,py-H/2)/1250),e=sat((.55+.45*ring)*line*(.55+.45*f)*(.6+.4*vg));
      const bg0=vg;
      for(let m=0;m<3;m++){
        const bgm=b1[m]+(b0[m]-b1[m])*(1-bg0);
        dd[k+m]=bgm+(c[m]-bgm)*e;
      }
      dd[k+3]=255;
    }
    X.putImageData(id2,0,0);
    C.imageSmoothingEnabled=true;C.imageSmoothingQuality='high';
    C.drawImage(img,0,0,W,H);
  }
