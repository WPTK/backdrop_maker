  function truchet(){
    const s=v.cell,w=s*.0048*v.width,weight=w/v.bands;
    rect(p[4]);C.lineCap='butt';
    for(let y=-s;y<H+s;y+=s)for(let x=-s;x<W+s;x+=s){
      C.save();C.translate(x+s/2,y+s/2);
      if(R()<v.bias*.01)C.rotate(P/2);
      const colors=[p[1],p[2],p[0],p[3],p[0],p[1]];
      for(let k=0;k<2;k++){
        C.rotate(P);
        for(let j=0;j<v.bands;j++){
          const r=s*.5+(j-(v.bands-1)*.5)*weight;
          C.beginPath();C.arc(-s*.5,-s*.5,r,-.001,P/2+.001);line(colors[j],weight*.86);
        }
      }C.restore();
    }
    if(v.nodes)for(let y=0;y<=H;y+=s)for(let x=0;x<=W;x+=s)circle(x,y,s*.084,R()>.5?p[3]:p[0]);
  }
