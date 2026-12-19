  function orbits(){
    const ox=pick(804,1120),oy=pick(455,634),r=v.size,light=pick(-1.64,-.44);
    rect(linear(0,0,W,H,shade(.145),p[0],shade(.06)));
    halo(ox,oy,r+613,p[2],.59);halo(ox+cos(light)*r,oy+sin(light)*r,r*2,p[3],.58);
    if(v.stars)starField(1100,H,.96,true);
    function planet(x,y,r,c){
      const u=x+cos(light)*r*1.09,w=y+sin(light)*r*1.09;
      circle(x,y,r,radial(u,w,r*1.69,p[4],[.23,c],[.57,shade(.19)],p[0]));
      C.beginPath();C.arc(x,y,r,0,T);line(linear(u,w,x,y,p[4],alpha(c,0)),max(.9,r/107),.94);
    }
    const a=v.tilt*rad,thin=pick(.36,.59),phase=pick(0,T);
    const ring=(i,front)=>{
      const rx=r+54+(i/(v.rings-1))*966,ry=rx*thin;
      C.beginPath();C.ellipse(ox,oy,rx,ry,a,front?0:P,front?P:T);
      if(v.dashes&&i%4===1)C.setLineDash([5,8]);
      line(i%3===1?p[3]:p[4],i%3===0?2.4:1.4,.67);C.setLineDash([]);
      if(i===0||i===3){
        C.beginPath();C.ellipse(ox,oy,rx+12,ry+7,a,front?0:P,front?P:T);
        line(p[3],7,.32);
      }
    };
    const satellites=[];
    for(let j=0;j<v.moons;j++){
      const i=j%v.rings,rx=r+54+(i/(v.rings-1))*966,ry=rx*thin;
      let x,y,t;
      for(let k=0;k<24;k++){
        t=phase+R()*T;
        x=ox+rx*cos(t)*cos(a)-ry*sin(t)*sin(a);y=oy+ry*sin(t)*cos(a)+rx*cos(t)*sin(a);
        if(x>195&&x<1725&&y>71&&y<1009&&hypot(x-ox,y-oy)>r+47&&!satellites.some(m=>hypot(x-m.x,y-m.y)<100))break;
      }
      satellites.push({x,y,z:pick(11,54),c:shade(pick(.58,.98)),front:sin(t)>0});
    }
    function system(front){
      for(let i=0;i<v.rings;i++)ring(i,front);
      for(const m of satellites)if(m.front===front){halo(m.x,m.y,2.2*m.z,m.c,.3);planet(m.x,m.y,m.z,m.c)}
    }
    system(false);planet(ox,oy,r,p[3]);system(true);
  }
