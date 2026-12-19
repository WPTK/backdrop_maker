  function ridges(){
    const x0=pick(505,1400),y0=pick(338,422),n=v.layers;
    rect(vertical(0,695,shade(.22),[.3,shade(.47)],[.665,shade(.77)],shade(.95)));
    halo(x0,y0,870,p[3],.59);halo(x0,y0,465,p[4],.42);
    if(v.stars)starField(380,365,.84,false,true);
    sun(x0,y0,v.sun);
    const a=random(89);
    for(let i=0;i<n;i++){
      const t=i/(n-1),base=mix(475,995,t),phase=8+16*i;
      const valley=pick(.35,.64)*W,dir=i%2?1:-1;
      const f=x=>{
        const u=x/W,off=abs(x-valley)/1040;
        const mass=sin(x/220+phase)*27+sin(x/490-phase*1.21)*38;
        const rocky=fbm(x/173,phase,9,.56)*v.rugged*(2.15-t*1.3);
        return base+mass+rocky+(u-.5)*dir*(55+180*t)-off**1.2*(65+136*t)+54;
      };
      const top=shade(.54*(1-t)**1.3+.022),bottom=shade(.38*(1-t)**1.34);
      const fill=vertical(base-150,base+148,top,bottom,blend(bottom,p[3],v.mist/100*(1-t)*.46));
      terrain(f,fill,1);
      if(i<n-1){
        C.save();C.clip();
        halo(x0,base-50,875,p[3],(.66+.18*v.mist/100)*(1-t)**2);
        rect(vertical(base-35,base+165,alpha(p[4],0),alpha(shade(.72),v.mist/100*.57*(1-t)**.65)),0,base-35,W,280);
        C.restore();
      }
      if(v.trees&&t>.59){
        const height=6+112*((t-.59)/.41)**3;
        for(let x=-16;x<W+24;){
          const h=height*(.12+a()**2)*(.88+.42*sin(x/63+i)),y=f(x)+7;
          const lean=h*(a()-.5)*.09;
          C.beginPath();C.moveTo(x+lean,y-h);
          for(let k=1;k<=9;k++){let q=k/9;C.lineTo(x+lean*(1-q)+h*q*(.13+a()*.1),y-h*(1-q));C.lineTo(x+h*q*.045,y-h*(1-q*.872))}
          C.lineTo(x,y+3);
          for(let k=9;k>0;k--){let q=k/9;C.lineTo(x+lean*(1-q)-h*q*(.13+a()*.1),y-h*(1-q));C.lineTo(x-h*q*.048,y-h*(1-q*.855))}
          C.fillStyle=t===1?p[0]:top;C.fill();
          x+=2+a()*height*.075;
        }
      }
    }
  }
