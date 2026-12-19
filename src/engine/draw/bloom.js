  function bloom(){
    const angle=v.angle*rad,ca=cos(angle),sa=sin(angle),phase=pick(0,T),w=v.scale*6;
    const offset=pick(-120,120),soft=.025+v.soft*.0052;
    field((x,y)=>{
      const X=(x-960)*ca-(y-540)*sa,Y=(y-540)*ca+(x-960)*sa;
      let color=.19+.18*sin(.003*X+phase)+.12*cos(.004*Y);
      for(let j=0;j<v.petals;j++){
        const u=(j-(v.petals-1)*.5)*1260/(v.petals+.6);
        const f=Y+offset-u+v.curve*(3.25*sin(X*.003+phase+j*.95)+1.15*sin(.006*X+phase*.5+j));
        const d=f/w,k=.62+.33*cos(.0034*X+phase+j*1.91);
        const amp=.1+.88*k*exp(-d*d*1.63);
        const turn=.5+.5*d/sqrt(d*d+soft*soft);
        color=mix(color,amp,turn);
      }
      return color+.05*sin(x*.001+y*.002);
    });
  }
