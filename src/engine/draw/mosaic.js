  function mosaic(){
    const size=v.size,gap=v.gap,cells=[],cols=Math.ceil(W/size)+4,rows=Math.ceil(H/size)+4;
    const jitter=v.jitter*.00492,phase=pick(1,9);
    rect(v.light?p[4]:p[0]);
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=(i-1.5+pick(-jitter,jitter))*size,y=(j-1.5+pick(-jitter,jitter))*size;
      cells.push([x,y]);
    }
    // Voronoi tiles are obtained by half-plane clipping against nearby seeds.
    for(let j=1;j<rows-1;j++)for(let i=1;i<cols-1;i++){
      const [x,y]=cells[i+j*cols],span=2*size;
      let poly=[[x-span,y-span],[x+span,y-span],[x+span,y+span],[x-span,y+span]];
      for(let jj=max(j-2,0);jj<=min(rows-1,j+2);jj++)for(let ii=max(i-2,0);ii<=min(cols-1,i+2);ii++){
        if(jj===j&&ii===i)continue;
        const [u,w]=cells[ii+jj*cols],dx=u-x,dy=w-y,mx=(x+u)/2,my=(y+w)/2;
        const d=A=>(A[0]-mx)*dx+(A[1]-my)*dy;
        const next=[];
        for(let k=0;k<poly.length;k++){
          const a=poly[k],b=poly[(k+1)%poly.length],da=d(a),db=d(b);
          if(da<0)next.push(a);
          if((da<0)!==(db<0))next.push([mix(a[0],b[0],da/(da-db)),mix(a[1],b[1],da/(da-db))]);
        }poly=next;
      }
      if(!poly.length)continue;
      const z=.44+fbm(x*.00165+phase,y*.002,4)*.54+v.variation*.007*(R()-.5)+.15*sin(x*.002+y*.002);
      path(poly,true);
      const col=v.bevel?linear(x-size/2,y-size/2,x+size/2,y+size/2,shade(z+.142),shade(z-.073)):shade(z);
      C.fillStyle=col;C.fill();
      if(!gap)line(col,1/s);
      if(v.bevel){
        C.save();C.clip();
        for(let k=0;k<poly.length;k++){
          const a=poly[k],b=poly[(k+1)%poly.length];
          path([a,b]);line(a[0]-a[1]<b[0]-b[1]?p[4]:p[0],gap+size*.082,.4);
        } C.restore();path(poly,true);
      }
      if(gap)line(v.light?p[4]:p[0],gap,1);
    }
  }
