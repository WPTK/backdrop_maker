  function chips(){
    rect(v.light?p[4]:p[0]);
    const near=new Map(),sz=v.size*.72;
    function bucket(x,y){return floor(x/sz)+floor(y/sz)*512}
    const count=round(1200*v.density/100*(72/v.size)**2);
    for(let j=0;j<count*2.4;j++){
      const x=pick(-20,W+20),y=pick(-20,H+20),r=v.size*(.058+.68*R()**2)*(.96-.56*sat(j/count));
      const id=bucket(x,y);let overlap=false;
      for(let i=-2;i<=2&&!overlap;i++)for(let k=-2;k<=2&&!overlap;k++){
        const b=near.get(id+512*i+k);if(b)overlap=b.some(pt=>(pt[0]-x)**2+(pt[1]-y)**2<(r+pt[2]+4)**2);
      }
      if(overlap)continue;
      if(!near.has(id))near.set(id,[]);near.get(id).push([x,y,r]);
      const n=v.sides,t=R()*T,scale=pick(.46,1),col=p[floor(R()*4)+(v.light?0:1)];
      C.save();C.translate(x,y);C.rotate(t);C.scale(1,scale);
      const pts=Array.from({length:n},(_,k)=>{const length=r*pick(.66,1.08),a=T*(k+pick(-.22,.22))/n;return [length*cos(a),length*sin(a)]});
      poly(pts,col);C.restore();
    }
    const fine=random(900);for(let i=0;i<v.dust*46;i++)circle(fine()*W,fine()*H,.6+fine()*2.7,alpha(p[floor(fine()*5)],.57));
  }
