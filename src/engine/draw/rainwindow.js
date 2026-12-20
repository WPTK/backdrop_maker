  function rainwindow(){
    const cw=canvas.width,ch=canvas.height,fog=v.fog/100;
    rect(vertical(0,H,blend(p[0],p[1],.35),p[0],blend(p[0],p[1],.6)));
    const lr=random(11),nl=v.lights;
    for(let i=0;i<nl;i++){
      const x=lr()*W,y=H*(.35+.65*lr()**.8),r=lr()**2.2*38+8,c=shade(.55+.45*lr()),a=.55+.45*lr();
      halo(x,y,r*2.4,c,a*.6);
      C.fillStyle=radial(x,y,r,alpha(c,a),[.8,alpha(c,a*.9)],alpha(c,0));C.fillRect(x-r,y-r,2*r,2*r);
    }
    for(let i=0,n=round(nl*.15);i<n;i++){
      const x=lr()*W,y=H*(.55+.4*lr()),w=lr()*3+2,l=60+lr()*220,c=shade(.7+.3*lr());
      C.fillStyle=linear(x,y,x,y+l,alpha(c,0),alpha(c,.5),alpha(c,0));C.fillRect(x,y,w,l);
    }
    for(let i=0,n=round(nl*.7);i<n;i++){
      const x=lr()*W,y=H*(.3+.5*lr()),c=shade(.6+.4*lr());
      halo(x,y,14,c,.5);circle(x,y,2+lr()*3.5,alpha(c,1));
    }
    // sharp copy, then a blurred one that is the fogged glass
    // up to 4096 px with ctx.filter support: a full-size blur. Otherwise (no filter support, or a huge export) the
    // blur runs on a shrunken copy and is stretched back, so no second full-size canvas is needed
    const br=(5+17*fog)*s;
    C.save();C.setTransform(1,0,0,1,0,0);
    const hasF='filter' in C&&typeof C.filter==='string';
    const A=offscreen(cw,ch),Ac=A.getContext('2d');Ac.drawImage(canvas,0,0);
    if(hasF&&cw<=4096){
      const B=offscreen(cw,ch),Bc=B.getContext('2d');
      Bc.filter='blur('+br+'px)';Bc.drawImage(A,0,0);Bc.filter='none';
      C.drawImage(B,0,0);
    }else{
      const k=hasF?2:max(2,round(br*1.5)),sw=floor(cw/k)+1,sh=floor(ch/k)+1;
      const S=offscreen(sw,sh),Sc=S.getContext('2d');
      Sc.imageSmoothingQuality='high';
      if(hasF)Sc.filter='blur('+br/k+'px)';
      Sc.drawImage(A,0,0,cw,ch,0,0,sw,sh);Sc.filter='none';
      C.imageSmoothingEnabled=true;C.imageSmoothingQuality='high';
      C.drawImage(S,0,0,sw,sh,0,0,cw,ch);
    }
    C.restore();
    const veil=blend(p[1],p[2],.4);
    rect(vertical(0,H,alpha(veil,.04+.1*fog),alpha(veil,.08+.2*fog)));
    const dr=random(21);
    const drop=(x,y,r,k,hl)=>{
      const ry=r*1.28;
      C.save();C.beginPath();C.ellipse(x,y,r,ry,0,0,T);C.clip();
      C.translate(x,y);C.scale(1,-1);
      const hw=r*1.05/k,hh=ry*1.05/k;
      C.drawImage(A,(x-hw)*s,(y-hh)*s,2*hw*s,2*hh*s,-r*1.05,-ry*1.05,2.1*r,2.1*ry);
      C.restore();
      C.save();C.beginPath();C.ellipse(x,y,r,ry,0,0,T);C.clip();
      C.fillStyle=linear(x,y-ry,x,y+ry,alpha(p[0],.35),alpha(p[0],0),alpha(p[4],.16));C.fillRect(x-r,y-ry,2*r,2*ry);
      C.restore();
      C.beginPath();C.ellipse(x,y,r,ry,0,0,T);line(p[0],max(.8,r*.12),.5);
      if(hl&&r>3){C.beginPath();C.ellipse(x-r*.25,y-ry*.35,r*.45,ry*.4,0,P*1.05,P*1.6);line(p[4],max(.8,r*.16),.75)}
    };
    const ts=[];
    for(let i=0;i<v.trails;i++){ts.push([dr()*W,H*(.2+.75*dr()),9+dr()*7,80+dr()*340,dr()*T,dr()*T])}
    for(const [x,y,r,len,ph,ph2] of ts){
      const w=1.6+r*.17,pts=[];
      for(let t=0;t<=len;t+=8){pts.push([x+sin(t*.03+ph)*3+sin(t*.011+ph2)*4,y-t])}
      const L=pts.map(q=>[q[0]-w,q[1]]),Rr=pts.map(q=>[q[0]+w,q[1]]).reverse();
      C.save();path(L.concat(Rr),true);C.clip();
      C.drawImage(A,0,0,W,H);
      C.restore();
      path(pts);line(p[4],.8,.12);
      for(let t=30;t<len;t+=22+dr()*30){const q=pts[floor(t/8)];if(q)drop(q[0]+(dr()-.5)*5,q[1],1+dr()*1.4,2,false)}
    }
    for(let i=0;i<v.rain;i++){
      const u=dr(),r=3+11*u**3.2,x=dr()*W,y=H*(.04+.96*dr());
      drop(x,y,r,1.7,true);
    }
    for(const [x,y,r] of ts)drop(x,y,r,1.7,true);
    rect(radial(W/2,H/2,hypot(W,H)*.55,alpha(p[0],0),[.6,alpha(p[0],.05)],alpha(p[0],.55)));
  }
