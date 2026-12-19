  function penrose(){
    const g=(1+sqrt(5))/2,e=v.size,rot=(v.tilt+pick(-36,36))*rad,dir=pick(0,T),off=min(1,v.focus*.01*pick(.7,1.3)),h=v.shade*.01,at=Math.atan2,par=R()<.5;
    const cx=960+cos(dir)*off*720,cy=540+sin(dir)*off*420,m=3*e,glow=pick(700,1000),lw=min(v.gap,e*.1),bev=min(8,e*.07);
    const need=max(hypot(cx,cy),hypot(W-cx,cy),hypot(cx,H-cy),hypot(W-cx,H-cy))+m;
    // an even or odd number of deflations gives the two different five-fold centres
    let n=0,t=[];while(e*g**n*.95<need||n%2!=par)n++;
    const D=e*g**n;
    for(let i=0;i<10;i++){
      const a=rot+(2*i-1)*P/10,b=a+P/5,B=[cx+D*cos(a),cy+D*sin(a)],E=[cx+D*cos(b),cy+D*sin(b)];
      t.push(i%2?[0,cx,cy,...B,...E]:[0,cx,cy,...E,...B]);
    }
    // Robinson triangle deflation, dropping triangles that cannot reach the screen
    const keep=q=>min(q[1],q[3],q[5])<W+m&&max(q[1],q[3],q[5])>-m&&min(q[2],q[4],q[6])<H+m&&max(q[2],q[4],q[6])>-m;
    for(let k=0;k<n;k++){
      const u=[];
      for(const [o,ax,ay,bx,by,dx,dy] of t){
        if(!o){const px=ax+(bx-ax)/g,py=ay+(by-ay)/g;u.push([0,dx,dy,px,py,bx,by],[1,px,py,dx,dy,ax,ay])}
        else{const qx=bx+(ax-bx)/g,qy=by+(ay-by)/g,rx=bx+(dx-bx)/g,ry=by+(dy-by)/g;
          u.push([1,rx,ry,dx,dy,ax,ay],[1,qx,qy,rx,ry,bx,by],[0,rx,ry,qx,qy,ax,ay])}
      }
      t=u.filter(keep);
    }
    // each rhomb once: the half whose corners turn counterclockwise, completed by its mirror image
    const tiles=t.filter(([o,ax,ay,bx,by,dx,dy])=>(bx-ax)*(dy-ay)>(by-ay)*(dx-ax)).map(([o,ax,ay,bx,by,dx,dy])=>[o,ax,ay,bx,by,bx+dx-ax,by+dy-ay,dx,dy]);
    // thick rhombs from the shadow half of the palette, thin ones from the highlight half, both brighter in the light
    const tone=(o,L,z,b=0)=>o?shade(min(.53,mix(.04,.52,L)+z)+b):blend(p[0],shade(max(.7,mix(.74,.96,L*L)+z)+b),mix(.12,1,L));
    for(const [o,ax,ay,bx,by,ex,ey,dx,dy] of tiles){
      const mx=(ax+ex)/2,my=(ay+ey)/2,r=hypot(mx-cx,my-cy),L=exp(-((r/glow)**2)*1.8),lx=(cx-mx)/(r+150),ly=(cy-my)/(r+150);
      const z=cos(2*(at(ey-ay,ex-ax)-at(my-cy,mx-cx)))*h*(o?.13:.1),pts=[[ax,ay],[bx,by],[ex,ey],[dx,dy]],col=tone(o,L,z);
      const k=1-bev/(e*(o?.476:.294)),inn=pts.map(([x,y])=>[mx+(x-mx)*k,my+(y-my)*k]);
      poly(pts,col);if(!lw)line(col,1/s);
      for(let i=0;i<4;i++){  // bevelled rims, lit from the centre of the tiling
        const j=(i+1)%4,[x1,y1]=pts[i],[x2,y2]=pts[j],f=((x1+x2)/2-mx)*(y2-y1)>((y1+y2)/2-my)*(x2-x1)?.09:-.09;
        poly([pts[i],pts[j],inn[j],inn[i]],tone(o,L,z,f*((y2-y1)*lx-(x2-x1)*ly)/e));
      }
    }
    C.globalCompositeOperation='screen';halo(cx,cy,glow*1.1,p[3],.32);C.globalCompositeOperation='source-over';
    rect(radial(cx,cy,1600,alpha(p[0],0),[.3,alpha(p[0],.08)],alpha(p[0],.65)));
    if(lw){
      C.beginPath();
      for(const [o,ax,ay,bx,by,ex,ey,dx,dy] of tiles){C.moveTo(ax,ay);C.lineTo(bx,by);C.lineTo(ex,ey);C.lineTo(dx,dy);C.closePath()}
      line(p[0],lw);
    }
    // Penrose's arcs: around each 72° corner of the thick rhomb and each 144° corner of the thin one
    if(v.arcs)for(const f of [0,1]){
      C.beginPath();
      for(const [o,ax,ay,bx,by,ex,ey,dx,dy] of tiles){
        const [x,y]=f?[dx,dy]:[bx,by],r=e*(f?.22:o?.7:.3),a1=at(ay-y,ax-x);
        C.moveTo(x+r*cos(a1),y+r*sin(a1));C.arc(x,y,r,a1,at(ey-y,ex-x),(ax-x)*(ey-y)<(ay-y)*(ex-x));
      }
      const w=max(1.6,e*(f?.03:.04));line(p[0],w+min(4,max(1.6,lw)),.6);line(f?p[3]:p[4],w,.95);
    }
  }
