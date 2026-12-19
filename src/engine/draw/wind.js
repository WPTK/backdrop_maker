  function wind(){
    const s=v.scale/100,d=v.curl/100,phase=pick(-P,P),f=.0025/s;
    rect(linear(0,0,W,H,p[0],shade(.118),p[0]));
    const count=round(v.density*112);
    for(let j=0;j<count;j++){
      let x=pick(-160,W+160),y=pick(-160,H+160);
      const z=fbm(x*.0011,y*.0011,4)*.8+.49;
      const c=shade(z+pick(-.087,.23)),len=pick(.64,1.46)*v.length,steps=round(len/6)+2,pts=[[x,y]];
      for(let i=0;i<steps;i++){
        const a=phase+1.52*noise(x*f*.51,y*f*.51)+d*(4.5*noise(x*f,y*f)+.87*noise(x*f*2,y*f*2));
        x+=cos(a)*6;y+=sin(a)*6;pts.push([x,y]);
      }
      const w=pick(1.2,5),a=pick(.41,.94);
      if(v.taper){
        const left=[],right=[];
        for(let i=0;i<pts.length-1;i++){
          const [x,y]=pts[i],[X,Y]=pts[i+1],h=w*.105*sin(i*P/steps)**.72;
          left.push([x+(Y-y)*h,y-(X-x)*h]);right.push([x-(Y-y)*h,y+(X-x)*h]);
        }
        poly([...left,...right.reverse()],alpha(c,a));
      }else{path(pts);line(c,w,a)}
    }
  }
