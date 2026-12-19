  function glass(){
    const cx=pick(683,1280),cy=pick(297,718),a=v.angle*rad,f=.01*v.refract,w=v.width;
    const ca=cos(a),sa=sin(a),tilt=pick(-.86,.86),offset=pick(-.74,.74);
    field((x,y)=>{
      const u=(x-960)*ca+(y-540)*sa+offset*w,t=(u/w-floor(u/w))-.5;
      const d=t*f*(.75+3.7*t*t),X=x+ca*d*w*1.87-cx,Y=y+sa*d*w*1.87-cy;
      const z=X*X+Y*Y,body=.58+.29*cos(X*.0028+tilt+Y*.003);
      const radius=v.size*4.8,glow=exp(-z/(radius*radius));
      const edge=sat((1.03-sqrt(z)/radius)*11.2);
      const h=.105+.1*sin(x*.002+y*.005+offset)+body*glow*.74+
        .32*edge+f*(.087*cos(t*4.8)-.085*t-.077);
      return h+(v.highlight ? .145*exp(-((t+.41)**2)*330)-.085*exp(-((t-.45)**2)*136):0);
    });
  }
