  function bauhaus(){
    const size=W/v.columns,n=Math.ceil(H/size),a=(H-size*n)/2;
    rect(p[4]);C.lineCap='butt';
    for(let y=0;y<n;y++)for(let x=0;x<v.columns;x++){
      const r=random(x+20*y),w=size*(1-v.gap*.01),z=w/2;
      const back=floor(r()*5),fill=(back+1+floor(r()*4))%5,alt=(fill+1+floor(r()*4))%5;
      const b=p[back],c=p[fill];
      C.save();C.translate((x+.5)*size,a+(y+.5)*size);C.rotate(floor(r()*4)*P/2);
      rect(b,-z-.3,-z-.3,w+.6,w+.6);C.beginPath();C.rect(-z,-z,w,w);C.clip();
      let k=floor(r()*7);
      if(!v.rings&&k===4)k=1;
      if(r()*100<v.density){
        if(k===0)circle(-z,z,w,c);
        else if(k===1){circle(0,0,z,c);if(r()<.67)circle(0,0,z*.44,p[alt])}
        else if(k===2){rect(c,-z,0,w,z);circle(0,0,z,c);circle(0,z,z*.56,b)}
        else if(k===3){path([[-z,-z],[z,z],[-z,z]],true);C.fillStyle=c;C.fill()}
        else if(k===4){for(let j=v.stripes*2;j>0;j--)circle(-z,z,w*j/(v.stripes*2),j%2?b:c)}
        else if(k===5){for(let j=0;j<v.stripes;j++)rect(c,-z+j*w/v.stripes,-z,z/v.stripes,w)}
        else{circle(-z,0,z,c);circle(z,0,z,p[alt])}
      }
      C.restore();
    }
  }
