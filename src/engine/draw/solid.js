  function solid(){
    const a=rad*v.angle,x=cos(a),y=sin(a),l=abs(x)*W*.5+abs(y)*H*.5;
    rect(v.blend?linear(960-l*x,540-l*y,960+l*x,540+l*y,p[v.tone-1],p[v.other-1]):p[v.tone-1]);
  }
