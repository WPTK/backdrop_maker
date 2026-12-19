  function garden(){
    rect(vertical(0,H,p[0],p[1],shade(.28),p[0]));halo(1240,259,938,p[2],.47);
    const glow=random(375);
    if(v.fireflies)for(let i=0;i<202;i++){
      const x=glow()*W,y=glow()*879,r=glow()**2*4;
      halo(x,y,4+r*6,p[4],.36);circle(x,y,r,p[4]);
    }
    const stems=[];
    for(let j=0;j<v.blooms;j++){
      const depth=j/v.blooms,x=pick(-15,W+15),y=150+depth*518+pick(-45,275);
      const r=(.23+depth*.43)*v.size*pick(.63,1.53),base=x-v.wind*(H-y)*.009,a=pick(-89,87);
      const col=shade(pick(.25,.57)),stem=2+3*depth;
      C.beginPath();C.moveTo(base,H);
      C.bezierCurveTo(base+a,H-154,x-a,y+114,x,y);line(col,stem,.97);
      for(let i=0;i<4;i++){
        const t=.22+i*.183,tt=1-t;
        const xx=t**3*base+3*t*t*tt*(base+a)+3*t*tt*tt*(x-a)+tt**3*x,yy=t**3*H+3*t*t*tt*(H-154)+3*t*tt*tt*(y+114)+tt**3*y;
        leaf(xx,yy,r*pick(.97,2.24),r*.42,-.83-(i%2)*1.6,col);
      }
      stems.push({x,y,r,c:R()<.45?p[4]:blend(p[3],p[4],R()*.39),a:a*.005});
    }
    for(const {x,y,r,c,a} of stems){
      C.save();C.translate(x,y);C.rotate(a);C.scale(1,.66+R()*.34);
      for(let i=0;i<v.petals;i++){
        const ang=i*T/v.petals;
        oval(cos(ang)*r*.55,sin(ang)*r*.55,r*pick(.47,.68),r*min(.47,2.16/v.petals),ang,radial(0,0,r,shade(.6),c));
      }
      circle(0,0,r*.275,p[0]);
      for(let i=0;i<17;i++){
        const t=R()*T,h=R()*r*.23;circle(cos(t)*h,sin(t)*h,r*.045,p[3]);
      }C.restore();
    }
  }
