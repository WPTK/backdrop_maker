  function contours(){
    // A sampled height field with isolines anti-aliased by local slope.
    const cell=5,cols=Math.ceil(W/cell)+4,rows=Math.ceil(H/cell)+4,grid=new Float32Array(cols*rows);
    const f=.27/v.scale;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=i*cell*f,y=j*cell*f;
      const a=fbm(.8*x,.8*y,3),b=fbm(.8*x+2,y+10,4);
      grid[i+j*cols]=.5+.48*fbm(x+.58*b,y+.52*a,5,.42)+.17*noise(.54*x,.62*y);
    }
    const weight=v.width*.5,aa=max(.52/s,.28);
    field((x,y)=>{
      const u=x/cell,z=y/cell,i=floor(u),j=floor(z),dx=u-i,dy=z-j,k=j*cols+i;
      const a=grid[k],b=grid[k+1],c=grid[k+cols],d=grid[k+cols+1];
      const val=mix(mix(a,b,dx),mix(c,d,dx),dy);
      const t=val*v.levels,ix=round(t),major=v.major&&ix%5===0;
      const gx=mix(b-a,d-c,dy),gy=mix(c-a,d-b,dx);
      const dist=abs(ix-t)*cell/(v.levels*sqrt(gx*gx+gy*gy)+.000001);
      const strength=sat((weight*(major?2.12:1)-dist+aa)/(2*aa));
      const base=.022+v.tint*.011*sat((val-.25)*1.5);
      return mix(base,major ? .91 : .74,strength*(major ? .98 : .86));
    });
  }
