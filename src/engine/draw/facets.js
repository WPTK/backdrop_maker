  function facets(){
    const a=v.angle*rad,size=v.size,dy=size*.85,jit=v.jitter*.0044,phase=R()*9;
    const r=random(89),pts=[];
    for(let j=-2;j<=(H/dy)+3;j++){
      const row=[];for(let i=-3;i<=W/size+4;i++){
        const x=(i+((j&1)*.5)+(r()*2-1)*jit)*size;
        const y=(j+(r()*2-1)*jit*.87)*dy;
        row.push([x,y]);
      }pts.push(row);
    }
    const outlines=[];
    function tri(A,B,D){
      const x=(A[0]+B[0]+D[0])/3,y=(A[1]+B[1]+D[1])/3;
      const light=((x/W-.5)*cos(a)+(y/H-.5)*sin(a));
      const z=.425+light*.72+fbm(x/540+phase,y/550,3)*.39+v.contrast*.0039*(R()-.5);
      const col=shade(z);
      path([A,B,D],true);C.fillStyle=col;C.fill();line(col,1.66/s);
      if(v.lines)outlines.push([A,B,D]);
    }
    for(let j=0;j<pts.length-1;j++)for(let i=0;i<pts[j].length-1;i++){
      const a=pts[j][i],b=pts[j][i+1],c=pts[j+1][i],d=pts[j+1][i+1];
      if((a[0]-d[0])**2+(a[1]-d[1])**2 < (b[0]-c[0])**2+(b[1]-c[1])**2){tri(a,b,d);tri(a,c,d)}
      else{tri(a,b,c);tri(b,c,d)}
    }
    for(const q of outlines){path(q,true);line(p[0],v.stroke,.45)}
  }
