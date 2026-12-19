  // Shared primitives for the extended collection.
  function fill(col){C.fillStyle=col;C.fill()}
  function poly(pts,col){path(pts,true);fill(col)}
  function oval(x,y,a,b,rot,col){
    C.beginPath();C.ellipse(x,y,max(.01,a),max(.01,b),rot,0,T);fill(col);
  }
  function segment(x,y,X,Y,color,w=1,a=1){C.beginPath();C.moveTo(x,y);C.lineTo(X,Y);line(color,w,a)}
  function regular(x,y,r,n,angle=0){
    return Array.from({length:n},(_,i)=>[x+r*cos(angle+i*T/n),y+r*sin(angle+i*T/n)]);
  }
  function fogBank(x,y,w,h,c,opacity){
    C.save();C.translate(x,y);C.scale(1,h/w);halo(0,0,w,c,opacity);C.restore();
  }
  function pine(x,y,h,col,i){
    const rng=random(i+7900),w=h*(.095+.066*rng()),lean=(rng()-.5)*.08*h;
    rect(col,x-h*.009,y-h*.86,h*.018,h*.88);
    C.beginPath();C.moveTo(x+lean,y-h);
    for(let side of [1,-1]){
      for(let k=1;k<=17;k++){
        const t=(side===1?k:18-k)/17,xx=x+lean*(1-t),yy=y-h*(1-.9*t),span=w*side*t**.78;
        C.lineTo(xx+span*.3,yy-h*(side===1?.064:.02));
        C.lineTo(xx+span*(.72+rng()*.49),yy);
        C.lineTo(xx+span*.34,yy-h*(side===1?.02:.064));
      }
      if(side===1)C.lineTo(x,y-h*.13);
    }
    C.closePath();fill(col);
  }
  function birds(x,y,n,span,clr){
    const a=random(712);
    for(let j=0;j<n;j++){
      const t=j/n,xx=x+span*t,yy=y+sin(t*4)*55+a()*100,z=pick(8,21);
      C.save();C.translate(xx,yy);C.rotate((a()-.5)*.61);
      C.beginPath();C.moveTo(-z,-z*.31);C.quadraticCurveTo(-z*.4,-z*.31,0,z*.31);C.quadraticCurveTo(z*.4,-z*.22,z,-z*.38);
      C.quadraticCurveTo(z*.4,-z*.05,0,z*.55);C.quadraticCurveTo(-z*.57,-z*.22,-z,-z*.31);fill(clr);C.restore();
    }
  }
