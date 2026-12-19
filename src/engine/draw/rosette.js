  function rosette(){
    const r=v.size*5.35,cx=pick(802,1118),a=pick(-P,P);
    rect(radial(cx,540,1150,shade(.27),p[0]));
    const paintFlower=(x,y,r,angle,n,scale)=>{
      const k=v.lobes,steps=k*48;
      for(let j=0;j<n;j++){
        const u=j/n,b=angle+u*T/k;
        const pts=[];
        for(let i=0;i<steps;i++){
          const t=i*T/steps,phi=t+b;
          const w=r*(.73+.0024*v.depth*cos(k*t)+.133*sin(2*k*t+u*T*2)+.093*cos(3*k*t-u*T));
          pts.push([x+cos(phi)*w,y+sin(phi)*w]);
        }
        path(pts,true);line(shade(.47+.46*sin(u*P)),max(.91,1.65*scale),.64);
      }
      for(let j=0;j<27;j++){
        const pts=[];
        for(let i=0;i<steps;i++){
          const t=i*T/steps,z=r*(.16+.105*sin(k*t+angle+j*.221)+.0019*j);
          pts.push([x+cos(t)*z,y+sin(t)*z]);
        }
        path(pts,true);line(p[3],1.56,.75);
      }
      for(const z of [.035,.29,.314,1.096,1.12]){
        C.beginPath();C.arc(x,y,z*r,0,T);line(p[3],1.58,.65);
      }
    };
    if(v.side)for(let i of [-1,1])paintFlower(cx+i*(r*1.42+300),540+176*i,r*.82,a+.25,round(v.passes*.54),.93);
    paintFlower(cx,540,r,a,v.passes,1);
  }
