  function leaf(x,y,len,width,a,col,veins=false){
    C.save();C.translate(x,y);C.rotate(a);
    C.beginPath();C.moveTo(0,0);
    C.bezierCurveTo(len*.29,-width,len*.84,-width*.47,len,0);
    C.bezierCurveTo(len*.68,width*.44,len*.34,width,0,0);fill(col);
    if(veins){
      segment(0,0,len*.94,0,p[0],width*.051,.52);
      for(let j=1;j<6;j++)for(let d of [-1,1])segment(len*j*.12,0,len*(j*.12+.159),d*width*.34,p[0],width*.023,.41);
    }C.restore();
  }
