  function marble(){
    const a=v.tilt*rad,dx=cos(a),dy=sin(a),f=.148/v.scale,amp=v.flow/100,phase=pick(0,T);
    field((x,y)=>{
      let u=(x*dx-y*dy)*f+phase,w=(y*dx+x*dy)*f+phase;
      for(let i=1;i<5;i++){
        u+=sin(w*1.83+i*.73)*amp*.62/i+noise(u*1.13,w*.91)*amp*.43;
        w+=cos(u*2.44+i*.47)*amp*.71/i+noise(w*1.41,u*1.24)*amp*.38;
      }
      const z=w+fbm(u*2,w*2,5)*.17,t=sin(z*5.55),vein=abs(sin(18.1*z+.63*cos(u*1.36)));
      const dark=.073+.36*(.5+.5*t)+.078*sin(z*39)+.066*sin(17*u+w*21);
      const accent=pow(1-vein,22)*.77+pow(1-vein,3)*.18;
      const color=dark+accent*v.vein*.0156+.22*pow(sat(t),9);
      return v.invert?1-color:color;
    });
  }
