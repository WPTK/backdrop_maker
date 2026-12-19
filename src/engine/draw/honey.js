  function honey(){
    const r=v.cell,step=r*sqrt(3),rr=max(2,r-v.gap*.55);
    rect(linear(0,0,W,H,p[0],shade(.19),p[0]));
    const glow=random(606);
    for(let j=-1;j<H/(1.5*r)+2;j++)for(let i=-1;i<W/step+1;i++){
      const x=step*(i+.5*(j&1)),y=j*1.5*r;
      const z=fbm(x/455,y/538,4),a=glow()<v.gold*.01,t=a?pick(.6,.99):sat(.168+z*.31+pick(-.1,.07));
      const pts=regular(x,y,rr,6,-P/2);
      if(v.wire){path(pts,true);line(shade(.31+t*.73),max(1.5,r*.028),.97);continue}
      poly(pts,shade(t));if(v.edge>0){
        const inner=regular(x,y,rr*(1-v.edge*.01),6,-P/2);
        for(let k=0;k<6;k++){
          const m=(k+1)%6;
          poly([pts[k],pts[m],inner[m],inner[k]],shade(t+[.06,-.09,-.13,-.057,.088,.14][k]));
        }
        poly(inner,linear(x-r,y-r,x+r,y+r,shade(t+.081),shade(t-.074)));
      }
    }
  }
