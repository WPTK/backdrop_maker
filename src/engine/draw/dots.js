  function dots(){
    const step=v.spacing,amp=v.curve*2.14,a=pick(-1.5,1.5),b=pick(-P,P),freq=.0015+v.scale*.00006;
    halo(1360,483,925,p[1],.48);
    for(let j=-15;j<=H/step+15;j++)for(let i=-5;i<=W/step+3;i++){
      const x=(i+(v.offset?((j&1)*.5):0))*step,y=j*step;
      const f=sin(x*freq+a+y*.0025)+.38*sin(x*freq*1.8+y*.005+b);
      const h=.5+.32*sin(y*freq*1.6+x*.0016+f*1.71)+.14*cos(y*.003+x*.005+b)+.18*fbm(x*.002,y*.0025,3);
      const z=sat(h),yy=y+amp*f*.7;
      const r=step*.0049*v.size*(.17+.83*z**1.36);
      const color=shade(.085+.88*z);
      if(v.squares)rect(color,x-r,yy-r,2*r,2*r);else circle(x,yy,r,color);
    }
  }
