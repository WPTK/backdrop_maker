  function icebergs(){
    const S=v.size/100,yw=round(H*(1-v.waterline/100)),D0=H-yw,clear=v.depth/100;
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,c=dark?p:[...p].reverse(),tone=t=>shade(dark?t:1-t);
    const xs=pick(250,1670),ys=yw-pick(62,150),ph=R()*T;
    const wl=x=>yw+3.2*sin(x*.0075+ph)+1.8*sin(x*.019-ph*2);
    const sky=t=>tone(mix(.3,.8,t**1.25)),sea=t=>tone(.6*(1-t)**1.25),kf=.7+4.3*(1-clear);
    const fog=(col,y,hz)=>{const t=sat((y-yw)/D0);return blend(col,sea(t),1-exp(-t*kf)*(1-hz*.6))};
    const water=(top=H+10)=>{C.beginPath();C.moveTo(-10,top);for(let x=-10;x<=W+10;x+=8)C.lineTo(x,wl(x));C.lineTo(W+10,top)};
    rect(vertical(0,yw,...[0,1,2,3,4].map(j=>[j/4,sky(j/4)])),0,0,W,yw+14);
    halo(xs,ys,1150,c[3],.4);halo(xs,ys,460,c[4],.45);
    const cl=random(71);
    for(let i=0;i<6;i++)fogBank(cl()*W,yw*(.18+cl()*.55),180+cl()*420,6+cl()*14,c[4],.12+cl()*.12);
    halo(xs,ys,120,c[4],.75);circle(xs,ys,30,blend(c[4],dark?'#ffffff':c[4],.3));
    fogBank(xs,yw,1000,34,c[4],.55);
    const xm=xs<960?max(xs+380,pick(1010,1420)):min(xs-380,pick(500,910)),list=[{x:xm,k:1,style:R()<.6?0:1,id:300}];
    for(let i=1;i<v.count;i++){
      const k=pick(.22,.5);let x=0;
      for(let j=0;j<40;j++){x=pick(60,1860);if(!list.some(b=>abs(b.x-x)<(b.k+k)*230*S))break}
      list.push({x,k,style:floor(R()*3),id:300+i});
    }
    const fr=random(41);
    if(v.floes)for(let i=0;i<60;i++){
      const o=list[floor(fr()*list.length)],k=.12+.36*fr()**1.5,x=fr()<.7?o.x+(fr()-.5)*(o.k*700+260)*S:fr()*W;
      if(abs(x-W/2)<W/2+30&&!list.some(b=>abs(b.x-x)<(b.k+k)*(b.style>2?160:140)*S))list.push({x,k,style:3,id:400+i});
    }
    list.sort((a,b)=>a.k-b.k);
    // Delaunay mesh of an outline and scattered inner points, raised into a ridge away from the free (non-waterline) edges
    function mesh(o,M,Z,J,g){
      const n=o.length,inside=(x,y)=>{let c=false;for(let i=0,j=n-1;i<n;j=i++){const a=o[i],b=o[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
      const edge=(x,y,free)=>{let d=1e9;for(let i=0,j=n-1;i<n;j=i++){const a=o[i],b=o[j];if(free&&a[2]&&b[2])continue;
        const dx=b[0]-a[0],dy=b[1]-a[1],t=sat(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1));d=min(d,hypot(x-a[0]-t*dx,y-a[1]-t*dy))}return d};
      let area=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
      for(let i=0,j=n-1;i<n;j=i++){area+=(o[j][0]-o[i][0])*(o[j][1]+o[i][1])/2;x0=min(x0,o[i][0]);x1=max(x1,o[i][0]);y0=min(y0,o[i][1]);y1=max(y1,o[i][1])}
      const dm=sqrt(abs(area)/M)*.8,pts=o.map(q=>[q[0],q[1]]);
      for(let k=0,c=0;k<M*40&&c<M;k++){
        const x=mix(x0,x1,g()),y=mix(y0,y1,g());
        if(inside(x,y)&&edge(x,y)>dm*.5&&pts.every(q=>hypot(q[0]-x,q[1]-y)>dm)){pts.push([x,y]);c++}
      }
      const dist=pts.map(q=>edge(q[0],q[1],1)),top=max(...dist)||1;
      pts.forEach((q,i)=>q[2]=Z*(dist[i]/top)**.7*(1+J*(g()-.5)));
      const m=pts.length,all=pts.concat([[-1e5,-1e5],[1e5,-1e5],[0,1e5]]);
      const circ=(a,b,c)=>{
        const [ax,ay]=all[a],[bx,by]=all[b],[cx,cy]=all[c],A=ax*ax+ay*ay,B=bx*bx+by*by,E=cx*cx+cy*cy,d=2*(ax*(by-cy)+bx*(cy-ay)+cx*(ay-by));
        const ux=(A*(by-cy)+B*(cy-ay)+E*(ay-by))/d,uy=(A*(cx-bx)+B*(ax-cx)+E*(bx-ax))/d;return [a,b,c,ux,uy,(ax-ux)**2+(ay-uy)**2];
      };
      let tris=[circ(m,m+1,m+2)];
      for(let i=0;i<m;i++){
        const [x,y]=pts[i],ed=[];
        tris=tris.filter(t=>(x-t[3])**2+(y-t[4])**2<t[5]?(ed.push([t[0],t[1]],[t[1],t[2]],[t[2],t[0]]),false):true);
        ed.forEach((e,j)=>{if(!ed.some((f,k)=>k!==j&&(f[0]===e[1]&&f[1]===e[0]||f[0]===e[0]&&f[1]===e[1])))tris.push(circ(e[0],e[1],i))});
      }
      return tris.filter(t=>t[0]<m&&t[1]<m&&t[2]<m&&inside((pts[t[0]][0]+pts[t[1]][0]+pts[t[2]][0])/3,(pts[t[0]][1]+pts[t[1]][1]+pts[t[2]][1])/3)).map(t=>[pts[t[0]],pts[t[1]],pts[t[2]]]);
    }
    function draw(tris,L,col,hz,under){
      for(const [A,B,E] of tris){
        const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],wx=E[0]-A[0],wy=E[1]-A[1],wz=E[2]-A[2];
        const nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx,l=(hypot(nx,ny,nz)||1)*(nz<0?-1:1);
        const k=col((nx*L[0]+ny*L[1]+nz*L[2])/l),t0=min(A[1],B[1],E[1]),t1=max(A[1],B[1],E[1]);
        const f=under?vertical(t0,t1+.01,fog(k,t0,hz),fog(k,(t0+t1)/2,hz),fog(k,t1,hz)):k;
        C.beginPath();C.moveTo(A[0],A[1]);C.lineTo(B[0],B[1]);C.lineTo(E[0],E[1]);C.closePath();fill(f);line(f,.9);
      }
    }
    const norm=(x,y,z)=>{const l=hypot(x,y,z);return [x/l,y/l,z/l]};
    const geo=list.map(b=>{
      const g=random(b.id),r=random(b.id+500),floe=b.style===3,flat=b.style>1,a=150*b.k*S*mix(.8,1.2,g());
      const h=a*(floe?mix(.16,.26,g()):flat?mix(.28,.42,g()):b.style?mix(1.1,1.4,g()):mix(.95,1.4,g()));
      const u0=mix(.3,.7,g()),u1=mix(.15,.85,g()),hand=g()<.5,y0=wl(b.x);
      const Dp=min(D0*.9,a*(floe?mix(.6,.9,g()):flat?mix(1.6,2.1,g()):mix(3.2,4.1,g()))),drift=a*(flat?mix(-.2,.2,g()):mix(-.7,.7,g()));
      const wide=()=>a*(floe?mix(1,1.06,g()):flat?mix(1.05,1.25,g()):mix(1.3,1.9,g())),AR=wide(),AL=wide();
      const ub=floe?.45:flat?.72:mix(.4,.6,g()),keel=floe?.6:flat?.7:mix(.1,.3,g()),kx=b.x+drift+(g()-.5)*a*.3,f1=g()*T,f2=g()*T,f3=g()*T,f4=g()*T,lobe=flat?.06:.2;
      const m=max(3,round((2+v.facets*.8)*sqrt(b.k))),n=max(4,round((2+v.facets*.7)*sqrt(b.k))),jit=min(1,6/m);
      const nb=max(2,Math.ceil(2*a/45)),chain=dir=>Array.from({length:nb-1},(_,j)=>{const x=b.x+dir*a*(1-2*(j+1)/nb);return [x,wl(x),1]});
      const tip=[[b.x-a,wl(b.x-a),1]];
      for(let i=1;i<=m;i++){
        const u=(i+(r()-.5)*.6*jit)/(m+1),e=sin(P*u),x=b.x-a+2*a*u;
        const prof=flat?min(1,(floe?6:3.4)*e)*(.9+.1*r()):b.style===1?e**.3*mix(.2,1,hand?u:1-u)**1.3:e**.8*(.38+.62*exp(-(((u-u0)/.2)**2)))+.3*exp(-(((u-u1)/.1)**2));
        tip.push([x,wl(x)-h*prof*(1+.28*jit*(r()-.5))]);
      }
      tip.push([b.x+a,wl(b.x+a),1],...chain(1));
      const side=(A,dir,p1,p2)=>Array.from({length:n},(_,i)=>{
        const u=(i+1+(r()-.5)*.6)/(n+1),w=mix(a,A,smooth(sat(u/(flat?.15:.28))))*(u>ub?keel+(1-keel)*sqrt(sat(1-((u-ub)/(1-ub))**2)):1);
        return [b.x+drift*u**1.5+dir*w*(1+lobe*(sin(u*5.3+p1)*.8+sin(u*8.5+p2)*.2)*smooth(sat(u*4))+.1*(r()-.5)),y0+Dp*u*(.96+.08*r())];
      });
      const sub=[[b.x+a,wl(b.x+a),1],...side(AR,1,f1,f2),[kx,y0+Dp],...side(AL,-1,f3,f4).reverse(),[b.x-a,wl(b.x-a),1],...chain(-1)];
      const M=round(v.facets*(floe?.5:1.5)*sqrt(b.k)),ms=random(b.id+900);
      const sx=sat(abs(xs-b.x)/500);
      return {b,a,floe,lx:sx*(xs>b.x?.8:-.8),lz:mix(-.2,.62,sat(sx*1.4)),tip:mesh(tip,M,h*.8,.4,ms),sub:mesh(sub,M*2.5,a*(floe?.5:1.2),.2,ms),
        haze:floe?0:(1-b.k)*.25,glow:[b.x+drift*.3,y0+Dp*.35,max(AR,AL)*2.3]};
    });
    for(const q of geo)draw(q.tip,norm(q.lx,-.38,q.lz),d=>blend(tone(q.floe?.56+.44*sat(d):.46+.54*sat(d)),sky(.92),q.haze));
    water();fill(vertical(yw-6,H,...[0,1,2,3,4,5,6,7,8].map(j=>[j/8,sea(j/8)])));
    const beam=(x,w,L,sl,col,a)=>{for(const f of [1,.62,.3])poly([[x-w*f,wl(x-w*f)+1.5],[x+w*f,wl(x+w*f)+1.5],[x+sl*L+w*f*(1+L/1600),yw+L],[x+sl*L-w*f*(1+L/1600),yw+L]],vertical(yw,yw+L,alpha(col,a),alpha(col,0)))};
    const rays=(n,k,o)=>{const rr=random(k);for(let i=0;i<n;i++){const x=xs+(rr()*2-1)*1150;beam(x,8+rr()*40,D0*(.45+rr()*.6),(x-xs)/1600,c[4],(.035+.03*rr())*(.4+.6*clear)*o)}};
    rays(16,97,1);
    for(const q of geo)if(q.floe)beam(q.b.x,q.a,q.a*6,(q.b.x-xs)/1600,c[0],.09);
    const [gx,gy,gr]=geo.find(q=>q.b.k===1).glow;water();fill(radial(gx,gy,gr,alpha(c[3],.1+.16*clear),[.4,alpha(c[3],.05+.08*clear)],alpha(c[3],0)));
    for(const q of geo)draw(q.sub,norm(q.lx*.35,-1,.5),d=>tone((q.floe?.4:.31)+.52*sat(d*1.1+.18)),q.haze,1);
    rays(7,98,.6);
    const sp=random(131);
    for(let i=0;i<260;i++){const t=sp()**.8,x=sp()*W;circle(x,wl(x)+4+t*D0,1+sp()**5*2.2,alpha(c[4],(.08+.25*sp())*(1-t*.7)))}
    water(yw+50);fill(vertical(yw-6,yw+50,alpha(c[4],.3),alpha(c[4],0)));
    C.beginPath();for(let x=-10;x<=W+10;x+=8)x<0?C.moveTo(x,wl(x)):C.lineTo(x,wl(x));line(c[4],2.4,.75);
    fogBank(xs,yw,420,12,c[4],.7);
  }
