  function jelly(){
    rect(vertical(0,H,shade(.34),p[1],p[0]));
    halo(674,40,972,p[2],.55);
    for(let i=0;i<11;i++){
      const x=pick(-244,1562);
      poly([[x,0],[x+pick(48,267),0],[x+715,1052]],vertical(0,H,alpha(p[3],.095),alpha(p[3],0)));
    }
    if(v.bubbles){const a=random(339);for(let i=0;i<1350;i++){
      const x=a()*W,y=a()*H,r=.3+a()**8*5.5;
      circle(x,y,r,alpha(p[4],a()*.47));if(r>4)halo(x,y,14,p[3],.27);
    }}
    for(let j=v.count-1;j>=0;j--){
      const r=(j?pick(.47,1.4):2.45)*v.size,x=j?((j-1+R())/(v.count-1))*W:pick(780,1190),y=j?pick(95,832):pick(310,484);
      const a=pick(-.44,.44),phase=R()*T;
      C.save();C.translate(x,y);C.rotate(a);C.scale(r,r);
      halo(0,-.2,2.1,p[3],.28);
      for(let k=0;k<v.arms;k++){
        const x0=pick(-.81,.81),y0=pick(-.13,.15),length=pick(1.25,3.91),q=R()*T;
        C.beginPath();C.moveTo(x0,y0);
        for(let l=0;l<=120;l++){
          const yy=l/120*length,dx=x0*(1-.19*yy)+v.flow*.01*(.19*yy*sin(1.87*yy+phase)+.18*sin(6*yy+q)+.05*sin(14*yy+q));
          C.lineTo(dx,yy+y0);
        }
        line(vertical(0,length,alpha(p[4],.67),alpha(p[3],.36),alpha(p[2],0)),k%5===0?.046:.009,.76);
      }
      C.beginPath();C.moveTo(-1,0);C.bezierCurveTo(-.93,-1.36,.93,-1.36,1,0);
      C.bezierCurveTo(.77,.28,-.77,.28,-1,0);fill(radial(-.32,-.68,1.33,alpha(p[4],.55),alpha(p[3],.6),alpha(p[2],.28)));line(p[4],.012,.84);
      C.save();C.clip();
      for(let i=-6;i<=6;i++){
        const x=i/6;C.beginPath();C.moveTo(-.13,-1.08);C.bezierCurveTo(.75*x,-.98,1.05*x,-.42,x,.24);line(p[4],.009,.48);
      }
      for(let i=0;i<160;i++)circle(pick(-1,1),pick(-1,.16),pick(.004,.017),alpha(p[4],.54));
      C.restore();
      oval(0,0,1,.163,0,alpha(p[3],.29));line(p[4],.021,.75);
      C.restore();
    }
  }
