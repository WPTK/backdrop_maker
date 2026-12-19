  function fern(){
    rect(radial(1055,427,1243,shade(.39),p[0]));halo(700,41,755,p[2],.31);
    for(let i=0;i<v.fronds;i++){
      const side=i%2?1:-1,y0=pick(-30,H+100),x0=side>0?-55:W+55;
      const z=pick(.63,1.26),u=pick(-360,360),a=pick(.16,.72),len=pick(546,914)*z;
      const pt=t=>[x0+side*(len*t+sin(t*3.2)*v.curve*.83),y0+u*t+v.curve*3.23*sin(t*2.35+a)];
      const tone=R()*.39+.27+i/v.fronds*.159;
      const pts=Array.from({length:61},(_,i)=>pt(i/60));
      path(pts);line(shade(tone),5*z);
      for(let j=0;j<v.leaves;j++){
        const t=(j+.28)/v.leaves,[x,y]=pt(t),[X,Y]=pt(t+.01),angle=Math.atan2(Y-y,X-x);
        const length=v.size*z*(.55+1.53*sin(t*P)**.69)*(1-.32*t);
        for(let d of [-1,1]){
          const ang=angle+d*(1.02-.33*t+.06*sin(t*9));
          leaf(x,y,length*pick(.89,1.08),len/v.leaves*.77,ang,shade(tone-.14+d*.082+R()*.11),v.veins);
        }
      }
      const [x,y]=pt(.98),[X,Y]=pt(1.02);leaf(x,y,v.size*.96*z,v.size*.21,Math.atan2(Y-y,X-x),shade(tone-.1),v.veins);
    }
  }
