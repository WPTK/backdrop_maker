  function silk(){
    const n=v.ribbons,amp=v.flow*3.25,width=v.spread*3.3;
    const phase=pick(-.7,.7),shift=pick(-.35,.35);
    rect(linear(0,H,W,0,p[0],shade(.055),p[0]));
    C.save();rotate(v.tilt);
    const curves=[];
    for(let j=0;j<n;j++){
      const base=(j-(n-1)/2)*min(126,460/n),offset=pick(-.65,.65);
      const a=pick(.77,1.25),b=pick(-1.6,1.6),speed=pick(4.8,6.9);
      const spine=(x,u=0)=>{
        const t=x/W,ph=t*speed+phase+offset+j*1.7;
        return 540+base+amp*(.75*sin(ph+u*.55)+.26*sin(2*ph+b+shift+u*.6))+
          width*u*(.42+sin(T*t*a+b+u*.4))+.19*width*sin(8*t-2*u+b);
      };
      curves.push(spine);
    }
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430;
    C.globalCompositeOperation=dark?'screen':'multiply';
    for(let j=0;j<n;j++){
      const f=curves[j],a=pick(.15,.41),b=pick(.56,.81);
      const col=j%3===0?p[3]:j%3===1?p[2]:shade(.61);
      const grad=linear(-275,0,W+200,0,shade(.16),[a,col],[b,j%2?p[3]:p[2]],shade(.29));
      if(v.glow){
        for(let x=-250;x<2250;x+=58){
          halo(x,f(x,0),314,col,.065);halo(x,f(x,-.35),162,col,.064);
        }
      }
      const r=random(773+j);
      for(let i=0;i<v.threads;i++){
        const u=(i/(v.threads-1)-.5)*1.92,jit=r()*9,st=r();
        C.beginPath();
        for(let x=-400;x<=W+420;x+=10){
          const y=f(x,u)+sin(x*.007+jit)*1.4;
          if(x===-400)C.moveTo(x,y);else C.lineTo(x,y);
        }
        const strength=(.17+.53*st**3)*(.41+.59*cos(u*1.5)**2)*(130/v.threads)**.55;
        line(grad,.8+st*1.05,strength);
      }
    }
    C.restore();
  }
