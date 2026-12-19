  function trails(){
    const x=pick(475,1445),y=H*(1-v.pole/100),a=v.arc*rad;
    rect(vertical(0,H,p[0],p[1],shade(.59)));halo(x,y,890,p[1],.55);
    for(let j=0;j<v.count;j++){
      const r=pick(28,1550),start=R()*T,len=a*pick(.6,1.04),color=R()<.19?shade(.76):p[4],w=v.width*(.32+R()**3*1.22);
      const strength=pick(.21,.81);
      for(let i=0;i<6;i++){
        C.beginPath();C.arc(x,y,r,start+len*i/6,start+len*(i+1)/6+.00035);line(color,w,strength*((i+1)/6)**1.36);
      }
    }
    if(v.trees){
      const f=xx=>955+72*sin(xx*.004)+64*noise(xx*.004,6);
      terrain(f,p[0]);for(let i=0;i<436;i++){
        const xx=pick(-36,1956);pine(xx,f(xx)+10,pick(48,196),p[0],i);
      }
    }
  }
