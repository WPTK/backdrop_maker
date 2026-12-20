  function gosper(){
    const order=v.order|0,layers=v.layers|0,lw=v.width;
    let str='A';
    for(let i=0;i<order;i++)str=str.replace(/[AB]/g,m=>m=='A'?'A-B--B+A++AA+B-':'+A-BB--B-A++A+B');
    const raw=[[0,0]];let h=0,x=0,y=0;
    for(const ch of str){
      if(ch=='+')h+=60;else if(ch=='-')h-=60;
      else{x+=cos(h*rad);y+=sin(h*rad);raw.push([x,y])}
    }
    const rr=random(2),zk=v.zoom/100;
    const rotA=floor(rr()*6)*60*rad+v.turn*rad;
    const fit=(ang,cxx,cyy,fw,m=1)=>{
      const pts=raw.map(([x,y])=>[x*cos(ang)-y*sin(ang),x*sin(ang)+y*cos(ang)]);
      let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of pts){x0=min(x0,q[0]);x1=max(x1,q[0]);y0=min(y0,q[1]);y1=max(y1,q[1])}
      const sc=m*min(fw*zk/(x1-x0),H*zk/(y1-y0));
      return pts.map(q=>[cxx+(q[0]-(x0+x1)/2)*sc,cyy+(q[1]-(y0+y1)/2)*sc]);
    };
    const sm=(pts,w,col,al)=>{
      C.beginPath();C.moveTo(pts[0][0],pts[0][1]);
      for(let i=1;i<pts.length-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];C.quadraticCurveTo(pts[i][0],pts[i][1],m[0],m[1])}
      line(col,w,al);
    };
    // each order shrinks the cells, so the ribbon is thinner for finer curves
    const wk=lw*pow(4/order,.9);
    rect(vertical(0,H,p[0],blend(p[0],p[1],.45)));
    halo(W/2,H/2,900,p[1],.35);
    if(layers>=2){
      const big=fit(rotA+19.1*rad,W/2,H/2,W*1.6,2.65);
      sm(big,wk*3.2,p[1],.3);sm(big,wk*.8,p[2],.28);
    }
    if(layers>=3){
      const mid=fit(rotA+19.1*rad*.5,W/2,H/2,W*1.15,6.9);
      sm(mid,wk*6,p[1],.2);
    }
    const pts=fit(rotA,W/2,H/2,W*1.6);
    C.save();C.translate(6,10);sm(pts,wk*1.15,p[0],.45);C.restore();
    sm(pts,wk*1.5,p[0],.9);
    const n=pts.length,seg=max(4,floor(n/260));
    for(let i=0;i<n-1;i+=seg){
      const part=pts.slice(i,min(n,i+seg+1));const t=i/n;
      sm(part,wk,shade(.2+.7*t),1);
      sm(part,wk*.25,blend(shade(.2+.7*t),p[4],.55),.8);
    }
  }
