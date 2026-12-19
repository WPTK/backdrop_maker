  function koi(){
    rect(radial(770,510,1166,shade(.36),p[0]));
    const water=random(401);
    for(let i=0;i<190;i++)fogBank(water()*W,water()*H,62+water()*246,3+water()*22,p[2],.05);
    const fish=[];
    for(let i=0;i<v.fish;i++){
      const size=pick(.67,1.31)*v.size/100;
      let x,y;
      for(let j=0;j<78;j++){
        x=pick(138,1780);y=pick(156,942);
        if(!fish.some(f=>hypot(f[0]-x,f[1]-y)<166*(size+f[2])))break;
      }
      fish.push([x,y,size]);C.save();C.translate(x,y);C.rotate(pick(0,T));C.scale(size,size);
      const hand=sign();C.scale(1,hand);
      const body=()=>{
        C.beginPath();C.moveTo(-132,-31);
        C.bezierCurveTo(-58,-45,-46,-93,74,-64);C.bezierCurveTo(164,-37,173,14,94,27);
        C.bezierCurveTo(32,40,-60,-19,-132,-18);C.closePath();
      };
      C.save();C.translate(-19,30);body();fill(alpha(p[0],.45));C.restore();
      const tone=i%4===1?p[3]:p[4];
      for(let side of [-1,1]){
        const x=-127,y=-25;
        C.beginPath();C.moveTo(x+17,y-8);C.quadraticCurveTo(-177,y-4,-232,y+side*47+26);
        C.quadraticCurveTo(-193,y+44+side*37,-132,y+9);fill(alpha(tone,.78));
        leaf(55,-20+side*24,90,42,side*2.33,alpha(tone,.81));
        leaf(-54,-31+side*14,54,21,side*2.03,alpha(tone,.8));
      }
      C.save();body();fill(tone);C.clip();
      for(let k=0;k<7;k++){
        const a=pick(-99,121),b=pick(-59,18),r=pick(15,42),c=k<2?p[0]:tone===p[4]?p[3]:p[4];
        for(let j=0;j<6;j++)circle(a+pick(-.53,.53)*r,b+pick(-.46,.46)*r,r*pick(.41,.76),c);
      }
      for(let j=0;j<12;j++)for(let k=-4;k<5;k++){
        C.beginPath();C.arc(54-j*12+(k%2)*6,k*9-24,9,P*.62,P*1.38);line(p[0],.85,.22);
      }
      C.restore();leaf(23,-25,111,13,-3.06,alpha(p[4],.53));
      for(let dy of [-1,1]){circle(109,-15+dy*23,6,p[0]);circle(111,-17+dy*23,2,p[4])}
      C.restore();
    }
    const pads=random(801);
    for(let i=0;i<v.pads;i++){
      const x=pads()*W,y=(i%2===0?0:H)+(i%2===0?1:-1)*pads()**1.66*324,r=27+pads()*81,a=pads()*T;
      circle(x+8,y+15,r,alpha(p[0],.49));C.beginPath();C.moveTo(x,y);C.arc(x,y,r,a,a+T-.4);C.closePath();
      fill(radial(x,y,r,shade(.53),shade(.28)));line(p[2],2,.7);
      for(let j=1;j<16;j++)segment(x,y,x+cos(a+.363*j)*.91*r,y+sin(a+.363*j)*.91*r,p[0],1.26,.35);
      if(i%6===0&&v.petals){
        for(let j=0;j<14;j++)leaf(x,y,r*(j>6?.38:.62),r*.28,j*2.69,p[4]);circle(x,y,r*.13,p[3]);
      }
    }
    const rr=random(556);
    for(let i=0;i<v.rings;i++){
      const x=rr()*W,y=rr()*H,r=41+rr()*142;
      for(let j=0;j<3;j++){C.beginPath();C.ellipse(x,y,r+j*13,(r+j*13)*.72,0,0,T);line(p[4],2-j*.53,.32-j*.073)}
    }
  }
