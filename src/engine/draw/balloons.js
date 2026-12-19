  function balloons(){
    const z=pick(0,T);
    rect(vertical(0,791,p[0],p[1],p[2],p[3],p[4]));halo(1230,620,701,p[4],.76);
    if(v.clouds){const r=random(466);for(let j=0;j<34;j++)fogBank(r()*W,100+r()*564,108+r()*381,14+r()*45,p[4],.43)}
    for(let j=0;j<v.hills;j++){
      const t=j/(v.hills-1),y=666+t*366;
      terrain(x=>y+62*sin(x*.004+z+j*1.86)+46*noise(x*.002,j*7),vertical(y-83,y+134,shade(.6-t*.55),shade(.87-t*.86)));
    }
    const set=[];
    for(let i=0;i<v.number;i++){
      const z=random(300+i);
      let r=(i ? .165+z()*.437:1)*v.size*1.67,x=pick(769,1163),y=342;
      if(i)for(let j=0;j<120;j++){
        if(j>50)r*=.976;
        x=24+r+z()*(W-48-2*r);y=38+r+z()*(603-2*r);
        if(!set.some(q=>hypot(q.x-x,(q.y-y)*.74)<(q.r+r)*1.21))break;
      }
      set.push({x,y,r});
    }
    for(const {x,y,r} of set.reverse()){
      C.save();C.translate(x,y);C.scale(r,r);
      for(const i of [-1,1])segment(.34*i,.99,.09*i,1.67,p[0],.014);
      rect(p[0],-.126,1.6,.252,.192);
      const base=pick(0,.37);
      for(let i=0;i<v.stripes;i++){
        const a=sin(P*(i/v.stripes-.5)),b=sin(P*((i+1)/v.stripes-.5));
        const col=i%2?shade(base):shade(.68+base*.8);
        C.beginPath();C.moveTo(0,-1);
        C.bezierCurveTo(1.28*a,-1,1.38*a,.29,.14*a,1.27);
        C.lineTo(.14*b,1.27);C.bezierCurveTo(1.38*b,.29,1.28*b,-1,0,-1);
        fill(linear(0,-1,0,1.28,blend(col,p[4],.35),col,blend(col,p[0],.66)));line(col,.005,.56);
      }
      rect(p[0],-.148,1.235,.296,.085);C.restore();
    }
  }
