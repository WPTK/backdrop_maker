  function snow(){
    rect(linear(0,0,W,H,p[0],p[1],shade(.53),p[1],shade(.12)));
    const dust=random(9807);
    for(let j=0;j<v.drift*28;j++){
      const x=dust()*W,y=dust()*H,r=.6+dust()**6*6.3;
      if(r>4)halo(x,y,r*6,p[3],.41);
      else circle(x,y,r,alpha(p[4],dust()*.72));
    }
    for(let i=0;i<v.flakes;i++){
      const r=v.size*pick(.44,1.92),x=pick(-27,1947),y=pick(-64,1144),c=shade(pick(.69,1)),shape=pick(.54,1.35);
      halo(x,y,r*1.2,c,.22);
      C.save();C.translate(x,y);C.rotate(R()*T);
      for(let k=0;k<6;k++){
        C.rotate(P/3);segment(0,0,0,-r,c,r*.036);
        for(let j=0;j<v.arms;j++){
          const t=(j+1)/(v.arms+1),w=shape*r*(.13+.11*sin(t*12))*(1-.7*t);
          for(let d of [-1,1]){
            segment(0,-t*r,d*w,-t*r-w*1.08,c,r*.023);
            segment(.68*d*w,-t*r-.68*w,.68*d*w,-t*r-1.15*w,c,r*.013);
          }
        }
        if(v.tips)poly([[0,-1.12*r],[r*.057,-r],[0,-.88*r],[-r*.057,-r]],c);
      }
      path(regular(0,0,r*.229,6,P/6),true);line(c,r*.025);
      path(regular(0,0,r*.132,6,0),true);line(c,r*.026);
      C.restore();
    }
  }
