  function deco(){
    const w=v.size,r=w*.5,step=r*.91;
    for(let j=-1;j<(H+r)/step+1;j++)for(let i=-1;i<=W/w+1;i++){
      const x=(i+j%2*.5)*w,y=j*step,z=pick(.06,.31);
      circle(x,y,r+2,vertical(y-r,y+r,shade(z),p[0]));line(p[3],v.weight);
      for(let k=0;k<v.rings;k++){
        C.beginPath();C.arc(x,y,r*(.98-k*.044),P*.81,P*2.19);line(k===0?p[4]:p[3],v.weight*(k?.59:1));
      }
      const base=y+r*.6,rr=r*(.943-v.rings*.044);
      for(let j=0;j<=v.flutes;j++){
        const a=P+j*P/v.flutes;
        segment(x,base,x+rr*cos(a),y+rr*sin(a),p[3],v.weight*.7,.87);
      }
      for(let n=0;n<2;n++){
        const width=r*(.34-n*.07);
        C.beginPath();C.arc(x,y+r*.44,width,P,2*P);fill(p[0]);line(p[3],v.weight*.72);
      }
      if(v.gem)poly([[x,y-.28*r],[x+.08*r,y-.05*r],[x,y+.18*r],[x-.08*r,y-.05*r]],p[4]);
    }
  }
