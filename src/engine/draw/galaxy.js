  function galaxy(){
    const x=pick(798,1125),y=pick(446,618),angle=R()*T,tilt=v.depth/100;
    rect(radial(x,y,1062,shade(.18),p[0]));
    if(v.stars)starField(1250,H,1.1,true);
    C.save();C.translate(x,y);C.rotate(v.tilt*rad);C.scale(1,tilt);
    halo(0,0,972,p[2],.57);
    const spiral=t=>angle+v.wind*.042*Math.log(t+.18);
    const d=random(933);
    for(let i=0;i<1450;i++){
      const t=d()**.74,a=spiral(t)+i%v.arms*T/v.arms+(d()-.5)*.16;
      const x0=cos(a)*t*985,y0=sin(a)*t*985;
      halo(x0,y0,16+d()*114,d()<.87?(d()<.44?p[2]:p[3]):p[0],.117*(1-t*.76));
    }
    for(let i=0;i<v.dust*360;i++){
      const t=R()**.92,r=t*1004,a=spiral(t)+i%v.arms*T/v.arms+(R()+R()+R()-1.5)*.27;
      const x0=r*cos(a)+(R()-.5)*76,y0=r*sin(a)+(R()-.5)*76;
      const l=.32+R()**7*2.34;
      const c=shade(.43+.63*R()+.16*(1-t));
      oval(x0,y0,l,l/tilt,0,alpha(c,(.12+R()*.81)*sat(2.7-2.7*t)));
    }
    halo(0,0,448,p[3],.83);halo(0,0,212,p[4],.95);halo(0,0,80,p[4],1);
    C.restore();fogBank(x,y,207,17,p[4],.29);
    if(v.stars)starField(176,H,1.65,true);
  }
