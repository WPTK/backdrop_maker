  function paper(){
    C.save();rotate(v.angle);rect(p[0],-700,-800,3300,2800);
    const phase=pick(-P,P),direction=sign(),f=pick(.0026,.0047);
    for(let i=0;i<v.layers;i++){
      const t=(i+1)/v.layers,base=-340+1660*t;
      const func=x=>base+v.bend*(2.34*sin(x*f+phase+1.6*t*direction)+.97*sin(x*f*1.88+1.57*t+3)+
        .6*sin(x*f*2.53+9*t)+.6*cos(x*.002+3*t));
      C.shadowBlur=58*s;C.shadowOffsetY=-23*s;C.shadowOffsetX=4*s;
      C.shadowColor='rgba(0,0,0,'+v.depth*.011+')';
      terrain(func,vertical(base-134,base+275,shade(t),shade(t-.126)),5,-800,2750,2060);
      C.shadowColor='transparent';if(v.edges)line(p[4],2.4,.4);
    } C.restore();
  }
