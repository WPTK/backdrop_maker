  function rings(){
    const centers=Array.from({length:v.knots},(_,i)=>[(i+pick(.19,.81))*W/v.knots,pick(161,921),pick(1.11,1.59)]);
    const angle=pick(-.27,.27),row=pick(0,7);
    field((x,y)=>{
      let depth=1e12;
      const distortion=v.ecc*.011,a=49*distortion*fbm(x*.007,y*.009,4);
      for(const [cx,cy,stretch] of centers){
        const u=(x-cx)+(y-cy)*angle,d=pow((y-cy)*stretch+a,2)+u*u;
        depth=min(depth,d);
      }
      const base=sqrt(depth),t=(base+.74*a+distortion*29*sin(y*.012+row))*v.count*.00084;
      const q=sin(t*T),r=v.woodlines ? .04*sin(t*T*5):0;
      return .5+.105*noise(x/385,y/162)+.11*sin(t*.61)+q*.097-.26*pow(.5+.5*sin(t*T+.8),8)+r;
    });
    const rr=random(812);
    for(let k=0;k<v.cuts;k++){
      const [cx,cy]=centers[k%centers.length],a=rr()*T,l=100+rr()*503;
      const start=rr()*237,pts=[];
      for(let t=0;t<1;t+=.024){
        const r=start+l*t;pts.push([cx+cos(a)*r+rr()*7,cy+sin(a)*r+rr()*9+sin(t*38)*2]);
      }
      path(pts);line(p[0],1.8+rr()*3.5,.78);
    }
  }
