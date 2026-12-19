  function blackhole(){
    const rh=v.size,e=v.tilt*rad,se=sin(e),ce=cos(e),te=se/ce,rs=rh/2.6,rin=3*rs,rout=rin*mix(2,6.5,v.disk/100);
    const x0=pick(600,1320),y0=pick(450,630),roll=pick(-.33,.33),cr=cos(roll),sr=sin(roll);
    const k=2.2*rs,K=(1.75*rh)**2,side=sign(),beam=v.beaming*.0066,sw=v.swirl/100,spin=pick(0,T),px=1/s;
    const lam=[64,28,12,5.5],ba=pick(.35,1.2)*sign(),bn=[-sin(ba),cos(ba)],rn=[bn[0]*cr+bn[1]*sr,bn[0]*sr-bn[1]*cr],boff=sign()*pick(.4,1.8)*rh,wr=max(1.7,rh*.011),wp=max(wr,px*.9);
    let A=0,occ=0,sh=0;
    const hole=rgb(rgb(p[0]).reduce((a,b)=>a+b)>430?p[4]:blend(p[0],'#000000',.6)),out=[0,0,0];
    function emit(X,D,J){
      const r=sqrt(X*X+D*D);
      if(r<rin*.9||r>rout){A=0;return 0}
      const c=max(1,sqrt(X*X+D*D*J*J)/r),x=r/rin,x3=x*sqrt(x),edge=smooth(sat((r-rin*.9)/max(rin*.22,c*px*1.5))),fade=smooth(sat((rout-r)/(rout*.45)));
      const ang=spin+sw*3.2/x3,ca=cos(ang),sa=sin(ang),Xs=(X*ca-D*sa)/rin,Ds=(X*sa+D*ca)/rin;
      const q=noise(Xs*.8+40,Ds*.8),clump=noise(Xs*2.2,Ds*2.2+9);
      let lanes=0,f=r+q*rin*.12,am=1;
      for(let i=0;i<4;i++,am*=.75){const l=lam[i]*rh/138,g=sat(l*s/c/1.6-1);if(g<=0)break;lanes+=(.75-2.2*abs(noise(f/l,i*17.3)))*g*am}
      const dens=sat(.7+sw*(.5*lanes+.6*clump)),dop=max(.15,1+side*beam*X/r*ce/sqrt(x));
      A=sat(dens*2.2)*edge*fade;
      return edge*fade/x3*(1.3-.55/sqrt(x))*dop*dop*dop*(.15+dens)*3;
    }
    const tone=I=>1-exp(-I);
    function look(u,w){
      const p2=u*u+w*w,rho=sqrt(p2);
      let val=0;occ=0;sh=rho<rh+px?1:0;
      if(rho>rh-px){
        val=.03+.12*exp(-(rho-rh)/(1.2*rh))+.07*exp(-abs(w)/(rh*.5)-abs(u)/rout)*(1+side*beam*u/rout);
        if(v.stars){
          const l=1-K/p2,bx=u*l,by=w*l,d=(bx*rn[0]+by*rn[1]-boff)/(rh*2.4),band=exp(-d*d);
          if(band>.02)val+=.15*band*sat(.35+fbm(bx*.003+7,by*.003,3)*1.8);
        }
        const m=w<0?(rh+(rho-rh)*1.8)/rho:1,U=u*m,V=w*m,q2=p2*m*m,L=V/(te+k*V/q2);
        if(L>0){
          const X=U*(1-k*(L+sqrt(L*L+q2))/2/q2),D=L/ce,rr=rho*m,I=emit(X,D,(te*q2+2*k*rr)/(ce*(te*rr+k)**2)*m*m);
          val=val*(1-A)+tone(I)*A;occ=A;
        }
        sh=1-sat((rho-rh)*s+.5);val*=1-sh;
        if(rho<rh*1.6)val+=(.75*exp(-(((rho-rh*1.012)/wp)**2))*wr/wp+.2*exp(-max(0,rho-rh)/(rh*.06)))*(1+side*beam*.6*u/rho)*sat((rho-rh)*s+.5);
      }
      if(w<0){const z=w/te,I=emit(u*(1-k*(z+sqrt(z*z+p2))/2/p2),w/se,1/se);val=val*(1-A)+tone(I)*A;occ=occ+(1-occ)*A;sh*=1-A}
      return val;
    }
    field((x,y)=>{
      const dx=x-x0,dy=y-y0,t=look(dx*cr+dy*sr,dx*sr-dy*cr);if(sh<=0)return t;
      const c=rgbRamp[round(512*sat(t))];for(let i=0;i<3;i++)out[i]=mix(c[i],hole[i],sh);return out;
    });
    if(v.stars){
      const r=random(482);
      for(let i=0;i<5600;i++){
        const mw=i%2,g=boff+(r()+r()+r()-1.5)*1.6*rh,t=r()*2800-1400;
        const bx=mw?bn[0]*g-bn[1]*t:r()*2500-1250+960-x0,by=mw?bn[1]*g+bn[0]*t:r()*1600-800+540-y0;
        const b=hypot(bx,by),kz=r(),z=r(),rad0=mw?.42+.6*kz**5:.5+1.8*kz**7+(kz>.993?1.2:0),col=z<.24?p[3]:p[4];
        for(const sgn of [1,-1]){
          const th=(b+sgn*sqrt(b*b+4*K))/2,f=th/b,X=bx*f,Y=by*f,at=abs(th);
          if(at<rh*1.04)continue;
          const tang=min(2.2,abs(f)),radl=1/(1+K/(th*th)),mag=min(1,tang*radl*1.5);
          look(X*cr+Y*sr,X*sr-Y*cr);
          const op=(.3+.65*z)*(1-occ)*mag;
          if(op<.02)continue;
          if(tang<1.5)star(x0+X,y0+Y,rad0*sqrt(mag),col,false,op);
          else{C.globalAlpha=op;oval(x0+X,y0+Y,rad0*tang,rad0*max(.55,radl),Math.atan2(Y,X)+P/2,col);C.globalAlpha=1}
        }
      }
      C.globalAlpha=1;
    }
  }
