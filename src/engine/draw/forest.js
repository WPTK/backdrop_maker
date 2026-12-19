  function forest(){
    const x0=pick(440,1430),phase=pick(0,T),n=v.layers;
    rect(vertical(0,H,shade(.48),shade(.82),p[4]));
    halo(x0,142,950,p[4],.96);
    for(let j=0;j<n;j++){
      const t=j/(n-1),base=347+t*755,h=v.height*(.86+t**2*4.6),r=random(310+j);
      const f=x=>base+78*sin(x*.0037+phase+3*j)+48*noise(x*.004,j*4)-abs(x-944)*.09;
      const col=shade(.48*(1-t)**1.3+.015);
      terrain(f,col);
      let i=0;
      for(let x=-100;x<=W+90;){
        const scale=(.42+r()*.69)*(.91+.21*sin(x*.016+2*j));
        pine(x,f(x)+.018*h,h*scale,col,j*1300+i++);x+=3+h*(.026+.074*r());
      }
      if(j<n-1){
        const tone=blend(p[3],p[4],.63-.45*t);
        rect(vertical(base-h,base+155,alpha(tone,0),alpha(tone,v.fog*.0115)),0,base-h,W,h+315);
        fogBank(x0,base+13,1230,267,tone,v.fog*.0063);
      }
      if(j===n-2){
        for(let k=0;k<v.beams;k++){
          const a=pick(-780,880),w=pick(24,129);
          poly([[x0,50],[x0+a+w,1060],[x0+a-w,1060]],vertical(10,H,alpha(p[4],.15),alpha(p[4],.014)));
        }
        halo(x0,80,690,p[4],.74);
      }
    }
    if(v.birds)birds(x0-155,56,8,389,alpha(p[0],.79));
  }
