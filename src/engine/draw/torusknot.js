  function torusknot(){
    C.fillStyle=radial(W*.5,H*.5,1200,blend(p[1],p[0],.35),p[0]);C.fillRect(0,0,W,H);
    halo(W*.5,H*.5,760,p[2],.22);
    const kinds=[[2,3],[3,4],[3,5],[2,5],[4,5]],[pp,qq]=kinds[v.knot];
    const rk=random(9);
    const ax0=.45+v.tilt*rad,ay0=(rk()-.5)*.5,az=rk()*T+v.turn*rad;
    // choose the viewing angles near the wanted ones where no stretch of the tube points at the viewer (that is what pinches and hooks it)
    const tg=[];for(let i=0;i<480;i++){const t=i/480*T,d=T/480*.01,f=u=>{const r=cos(qq*u)+2;return[r*cos(pp*u),r*sin(pp*u),-sin(qq*u)]},a=f(t),b=f(t+d),l=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);tg.push([(b[0]-a[0])/l,(b[1]-a[1])/l,(b[2]-a[2])/l])}
    let ax=ax0,ay=ay0,best=1e9;
    for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){
      const ca=ax0+i*.045,cb=ay0+j*.045;let m=0;
      for(const g of tg)m=max(m,Math.abs(-g[0]*sin(cb)+(g[1]*sin(ca)+g[2]*cos(ca))*cos(cb)));
      const sc2=m+.25*hypot(i,j)*.045;if(sc2<best){best=sc2;ax=ca;ay=cb}
    }
    const N=5400,pts=[];
    const sc=H*.148*v.size/100,rt=sc*.2*v.tube/100;
    for(let i=0;i<N;i++){
      const t=i/N*T,r=cos(qq*t)+2;
      const X=r*cos(pp*t),Y=r*sin(pp*t),Z=-sin(qq*t);
      const y1=Y*cos(ax)-Z*sin(ax),z1=Y*sin(ax)+Z*cos(ax);
      const x2=X*cos(ay)+z1*sin(ay),z2=-X*sin(ay)+z1*cos(ay);
      const x3=x2*cos(az)-y1*sin(az),y3=x2*sin(az)+y1*cos(az);
      pts.push({x:W*.5+x3*sc,y:H*.5+y3*sc,z:z2});
    }
    let zmin=1e9,zmax=-1e9;for(const q of pts){zmin=min(zmin,q.z);zmax=max(zmax,q.z)}
    let ymax=-1e9;for(const q of pts)ymax=max(ymax,q.y);
    if(v.shadow){C.save();C.translate(W*.5,min(H*.93,ymax+rt*2.4));C.scale(1,.12);halo(0,0,560*v.size/100,p[0],.6);C.restore()}
    const segs=[],K=2;
    for(let i=0;i<N;i+=K){const a=pts[i],b=pts[(i+K+1)%N];segs.push({a,b,z:(a.z+b.z)/2})}
    segs.sort((u,w)=>u.z-w.z);
    const r=rt,Lx=-.55,Ly=-.83;
    for(const g of segs){
      const zn=(g.z-zmin)/(zmax-zmin),t=.24+.46*zn,base=shade(t),dk=blend(p[0],base,.42),hi=blend(shade(t+.28),p[4],.2*zn);
      let tx=g.b.x-g.a.x,ty=g.b.y-g.a.y;const l=hypot(tx,ty)||1;tx/=l;ty/=l;
      const nx=-ty,ny=tx,mx=(g.a.x+g.b.x)/2,my=(g.a.y+g.b.y)/2,u=min(.66,max(.34,.5+.5*(nx*Lx+ny*Ly)*.75));
      const gr=C.createLinearGradient(mx-nx*r,my-ny*r,mx+nx*r,my+ny*r);
      gr.addColorStop(0,dk);gr.addColorStop(.1,blend(base,dk,.4));
      gr.addColorStop(u-.22,base);gr.addColorStop(u,hi);gr.addColorStop(u+.22,blend(base,dk,.35));gr.addColorStop(.92,blend(base,dk,.65));gr.addColorStop(1,dk);
      C.beginPath();C.moveTo(g.a.x,g.a.y);C.lineTo(g.b.x,g.b.y);C.lineWidth=r*2;C.strokeStyle=gr;C.lineCap='round';C.stroke();
    }
    C.lineCap='round';
  }
