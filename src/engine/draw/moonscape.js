  function moonscape(){
    const side=sign(),az=side*pick(76,118)*rad,el=v.light*rad,te=Math.tan(el);
    const lx=cos(el)*sin(az),ly=sin(el),lz=cos(el)*cos(az),dX=sin(az),dZ=cos(az);
    const px1=1/s,ek=max(.4,px1/1.3),Y0=H*(1-v.horizon/100),F=1250,F2=F*F,cv=36/921600,dens=v.craters/100,G=H-Y0;
    const hor=x=>Y0+cv*(x-960)*(x-960);
    const pr=v.planet,px=960-side*pick(170,560),py=max(hor(px)-pr*pick(.1,.62),pr+46);
    const kE=.86*ly*(.5*(ly+.12)/ly)**.65,ln=hypot(lx,ly),ldx=lx/ln,ldy=-ly/ln,ca=2*v.phase/100-1,sa=sqrt(1-ca*ca);
    const Lx=sa*ldx,Ly=sa*ldy,Lz=ca,tb=pick(-.45,.45),cb=cos(tb),sb=sin(tb),bands=pick(4,9),spin=R()*40,thick=3+pr*.028;
    const lite=rgb(p[0]).reduce((a,b)=>a+b)>430,pc=p.map(rgb),atm=rgb(blend(p[3],p[4],.35)),night=rgb(lite?blend(p[0],p[2],.4):blend(p[0],p[1],.3)),out=[0,0,0],o2=[0,0,0],o3=[0,0,0],mw=rgb(blend(p[2],p[3],.4));
    const ang=sign()*pick(.15,.5),bx=pick(300,1600),by=pick(120,Y0*.62),ux=cos(ang),uy=sin(ang);
    const put=(a,b,t,o=out)=>{for(let i=0;i<3;i++)o[i]=a[i]+(b[i]-a[i])*t;return o};
    const vivid=rgbRamp.map(c=>{const l=(c[0]+c[1]+c[2])/3;return c.map(v=>min(255,max(0,l+(v-l)*1.6)))});
    const hills=[[px+pick(-.7,.7)*pr,pick(18,44),pick(220,480)],[pick(0,W),pick(12,34),pick(200,460)],[pick(0,W),pick(8,24),pick(150,360)]];
    const MT=new Float32Array(W+3),MS=new Float32Array(W+3);
    for(let i=0;i<W+3;i++){
      let m=0,g=0;for(const h of hills){const z=(i-h[0])/h[2],e=h[1]*exp(-z*z);m+=e;g-=2*z*e/h[2]}
      const f=1+.22*fbm(i/70,7.7,3),z=max(0,m*f-2.5);MT[i]=z*z/(z+3);MS[i]=z>0?g*f*z*(z+6)/((z+3)*(z+3)):0;
    }
    const mtAt=x=>{const i=min(W+1,max(0,floor(x))),f=x-i;return MT[i]+(MT[i+1]-MT[i])*f};
    const RL=Float32Array.from({length:1025},(_,i)=>{const q=(i/64)**(1+1.4*ly);return q*2.6/(q+1.6)}),tone=Float32Array.from({length:1024},(_,i)=>{const t=.02+.92*(i/1023)**.75;return lite?1-t:t});
    function hill(x,y,m,up){
      const i=min(W+1,max(0,round(x))),k=up/(m+.01),sl=MS[i]*2.5,ny=.3+.7*k,nz=1-.6*k,l=sqrt(sl*sl+ny*ny+nz*nz);
      const d=max(0,(-sl*lx+ny*ly-nz*lz)/l)*(1+.25*fbm(x/30,y/8,3));
      return tone[min(1023,d/(d+.07)*1023|0)];
    }
    const rr=random(57),CT=new Float32Array(122880),LM=new Float64Array(25);
    for(let l=0;l<5;l++){
      const c=7*.4**l;
      for(let i=l*24576;i<(l+1)*24576;i+=6){
        const a=rr(),b=rr(),q=rr(),d=rr(),on=rr()<dens,r=c*(.06+.16*q*q),D=.08+.24*d*d,lim=min(2.2,max(1.75,1.25+.22*D/te));
        CT[i]=a*c;CT[i+1]=b*c;CT[i+2]=on?r:0;CT[i+3]=D;CT[i+4]=lim*lim*r*r;CT[i+5]=lim;
      }
      LM.set([c,1/c,rr()*64,rr()*64,.22*c],l*5);
    }
    const hero=[[.42,.62,560,900,.13],[.17,.27,260,470,.2],[.05,.09,520,860,.15],[.03,.07,300,700,.15],[.08,.14,200,420,.18]].map((q,i)=>{
      const dy=G*pick(q[0],q[1]),x=i==1?960-side*pick(-120,560):i>2?pick(0,W):960+side*pick(80,520);
      const r=pick(q[2],q[3])/2/dy,lim=min(3,1.4+.22*q[4]/te);
      return [(x-960)/dy,F/dy,r,q[4],lim,lim*lim*r*r,i%2?0:q[4]*.6];
    });
    const A=new Float64Array(5),rk=random(91),pa=rk()*T,PK=Float64Array.from([0,0,1,.1*cos(pa),.1*sin(pa),.5+.3*rk(),.09*cos(pa+2.4),.09*sin(pa+2.4),.4+.3*rk()]);
    function cr(qx,qz,d2,r,D,n,vis,lim,pk){
      const ir=1/r,ae=A[4]*ir,d=sqrt(d2)+1e-9,u=d*ir,w=ae*1.6+.03,Hr=.22*D,K=D+Hr,ui=u<1?u:1,uo=u>1?u:1,u2=ui*ui,io=1/uo,fo=(uo-1)/(lim-1),f2=1-fo*fo,io3=io*io*io*f2*f2;
      let gi=n==2?2*K*ui:4*K*u2*ui,hp=u<1?(n==2?K*u2:K*u2*u2)-D:Hr*io3;
      if(pk&&u<.6)for(let j=0;j<9;j+=3){const ox=qx*ir-PK[j],oz=qz*ir-PK[j+1],e=pk*PK[j+2]*exp(-(ox*ox+oz*oz)/.006);hp+=e;A[0]-=vis*e*ox/.003;A[1]-=vis*e*oz/.003}
      const s=(u-1)/w+.5,go=-3*Hr*io3*io,g=s<=0?gi:s>=1?go:mix(gi,go,s*s*(3-2*s)),k=vis*g/d;
      A[0]+=k*qx;A[1]+=k*qz;
      const qd=qx*dX+qz*dZ;let m=-1;
      if(u<1)m=Hr-hp-(sqrt(qd*qd-d2+r*r)-qd)*ir*te;
      else if(qd<0){const disc=qd*qd-d2+r*r;if(disc>0)m=Hr-hp+(qd+sqrt(disc))*ir*te;else{const c=sqrt(d2-qd*qd)*ir,z=(c-1)/(lim-1),y=1-z*z;m=Hr*y*y/(c*c*c)-hp+qd*ir*te}}
      if(pk&&u<1)for(let j=0;j<9;j+=3){const ox=qx*ir-PK[j],oz=qz*ir-PK[j+1],tq=-(ox*dX+oz*dZ),c2=ox*ox+oz*oz-tq*tq;if(tq>0&&c2<.04)m=max(m,pk*PK[j+2]*exp(-c2/.006)-D-hp-tq*te)}
      if(D>.27)A[3]+=vis*(D-.27)*3*exp(-8*(u-1.1)**2);else if(n>2)A[3]+=vis*.2*f2*f2*io;
      if(m>0)A[2]=min(A[2],1-vis*min(1,(lim-u)*2)*min(1,m/(te*ae*2.4+.012)));
    }
    const NT=new Float32Array(4096),nr=random(23);for(let i=0;i<4096;i++)NT[i]=nr()*2-1;
    const oct=Float64Array.from([[.035,0,.16],[.15,.032,.12],[.9,.028,.07]].flatMap(([f,a,b],o)=>[1/f,f,a,cos(o*1.3+.4),sin(o*1.3+.4),o*31.7,b]));
    function ground(x,y,dy){
      const Z=F/dy,X=(x-960)/dy,xx=x-960,aa=1.3*F/(dy*dy),ia=1/aa;let hx=0,hz=0,al=0;
      for(let o=0;o<21;o+=7){
        const f=oct[o+1],w=min(1,(oct[o]*ia-5)/8),c=oct[o+3],sn=oct[o+4];if(w<=0)break;
        const nx=(X*c-Z*sn)*f+oct[o+5],ny=(X*sn+Z*c)*f,i=floor(nx),j=floor(ny),fx=nx-i,fy=ny-j,a=fx*fx*(3-2*fx),b=fy*fy*(3-2*fy);
        const i0=i&63,i1=(i+1)&63,j0=(j&63)<<6,j1=((j+1)&63)<<6,n0=NT[i0|j0],e=NT[i1|j0]-n0,g=NT[i0|j1]-n0,h=NT[i1|j1]-n0-e-g;
        const gx=6*fx*(1-fx)*(e+h*b),gy=6*fy*(1-fy)*(g+h*a),s=oct[o+2]*w;
        hx+=s*(gx*c+gy*sn);hz+=s*(gy*c-gx*sn);al+=oct[o+6]*(n0+e*a+g*b+h*a*b)*w;
      }
      A[0]=hx;A[1]=hz;A[2]=1;A[3]=al;A[4]=aa*ek;
      for(let i=0;i<5;i++){const c=hero[i],qx=X-c[0],qz=Z-c[1],d2=qx*qx+qz*qz;if(d2<c[5])cr(qx,qz,d2,c[2],c[3],4,sat((c[2]*ia-1.5)/3),c[4],c[6])}
      for(let o=0;o<25;o+=5){
        const vis=min(1,(LM[o+4]*ia-2)/2.5);if(vis<=0)break;
        const c=LM[o],gx=X*LM[o+1]+LM[o+2],gz=Z*LM[o+1]+LM[o+3],i0=floor(gx-.5),k0=floor(gz-.5),L=o/5*24576;
        for(let b=0;b<2;b++){
          const k=k0+b,row=(k&63)<<6,fz=(gz-k)*c;
          for(let a=0;a<2;a++){
            const i=i0+a,e=L+(row|(i&63))*6,r=CT[e+2];if(!r)continue;
            const qx=(gx-i)*c-CT[e],qz=fz-CT[e+1],d2=qx*qx+qz*qz;
            if(d2<CT[e+4])cr(qx,qz,d2,r,CT[e+3],2,vis,CT[e+5],0);
          }
        }
      }
      hx=A[0];hz=A[1];
      const il=1/sqrt(hx*hx+hz*hz+1),rq=min(1023,max(0,(ly-hx*lx-hz*lz)*il)/ly*64),ri=rq|0,rel=RL[ri]+(RL[ri+1]-RL[ri])*(rq-ri),mu=dy/sqrt(xx*xx+dy*dy+F2)+.015;
      const B=kE/(ly+.35*mu+.05)*rel*A[2]*(1+A[3])+.025+.05*max(0,(.3+hx*dX+hz*dZ)*il);
      return tone[B<1?B*1023|0:1023];
    }
    function sky(x,y){
      const u=(x-px)/pr,w=(y-py)/pr,q2=u*u+w*w;
      if(q2<1){
        const nz=sqrt(1-q2),lam=u*Lx+w*Ly+nz*Lz,a=u*cb+w*sb,b=w*cb-u*sb,lon=Math.asin(sat(abs(a)/sqrt(1.0001-b*b)))*(a<0?-1:1);
        const n1=fbm(lon*1.8+spin,b*4.5,4),band=sin(b*bands*P+n1*3.4),cl=smooth(sat(.4+band*.5+fbm(lon*3.4+spin,b*12,3)*1.25));
        const tex=mix(mix(.36+.12*n1,.95,cl),.66,smooth(sat((abs(b)-.78)*4.5))),day=sat(lam*1.7+.1),limb=(1-nz)**2.5*sat(lam+.3);
        put(night,vivid[round(512*sat(tex))],mix(.03*nz*cl,1,day**.8*(.5+.5*sat(lam*1.5))));
        return put(out,atm,limb*.55);
      }
      let base=pc[0];
      if(v.stars){
        const d=(x-bx)*uy-(y-by)*ux;
        if(abs(d)<360){const t=(x-bx)*ux+(y-by)*uy,n=noise(t/210+3,d/90),e=d+45*n,g=exp(-d*d/26000)*(.6+.55*n)*(1-.6*exp(-e*e/1400))*.2;base=put(pc[0],mw,sat(g),o3)}
      }
      const q=sqrt(q2),dd=(q-1)*pr;if(dd>pr*.9)return base;
      const lit=sat((u*Lx+w*Ly)/q+.35),glow=exp(-dd/thick)*(.9*lit**1.5+.12*sat(.3-ca))+.12*exp(-dd/(pr*.22))*lit;
      return put(base,atm,sat(glow));
    }
    field((x,y)=>{
      const e=hor(x),m=mtAt(x),d=y-e+m,h=px1*.5;
      if(d<=-h)return sky(x,y);
      const g=y>e-h?ground(x,y,max(.01,y-e)):0,k=m>0&&y<e+h?hill(x,y,m,max(0,e-y)):g,t=y>=e+h?g:y<=e-h?k:mix(k,g,(y-e)/px1+.5);
      return d>=h?t:put(sky(x,y),rgbRamp[round(512*sat(t))],d/px1+.5,o2);
    });
    if(v.stars){
      const r=random(482);
      for(let i=0;i<3400;i++){
        const band=i<1400,t=(r()*2-1)*1250,o=(r()+r()+r()-1.5)*190,k=r(),z=r();
        const x=band?bx+ux*t-uy*o:r()*W,y=band?by+uy*t+ux*o:r()*Y0;
        if(y>hor(x)-mtAt(x)-6||hypot(x-px,y-py)<pr+thick*3)continue;
        star(x,y,band?.42+.9*k**6:.5+1.9*k**8,z<.24?p[3]:p[4],k>.996&&!band,band?.25+.5*z:.35+.65*z);
      }
    }
  }
