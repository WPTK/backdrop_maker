  function dunes(){
    const x0=pick(480,1420),y0=pick(308,398);
    rect(vertical(0,700,shade(.53),shade(.8),p[4]));halo(x0,y0,840,p[4],.4);sun(x0,y0,v.sun);
    const birds=random(231),dir=x0>960?1:-1;
    for(let i=0;i<v.birds;i++){
      const x=x0-dir*(v.sun+100+birds()*376),y=y0-111+birds()*165+(x-x0)*.11*dir,z=6+birds()*13;
      C.save();C.translate(x,y);C.rotate((birds()-.45)*.58);C.beginPath();
      C.moveTo(-z,-z*.22);C.quadraticCurveTo(-z*.35,-z*.24,0,z*.3);
      C.quadraticCurveTo(z*.24,-z*.16,z,-z*.33);C.quadraticCurveTo(z*.35,-z*.04,0,z*.51);
      C.quadraticCurveTo(-z*.45,-z*.11,-z,-z*.22);C.fillStyle=alpha(p[0],.93);C.fill();C.restore();
    }
    for(let i=0;i<v.layers;i++){
      const t=i/(v.layers-1),base=520+460*t,crest=(i%2===0?pick(.17,.45):pick(.59,.83))*W;
      const slope=v.slope*(1.2+1.65*t),a=R()*T;
      const f=x=>base+slope*(.39-.88*exp(-((x-crest)**2)/152000)+.28*sin(x*.004+a)+.18*cos(x*.008+a));
      const tone=.68-.48*t;
      const top=shade(tone+.075),lo=shade(tone-.16);
      terrain(f,linear(crest,base-slope,crest-202*dir,base+276,top,lo,shade(tone-.22)));
      C.save();C.clip();
      const yy=f(crest);
      const g=linear(crest,yy-40,crest-280*dir,yy+320,shade(tone-.05),shade(tone-.38),shade(tone-.12));
      C.beginPath();C.moveTo(crest,yy-3);
      C.bezierCurveTo(crest-181*dir,yy+129,crest+135*dir,yy+362,crest-661*dir,H+140);
      C.lineTo(crest-2400*dir,H+140);C.lineTo(crest-2400*dir,0);C.lineTo(crest,0);C.closePath();C.fillStyle=g;C.globalAlpha=v.shadow*.01;C.fill();C.globalAlpha=1;
      if(v.ripples){
        for(let k=0;k<56;k++){
          C.beginPath();for(let x=0;x<=W;x+=10)C.lineTo(x,f(x)+7*k+.044*k*k+sin(x*.018+k*.25)*k*.37);
          line(p[4],1,.035+.038*t);
        }
      }
      C.restore();
    }
  }
