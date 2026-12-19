  function girih(){
    const n=v.points,th=v.angle*rad,q=sqrt(3),alt=R()<.5,x0=pick(560,1360),y0=pick(330,750);
    const role=[[.25,.5,.75,.5,.75,.5,.9],[.06,.25,.5,.75,.75,.5,.9],[.5,.25,.75,.25,.75,.25,.9],[.95,.5,.25,.75,.75,.25,.12],[.25,.75,.5,.5,.5,.75,.94],[.04,.5,.75,.25,.75,.25,.75]][floor(R()*6)],rh=floor(R()*4),rot=(v.tilt+(R()<.5?0:n===8?45:90))*rad,inset=R()<.45;
    const dir=(a,r)=>[r*cos(a*rad),r*sin(a*rad)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
    const reg=(c,m,a0)=>regular(c[0],c[1],.5/sin(P/m),m,a0*rad);
    let A,B,tiles,d;
    if(n===6&&alt){A=[2,0];B=dir(60,2);tiles=[[reg([0,0],6,0),0],...[30,90].map(f=>[reg(dir(f,2/q),3,f),1])]}
    else if(n===6){d=1+q;A=dir(30,d);B=dir(90,d);tiles=[[reg([0,0],6,0),0],...[30,90,150].map(f=>[reg(dir(f,d/2),4,f+45),1]),...[0,60].map(f=>[reg(dir(f,d/q),3,f+60),2])]}
    else if(n===8){d=1+sqrt(2);A=[d,0];B=[0,d];tiles=[[reg([0,0],8,22.5),0],[reg([d/2,d/2],4,0),1]]}
    else if(n===10){d=1/Math.tan(P/10);const r=.5/sin(P/10);A=[d,0];B=dir(72,d);
      tiles=[[reg([0,0],10,18),0],[[dir(54,r),dir(18,r),add(A,dir(126,r)),add(A,dir(90,r)),add(B,dir(342,r)),add(B,dir(306,r))],1,[[5,0],[0,1],[1,5],[2,3],[3,4],[4,2]]]]}
    else if(alt){d=2+q;A=[d,0];B=dir(60,d);tiles=[[reg([0,0],12,15),0],...[30,90].map(f=>[reg(dir(f,d/q),3,f),1])]}
    else{d=3+q;A=[d,0];B=dir(60,d);tiles=[[reg([0,0],12,15),0],...[0,60,120].map(f=>[reg(dir(f,d/2),4,f+45),1]),...[30,90].map(f=>[reg(dir(f,d/q),6,0),2])]}
    const u=v.size*Math.tan(P/n),w=u*v.band*(n>6?.0042:.0034)*min(1,sin(2*th)/.59),b=max(1.7,w*.16),wo=w+2*b,h=wo/2,c0=cos(rot),s0=sin(rot);
    const Lc=h*(1+abs(cos(2*th)))/sin(2*th)+1.5,mg=2.2*u+wo;
    const Rm=max(hypot(x0,y0),hypot(W-x0,y0),hypot(x0,H-y0),hypot(W-x0,H-y0))+mg,N=Math.ceil(Rm/(u*abs(A[0]*B[1]-A[1]*B[0])/max(hypot(...A),hypot(...B))))+1;
    const vs=[],pieces=[],stars=[],tone=random(77),sh=w*.35+2,sx=sh*(c0*.6+s0*.8),sy=sh*(c0*.8-s0*.6);
    for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++)for(const [pts0,kind,cr] of tiles){
      const ox=i*A[0]+j*B[0],oy=i*A[1]+j*B[1],m=pts0.length;let cx=0,cy=0;
      const pts=pts0.map(([x,y])=>{x=(x+ox)*u;y=(y+oy)*u;cx+=x/m;cy+=y/m;return [x,y]});
      const X=x0+c0*cx-s0*cy,Y=y0+s0*cx+c0*cy;if(X<-mg||X>W+mg||Y<-mg||Y>H+mg)continue;
      const M=pts.map((o,k)=>{const e=pts[(k+1)%m];return [(o[0]+e[0])/2,(o[1]+e[1])/2,Math.atan2(e[1]-o[1],e[0]-o[0])]});
      const next=[],to=[];
      for(const [a,c] of cr||pts.map((_,k)=>[(k+m-1)%m,k])){
        const [ax,ay,ea]=M[a],[bx,by,eb]=M[c],dx=cos(ea+th),dy=sin(ea+th),ex=cos(eb+P-th),ey=sin(eb+P-th);
        const den=dx*ey-dy*ex,t=abs(den)<1e-6?0:((bx-ax)*ey-(by-ay)*ex)/den;
        const Xp=t>0?[ax+t*dx,ay+t*dy]:[(ax+bx)/2,(ay+by)/2];
        const l=hypot(Xp[0]-bx,Xp[1]-by)||1;vs.push([M[a],Xp,M[c]]);next[a]=[Xp,c];to[c]=[(Xp[0]-bx)/l,(Xp[1]-by)/l,l];
      }
      const seen=[];
      for(let k=0;k<m;k++){if(seen[k])continue;const poly=[];let e=k;while(!seen[e]){seen[e]=1;poly.push(M[e],next[e][0]);e=next[e][1]}stars.push([poly,kind,tone(),[0,(i+j)&1,j&1,((i-j)%3+3)%3][rh]])}
      for(let k=0;k<m;k++){const [ux,uy,l]=to[k];pieces.push([M[k][0],M[k][1],ux,uy,min(Lc,max(0,l*.9-1.5))])}
    }
    const lum=c=>rgb(c).reduce((a,b)=>a+b),dk=lum(p[0])<lum(p[4]),lo=dk?p[0]:p[4],hi=dk?p[4]:p[0];
    const [bg,c1,c2,c3,k1,k2,tb]=role.map(shade),hl=blend(tb,hi,lum(tb)>lum(blend(lo,hi,.5))?.6:.3);
    rect(radial(x0,y0,1300,blend(bg,hi,.06),blend(bg,lo,.12)));
    C.save();C.translate(x0,y0);C.rotate(rot);
    for(const [poly,kind,z,par] of stars){
      let x=0,y=0,r=0;for(const o of poly){x+=o[0]/poly.length;y+=o[1]/poly.length}for(const o of poly)r=max(r,hypot(o[0]-x,o[1]-y));
      const c=blend([[c1,c2,c3][par],k1,k2][kind],z<.5?lo:hi,abs(z-.5)*.16);path(poly,true);fill(linear(x-sx/sh*r,y-sy/sh*r,x+sx/sh*r,y+sy/sh*r,blend(c,hi,.14),c,blend(c,lo,.2)));
      if(inset&&!kind){const f=.42,g=r*f;path(poly.map(o=>[x+(o[0]-x)*f,y+(o[1]-y)*f]),true);fill(linear(x-sx/sh*g,y-sy/sh*g,x+sx/sh*g,y+sy/sh*g,blend(tb,hi,.2),tb,blend(tb,lo,.25)));line(lo,max(1.5,w*.12))}
    }
    const trace=(dx,dy,e)=>{C.beginPath();for(const [a,X,c] of vs){C.moveTo(a[0]+dx,a[1]+dy);C.lineTo(X[0]+dx,X[1]+dy);C.lineTo(c[0]+dx,c[1]+dy)}};
    const cut=(dx,dy,e)=>{C.beginPath();for(const [x,y,ux,uy,l] of pieces){const d=dx*ux+dy*uy,X=x+dx-d*ux,Y=y+dy-d*uy;C.moveTo(X,Y);C.lineTo(X+ux*(l+e),Y+uy*(l+e))}};
    const band=tr=>{tr(0,0,0);line(lo,wo);tr(0,0,1.5);line(tb,w);tr(-sx*w*.22/sh,-sy*w*.22/sh,1.5);line(hl,w*.4)};
    C.lineJoin='miter';C.miterLimit=6;
    trace(sx,sy);line(lo,wo,.35);band(trace);
    if(v.weave){C.lineCap='butt';cut(sx*.5,sy*.5,0);line(lo,wo,.25);band(cut)}
    C.restore();
    C.globalCompositeOperation='soft-light';halo(x0,y0,1200,hi,.7);C.globalCompositeOperation='source-over';
    C.fillStyle=radial(x0,y0,1500,alpha(lo,0),[.45,alpha(lo,.05)],alpha(lo,dk?.6:.3));C.fillRect(0,0,W,H);
  }
