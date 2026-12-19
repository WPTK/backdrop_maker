  function storm(){
    const bolts=Array.from({length:v.bolts},(_,j)=>({x:j?(j%2?pick(135,601):pick(1350,1796)):pick(693,1221),dx:pick(-295,295),y:pick(115,292)}));
    field((x,y)=>{
      const q=fbm(x*.0021,y*.0042,6,.62);
      return .11+.25*sat(y/H)+v.clouds*.005*(.18+q)+.08*noise(x*.001,y*.003);
    });
    const r=random(441);
    function strike(x,y,dx,dy,w,level){
      const steps=6+floor(dy/15),pts=[[x,y]];
      for(let j=1;j<=steps;j++){
        x+=dx/steps+(r()-.5)*43;y+=dy/steps*(.37+r()*1.26);
        pts.push([x,y]);
        if(level<2&&r()<v.forks*.00156)strike(x,y,(r()-.5)*280,75+r()*dy*.31,w*.46,level+1);
      }
      path(pts);line(p[2],w*15,.08);line(p[3],w*6,.17);line(p[3],w*2,.57);line(p[4],w,level===0?1:.77);
    }
    for(let j=0;j<bolts.length;j++){
      const {x,y,dx}=bolts[j];
      halo(x,y,529,p[3],.39);halo(x,y,176,p[4],.45);strike(x,y,dx,1115-y,j?2.35:4.3,0);
    }
    if(v.land)for(let i=0;i<4;i++)terrain(x=>829+68*i+55*sin(x*.006+i)+fbm(x*.005,i*11,6)*97,shade(.185-.06*i));
    for(let i=0;i<v.rain*62;i++){
      const x=pick(-20,W+20),y=pick(-50,H),l=pick(9,57);
      segment(x,y,x-l*.29,y+l,p[4],.7+R()*.99,R()*.16);
    }
  }
