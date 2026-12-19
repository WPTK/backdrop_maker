  function lunar(){
    const x0=pick(544,1390),y0=694-v.altitude*5.12,r=v.moon,h=751;
    rect(vertical(0,h,p[0],p[1],p[2]));halo(x0,y0,725,p[3],.44);
    if(v.stars)starField(1300,h,.95,true,true);
    halo(x0,y0,r*1.9,p[4],.61);circle(x0,y0,r,radial(x0-r*.5,y0-r*.5,r*1.83,p[4],p[4],shade(.78)));
    C.save();C.clip();
    const craters=random(65);
    for(let i=0;i<2100;i++){
      const dx=craters()*2-1,dy=craters()*2-1;
      if(fbm(dx*4,dy*4,4)<.03)continue;
      circle(x0+r*dx,y0+r*dy,r*(.012+craters()**4*.12),alpha(p[2],.02+craters()*.054));
    } C.restore();
    const cloud=random(629);
    for(let i=0;i<90;i++){
      const x=cloud()*W,y=160+cloud()*545,scale=.032+cloud()*.118;
      C.save();C.translate(x,y);C.scale(1,scale);halo(0,0,90+cloud()*415,i%3?p[3]:p[1],v.fog*.0053);C.restore();
    }
    for(let j=0;j<4;j++){
      const fn=x=>h-54+j*21-abs(x-x0)*(.15-j*.018)+fbm(x*.004,j+90,7)*99;
      terrain(fn,shade(.29-.071*j),1);
    }
    rect(vertical(h,H,shade(.46),shade(.18),shade(.04)),0,h,W,H-h);
    if(v.reflection){
      C.save();C.beginPath();C.rect(0,h,W,H-h);C.clip();C.translate(x0,h);C.scale(.47,1);
      halo(0,0,672,p[3],.7);halo(0,0,359,p[4],.6);C.restore();
    }
    const water=random(871);
    C.save();C.beginPath();C.rect(0,h,W,H-h);C.clip();
    for(let i=0;i<8000;i++){
      const u=water()**1.4,y=h+u*(H-h),x=water()*W;
      const l=(2+water()*54)*(u+.5)*(v.ripples*.019+.28);
      const glow=v.reflection?exp(-((x-x0)**2)/(r*r*(.2+u))):0;
      rect(alpha(water()<.45?p[0]:shade(.35+.45*glow),water()*.55+.1),x,y,l,.65+water()*(.6+u*4));
    }
    if(v.reflection)for(let i=0;i<740;i++){
      const u=water()**1.75,y=h+u*(H-h),x=x0+(water()+water()-1)*(.36+u)*r*1.65+sin(y*.26)*15;
      rect(alpha(p[4],(.25+water()*.72)*(1-.68*u)),x,y,(5+water()*47)*(v.ripples*.014+.3),.67+water()*2.7);
    }
    C.restore();
    for(const dir of [-1,1]){
      const edge=dir===-1?0:W,len=pick(389,615);
      const fn=x=>h+164-((len-abs(x-edge))/len)*408+fbm(x/97,dir*3,7)*65;
      const a=dir===-1?0:W-len,b=dir===-1?len:W;
      terrain(fn,p[0],1,a,b,h+167);
      terrain(x=>h+168+noise(x/49,7)*3.2,alpha(p[0],.81),2,a,b,h+175);
    }
  }
