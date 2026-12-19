  function chart(){
    const ang=pick(-.8,-.48),v0=pick(-140,140),cent=x=>540+ang*(x-960)+v0+92*sin(x*.004);
    const intensity=v.haze*.01;
    if(intensity>0){
      field((x,y)=>{
        const d=abs(y-cent(x)+fbm(x/320,y/310,4)*176);
        const a=fbm(x*.004,y*.006,7,.62),b=fbm(.014*x,.014*y,5,.53);
        return .038+.038*a+intensity*(.235+.215*a+.15*b)*exp(-(d*d)/148000)+
          intensity*(.22+.21*b)*exp(-d*d/24700);
      });
      const r=random(622);
      if(v.stars)for(let i=0;i<12400*intensity;i++){
        const x=r()*W,y=cent(x)+(r()+r()+r()-1.5)*325;
        circle(x,y,.3+r()**2*.92,alpha(r()<.38?p[3]:p[4],.16+r()*.48));
      }
    }
    const x=pick(340,1280),y=pick(-450,-180);
    if(v.grid){
      for(let i=1;i<14;i++){
        C.beginPath();C.arc(x,y,i*159,0,T);
        if(i%3===1)C.setLineDash([4,6]);line(p[3],i%3===0?1.75:1,.48);C.setLineDash([]);
        if(i%3===0)for(let a=0;a<P;a+=P/180){
          const l=abs(a*180/P%5)<.025?12:5;
          path([[x+cos(a)*i*159,y+sin(a)*i*159],[x+cos(a)*(i*159+l),y+sin(a)*(i*159+l)]]);line(p[4],1,.45);
        }
      }
      for(let i=-1;i<26;i++){
        C.beginPath();C.moveTo(x,y);C.lineTo(x+cos(i*P/24)*2600,y+sin(i*P/24)*2600);line(p[3],1.25,.36);
      }
    }
    if(v.stars)starField(v.count,H,v.size*.01,v.glints);
    const clusters=[];
    for(let i=0;i<v.figures;i++){
      let x,y;
      for(let attempt=0;attempt<60;attempt++){
        x=pick(125,1795);y=pick(95,970);
        if(!clusters.some(c=>hypot(c[0]-x,c[1]-y)<360))break;
      }
      clusters.push([x,y]);const angle=R()*T,points=[],n=round(pick(4,8));
      for(let j=0;j<n;j++){
        const along=(j-(n-1)/2)*pick(49,91),across=pick(-98,98);
        points.push([x+along*cos(angle)-across*sin(angle),y+along*sin(angle)+across*cos(angle)]);
      }
      path(points);line(p[4],1.45,.66);
      if(R()>.45){path([points[0],points[round(n*.59)]]);line(p[4],1.4,.59)}
      for(const pt of points){
        const size=pick(2.2,5)*v.size/100,spark=R()<.31;
        if(v.stars)star(...pt,size,p[4],v.glints&&spark);
      }
    }
  }
