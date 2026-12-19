  function phases(){
    const gap=1710/v.count,r=gap*.369,off=pick(-45,45),tint=pick(.08,.28);
    rect(vertical(0,H,p[0],shade(.13),p[0]));halo(960,540,1010,p[1],.44);
    if(v.stars)starField(1981,H,1.06,true);
    C.save();rotate(v.tilt);C.translate(960,540+off);
    if(v.guide){
      for(let k of [-1,1]){
        C.setLineDash([3,13]);segment(-1230,r*1.46*k,1230,r*1.46*k,p[3],1.8,.62);C.setLineDash([]);
        for(let j=-27;j<=27;j++)segment(j*46,r*1.46*k,j*46,(r*1.46+(j%4?9:22))*k,p[4],1.7,.46);
      }
      segment(-1200,0,1200,0,p[3],1.7,.41);
    }
    for(let i=0;i<v.count;i++){
      const x=(i-(v.count-1)/2)*gap,angle=(i-(v.count-1)/2)*T/v.count+v.phase*rad;
      const light=cos(angle),side=sin(angle)>0?1:-1;
      halo(x,0,r*1.66,p[3],.29*(1+light));
      circle(x,0,r,radial(x,0,r,p[0],shade(tint)));
      C.save();C.clip();
      C.beginPath();C.moveTo(x,-r);
      for(let j=-90;j<=90;j++)C.lineTo(x-side*r*cos(j*rad),r*sin(j*rad));
      for(let j=90;j>=-90;j--)C.lineTo(x+side*light*r*cos(j*rad),r*sin(j*rad));
      C.closePath();fill(radial(x-r*.37,-r*.6,r*1.64,p[4],shade(.91),shade(.67)));
      C.clip();
      for(let j=0;j<950;j++){
        const u=pick(-1,1),w=pick(-1,1),t=fbm(3*u,3*w,4);
        if(t>-.07)circle(x+u*r,r*w,r*pick(.003,.118),alpha(p[1],v.texture*.0024*(.36+t)));
      }
      C.restore();C.beginPath();C.arc(x,0,r,0,T);line(p[3],1.44,.78);
      if(v.guide)circle(x,r*1.46,5,p[4]);
    }C.restore();
  }
