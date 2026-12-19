  function weave(){
    const d=v.spacing,r=d*v.width*.005;
    rect(p[0]);C.save();rotate(v.angle);
    const warp=Array.from({length:120},()=>shade(pick(.34,.69))),weft=Array.from({length:120},()=>shade(pick(.6,.95)));
    function ribbon(col,under){
      const y0=-d/2-.48;
      rect(col,-r,y0,r*2,d+1);
      if(v.shade){
        rect(linear(-r,0,r,0,alpha(p[0],.43),alpha(p[4],.13),alpha(p[0],.31)),-r,y0,2*r,d+1);
        if(under)rect(vertical(y0,-y0,alpha(p[0],.04),alpha(p[0],.89),alpha(p[0],.04)),-r,y0,2*r,d+1);
        else rect(vertical(y0,-y0,alpha(p[0],.51),alpha(p[4],.1),alpha(p[0],.51)),-r,y0,2*r,d+1);
      }
      for(let i=1;i<v.bands;i++)rect(alpha(p[0],.29),-r+2*r*i/v.bands,y0,1.6,d+1);
    }
    for(let j=-23;j<=23;j++)for(let i=-23;i<=23;i++){
      if(abs(i*d)>1290||abs(j*d)>1290)continue;
      C.save();C.translate(960+i*d,540+j*d);
      const flip=(i+j)&1;
      if(flip)C.rotate(P/2);
      ribbon(flip?weft[j+50]:warp[i+50],true);C.rotate(P/2);ribbon(flip?warp[i+50]:weft[j+50],false);C.restore();
    }C.restore();
  }
