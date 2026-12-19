  function cubes(){
    const w=v.size,df=min(1,w/100),r=w*.5,d=w*.255,q=.51,sh=+(v.sides??1),pl=(v.play||0)*.01,dk=(v.decay||0)*.01;
    const lights=random(445),pr=random(446),dr=random(447),L=(a,b,t)=>a*(1-t)+b*t,lit=c=>round(32*sat(.5-.7071*c))/32;
    // Footprints as screen offsets of their corners, clockwise from the leftmost; rows run from back to front.
    let dy=d,dx=w,sq=[[-r,0],[0,-d],[r,0],[0,d]],row=j=>[j*d,.5*(j&1),sq];
    if(sh==2){const R=w*.53,a=R*.866*q,hx=[[-R,0],[-R/2,-a],[R/2,-a],[R,0],[R/2,a],[-R/2,a]];dy=a;dx=3*R;row=j=>[j*a,.5*(j&1),hx]}
    if(!sh){const A=w*1.1,e=A*.866*q,dn=[[-A/2,-e/3],[A/2,-e/3],[0,e*2/3]],up=[[-A/2,e/3],[0,-e*2/3],[A/2,e/3]];dy=e/2;dx=A;
      row=j=>{const k=j>>1;return j&1?[k*e+e*2/3,.5*(k&1),up]:[k*e+e/3,.5+.5*(k&1),dn]}}
    const face=(pts,c)=>{poly(pts,c);line(v.edge?p[0]:c,v.edge?1.77:1.1/s,.92)};
    const lead=Q=>{let k=0;Q.forEach((e,m)=>{if(e[0]<Q[k][0])k=m});return Q.slice(k).concat(Q.slice(0,k))};
    const cut=(Q,nx,ny,c,g)=>{const o=[];Q.forEach((A,i)=>{const B=Q[(i+1)%Q.length],a=g*(A[0]*nx+A[1]*ny-c),b=g*(B[0]*nx+B[1]*ny-c);
      if(a<=0)o.push(A);if(a*b<0)o.push([A[0]+(B[0]-A[0])*a/(a-b),A[1]+(B[1]-A[1])*a/(a-b)])});return lead(o)};
    const inside=(Q,pt)=>Q.every((A,m)=>{const B=Q[(m+1)%Q.length];return (B[0]-A[0])*(pt[1]-A[1])>(B[1]-A[1])*(pt[0]-A[0])});
    // A prism from height lo to h on footprint Q; each visible side face is shaded by its own orientation.
    const prism=(x,y,Q,h,lo,fc,top,acc)=>{
      const u=y-h,b=y-lo,n=Q.length,fs=[];let k=0;
      for(let m=1;m<n;m++)if(Q[m][0]>Q[k][0])k=m;
      for(let m=n;m>k;m--){
        const A0=Q[m-1],B0=Q[m%n],ex=B0[0]-A0[0],ey=(B0[1]-A0[1])/q,[A,F]=A0[1]>B0[1]?[B0,A0]:[A0,B0];
        if(ex>=0)continue;
        const l=lit(ey/hypot(ex,ey));
        face([[x+A[0],u+A[1]],[x+F[0],u+F[1]],[x+F[0],b+F[1]],[x+A[0],b+A[1]]],fc(l));fs.push([A,F,l]);
      }
      if(acc){const t=[0];for(let m=n-1;m>=k;m--)t.push(m);const c=t.map(m=>[x+Q[m][0],u+Q[m][1]]);poly(c.concat(c.slice().reverse().map(e=>[e[0],e[1]+5])),p[3])}
      face(Q.map(e=>[x+e[0],u+e[1]]),top);
      return fs;
    };
    const jobs=[],grid=new Map();
    for(let j=-4;j<=(H+v.rise+150)/dy;j++){
      const [y,o,tp]=row(j),back=min(...tp.map(e=>e[1])),n=tp.length;
      for(let i=-2;i<=W/dx+1;i++){
        const x=(i+o)*dx,t=(.5+.52*fbm(x*.0033,y*.0032,3));
        const z=sat(mix(t, .12+R()**2*.96,v.rough*.01));
        const h=z*v.rise+20,u=y-h;
        if(u+back>H)continue;
        const accent=lights()*100<v.lights;
        let col=accent?shade(.92):shade(.235+.45*z),fc=l=>vertical(u,y,shade(L(.05+.14*z,.16+.26*z,l)),shade(L(0,.06+.14*z,l)));
        let fp=tp,pcs,g,sv=0,bc,nb=0,fs1,gp=0;
        if(pl){
          const a=pr(),b=pr(),c=pr(),e=pr(),k=pr();
          if(a<pl*1.4){
            // Random play: a smaller footprint, turned and pushed off centre, still inside its own tile.
            const f=1-pl*(.05+.42*b**1.5),m=(1-f)/2,th=(k-.5)*1.8*m/f*[.577,1,1.732][sh],cs=cos(th),sn=sin(th),V=tp[floor(e*n)];
            fp=lead(tp.map(([X,Y])=>[(X*cs-Y/q*sn)*f+m*c*V[0],(X*sn+Y/q*cs)*q*f+m*c*V[1]]));
            gp=1;
          }
        }
        pcs=[[fp,h]];
        const d0=dk&&dr(),d1=dk&&dr(),crs=w*.07,fl=h*.08+3;
        if(dk&&d0<dk*1.5){
          // Crumbling: weathered colours, and the top broken off in slabs cut along the footprint's edges, stepping down to one side.
          g=random(1e4+floor(d1*1e6));sv=dk*(.3+.7*g());nb=floor(g()*sv*3.2*df+df);
          const ag=sv*g()*.05;bc=accent?shade(.8):shade(.21+.42*z-ag);
          if(!accent)col=shade(.235+.45*z-ag);
          fc=l=>vertical(u,y,shade(L(.05+.14*z,.16+.26*z,l)-ag),shade(L(0,.06+.14*z,l)-ag/2));
          fs1=(l,k,e)=>shade(L(L(.05+.14*z,.16+.26*z,l)-ag,L(0,.06+.14*z,l)-ag/2,(e-u)/(y-u))-k);
          const slab=(m,f,dh,an,top)=>{
            const A=fp[m%n],B=fp[(m+1)%n],ex=B[0]-A[0],ey=(B[1]-A[1])/q,l=hypot(ex,ey),cs=cos(an),sn=sin(an);
            const nx=(ey*cs+ex*sn)/l,ny=(ey*sn-ex*cs)/l/q,pj=fp.map(e=>e[0]*nx+e[1]*ny),hi=max(...pj),c=hi-f*(hi-min(...pj));
            pcs=pcs.flatMap(([Q,hh])=>{if(top&&hh<h)return [[Q,hh]];const a=cut(Q,nx,ny,c,1),b=cut(Q,nx,ny,c,-1),o=[];
              if(a.length>2)o.push([a,hh]);if(b.length>2)o.push([b,max(fl,hh-dh)]);return ny>0?o:o.reverse()});
          };
          if(g()<(.05+sv*.8)*min(1,.3+df*.7)){
            const e0=floor(g()*n),K=1+floor(g()*(.3+sv*1.8)*df),tot=h*sv*(.4+.6*g());
            for(let k=0,f=.4+.35*g();k<K;k++,f*=.35+.3*g())slab(e0,f,max(crs*2,tot/K*(.6+.8*g())),(g()-.5)*.5);
            if(g()<sv*df)slab(e0+n-1+2*floor(g()*2),.25+.3*g(),max(crs,tot*(.2+.4*g())),(g()-.5)*.3,1);
          }
        }
        grid.set(j*4096+i,fp==tp?min(...pcs.map(e=>e[1])):0);
        jobs.push([j,x,y,h,()=>{
        if(gp)poly(tp.map(e=>[x+e[0],y+e[1]]),shade(.04));
        for(const [Q,hh] of pcs){
          const bt=hh<h,fs=prism(x,y,Q,hh,0,fc,bt?bc:col,accent&&!bt);
          if(!sv)continue;
          for(const [A,F,l] of fs){
            const ex=F[0]-A[0],fy=F[1]-A[1],ln=hypot(ex,fy/q),nx=(ex>0?fy/q:-fy/q)/ln,ny=-abs(ex)/ln,ut=y-hh;
            const at=(t,k)=>[A[0]+ex*t+nx*k,A[1]+fy*t+ny*k*q],S=(e,v)=>[x+e[0],v+e[1]],M=at(.5,0);
            const edge=fp.some((B,m)=>{const D=fp[(m+1)%n];return abs((M[0]-B[0])*(D[1]-B[1])-(M[1]-B[1])*(D[0]-B[0]))<hypot(D[0]-B[0],D[1]-B[1])});
            // Grime streaks running down from the top.
            if(!bt)for(let k=floor(g()*sv*2.5*df);k-->0;){
              const s0=g()*.85,e=hh*(.25+.6*g()),P0=at(s0,0),P1=at(s0+.06+.14*g(),0);
              poly([S(P0,ut),S(P1,ut),S(P1,ut+e),S(P0,ut+e)],vertical(ut+min(P0[1],P1[1]),ut+max(P0[1],P1[1])+e,alpha(p[0],.18+.2*sv),alpha(p[0],0)));
            }
            // A missing block along the top edge: a box-shaped notch, sometimes stepped twice.
            if(nb>0&&g()<sv*(edge&&!bt?.4:.9)){
              nb--;
              let top=hh,wd=min(.5,(.15+.2*g())*w/ln),s0=.06+g()*(.88-wd),dh=min(top-fl,crs*(1.5+2.5*g()));
              let dd=min(.6*max(...Q.map(e=>(e[0]-A[0])*nx+(e[1]-A[1])/q*ny)),w*(.08+.17*g()));
              for(let st=0;st<2&&dh>2&&dd>3;st++){
                const P0=at(s0,0),P1=at(s0+wd,0),B0=at(s0,dd),B1=at(s0+wd,dd),u0=y-top,u1=u0+dh;
                face([S(P0,u0),S(B0,u0),S(B0,u1),S(P0,u1)],fs1(lit(ex/ln),.03,u0+dh/2));
                face([S(B0,u0),S(B1,u0),S(B1,u1),S(B0,u1)],fs1(l,.08,u0+dh/2));
                face([S(P0,u1),S(P1,u1),S(B1,u1),S(B0,u1)],bc);
                if(g()>.5)break;
                top-=dh;s0+=wd*.4*g();wd*=.5;dd*=.55;dh=min(top-fl,crs*(1+g()));
              }
            }
            // A crack running down the face.
            if(g()<sv*.6*df*df){
              let t=.2+.6*g();const e=min(hh*.7,(.2+.4*g())*h);C.beginPath();
              for(let m=0;m<=6;m++){t+=m?(g()-.5)*9/ln:0;C.lineTo(x+A[0]+ex*t,ut+A[1]+fy*t+e*m/6)}
              line(alpha(p[0],.75),2.6);
            }
          }
          // Rubble on the broken ledges.
          if(bt)for(let k=floor(g()*sv*5*df);k-->0;){
            const i=1+floor(g()*(Q.length-2)),a=g(),b=g(),c=a+b>1?[1-a,1-b]:[a,b],sz=w*(.03+.06*g()),th=g()*T;
            const ce=[0,1].map(m=>Q[0][m]+(Q[i][m]-Q[0][m])*c[0]+(Q[i+1][m]-Q[0][m])*c[1]);
            const bx=[0,1,2,3].map(m=>[ce[0]+sz*cos(th+m*T/4),ce[1]+sz*sin(th+m*T/4)*q]);
            if(bx.every(pt=>inside(Q,pt)))prism(x,y,lead(bx),hh+sz*(.7+.7*g()),hh,l=>shade(L(.08+.12*z,.2+.3*z,l)),shade(.26+.4*z),0);
          }
        }}]);
      }
    }
    // With crumbling on, skip towers hidden behind the towers sharing their front edges (their solid part is tall enough).
    for(const [j,x,y,h,draw] of jobs){
      if(dk){const tp=row(j)[2],tH=max(...tp.map(e=>e[1]))-min(...tp.map(e=>e[1]));
        if(tp.every((A,m)=>{const B=tp[(m+1)%tp.length],X=x+A[0]+B[0],Y=y+A[1]+B[1];if(Y<=y)return 1;
          for(let jj=j+1;jj<j+3;jj++){const [yy,oo]=row(jj);if(abs(yy-Y)<1)return grid.get(jj*4096+round(X/dx-oo))>=h+tH+w*.06+2}}))continue}
      draw();
    }
  }
