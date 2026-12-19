  function lava(){
    const drops=Array.from({length:v.blobs},()=>[pick(-85,W+85),pick(-75,H+86),(v.size*pick(.46,1.64))**2,pick(.7,1.32)]);
    const soft=.006+v.soft*.0042,rim=v.rim*.005;
    field((x,y)=>{
      let m=0,h=0;
      for(let i=0;i<drops.length;i++){
        const drop=drops[i],X=drop[0]-x,Y=(drop[1]-y)*drop[3],d=(X*X+Y*Y)/drop[2];
        if(d>11)continue;
        const z=1/(d+.48);m+=z*z;h+=z*z*z*(X+Y)/126;
      }
      const q=m-.62,weight=smooth(sat((q+soft)*.5/soft));
      const level=.51+(v.depth ? .22*sat(m*.48)+.24*h/(m+.14):.052);
      return .05+.11*sat(m)+weight*level+rim*exp(-abs(q)*7);
    });
  }

