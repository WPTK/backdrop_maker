  function synth(){
    const x0=pick(785,1135),h=682,y0=h-v.sun*.93-11;
    rect(vertical(0,h,p[0],p[1],p[2],p[3]));
    if(v.stars)starField(820,510,.98,true,true);
    halo(x0,y0,v.sun*2.35,p[3],.68);
    C.save();C.beginPath();C.arc(x0,y0,v.sun,0,T);C.clip();
    const g=vertical(y0-v.sun,y0+v.sun,p[4],shade(.78),shade(.64));
    if(!v.bands)rect(g);
    else{
      const start=y0-v.sun*.15,step=v.sun*1.18/v.bands;
      rect(g,0,0,W,start);
      for(let j=0;j<v.bands;j++)rect(g,0,start+step*j+step*(.085+.58*j/v.bands),W,step*(.915-.58*j/v.bands)+.1);
    }C.restore();
    for(let j=0;j<2;j++){
      const pts=[],dx=43+j*22,off=pick(-10,10);
      for(let x=-40;x<W+95;x+=dx)pts.push([x,h-v.peak*5*pow(abs(x-x0)/1070,1.33)*(.54+R()*.53)-v.peak*.45*R()+off]);
      path([[pts[0][0],h+30],...pts,[pts.at(-1)[0],h+30]],true);fill(vertical(265,h,shade(.32-j*.08),p[0]));
      path(pts);line(p[3],2,.82);
      if(v.mesh)for(let n=1;n<=7;n++){
        const t=n/8;
        const b=pts.map(([x,y])=>[x+(x-x0)*t*.22,mix(y,h,t)]);
        path(b);line(p[2],1.8,.64);
        if(n===7)pts.forEach(([x,y])=>segment(x,y,x+(x-x0)*.22,h,p[2],1.9,.67));
      }
    }
    rect(vertical(h,H,p[1],p[0]),0,h,W,H-h);
    fogBank(x0,h,1482,68,p[3],.74);
    for(let i=-53;i<=53;i++){
      const dx=i*v.grid;
      segment(x0+dx*.096,h,x0+dx,H,p[2],2.5,.75);
    }
    for(let k=0;k<21;k++){
      const z=1/(1+k*v.grid*.0028),y=h+z*(H-h);
      segment(0,y,W,y,k%3===0?p[3]:p[2],1+3*z,.81);
    }
    segment(0,h,W,h,p[4],3,.83);
  }
