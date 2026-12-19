  function comet(){
    const m=sign(),h=m*(v.angle+pick(-10,10))*rad,ux=sin(h),uy=-cos(h),side=m*(R()<.7?1:-1),nx=-uy*side,ny=ux*side,L=v.length*19;
    const K=v.curve*.0075*pick(.8,1.2),off=pick(.07,.15),sp=pick(.2,.27),dust=v.dust/100,ion=v.ion/100,iw=.6+.7*ion;
    const centre=a=>a*off+K*a*a/1000,width=a=>9+a*sp,kink=a=>wob*sin(a*.005+wph)*a*a*.000014,co=centre(L*.45)*.5;
    const hx=min(W-170,max(170,W/2+pick(-220,220)-ux*L*.35-nx*co)),hy=min(790,max(260,H*.42+pick(-60,60)-uy*L*.35-ny*co));
    const sx=hx+ux*(H-hy)/uy,sd=pick(0,99),si=pick(0,99),wob=pick(-1,1),wph=pick(0,T),ph=pick(0,T);
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,cl=p.map(rgb),out=[0,0,0],tmp=[0,0,0];
    const put=(c,k)=>{for(let i=0;i<3;i++)out[i]+=dark?(255-out[i])*k*c[i]/255:(c[i]-out[i])*k};
    field((x,y)=>{
      const base=rgbRamp[round(512*sat(.015+.25*(y/H)**2.2+.018*noise(x*.003,y*.004)))];
      out[0]=base[0];out[1]=base[1];out[2]=base[2];
      put(cl[3],.55*exp((y-H)/300-((x-sx)/760)**2));
      const X=x-hx,Y=y-hy,a=X*ux+Y*uy,b=X*nx+Y*ny;
      if(a>-80){
        const aa=max(a,0),u=aa/L,behind=a<0?exp(-a*a/484):1;
        if(u<1){
          const w=width(aa),q=(b-centre(aa))/w;
          if(q>-3.2&&q<4.5){
            const env=(1-u)**1.5/(1+aa*.0016)*behind;
            const str=1+.5*noise(q*6.5+sd,u*2.6)*sat(w/70-.2)+.3*noise(q*15+sd,u*1.3)*sat(w/160-.4);
            const d=dust*2.4*env*exp(-q*q*(q<0?1.6:.55))*str,t=exp(-aa/190);
            for(let i=0;i<3;i++)tmp[i]=mix(cl[3][i],cl[4][i],t);
            put(tmp,1-exp(-d));
          }
        }
        if(u<1.1){
          const wi=(3.5+aa*.03)*iw,qi=(b+kink(aa))/wi;
          if(qi>-8&&qi<8){
            const env=(1.1-u)**1.3*behind,ray=.5+.7*noise(qi*2.3+si,u*1.7);
            put(cl[2],(1-exp(-ion*env*(1.3*exp(-qi*qi*.8)*ray+.22*exp(-qi*qi*.1))))*.85);
          }
        }
      }
      return out;
    });
    starField(950,H,1,false,true);
    C.save();C.globalCompositeOperation=dark?'screen':'multiply';
    const r=random(651),rr=(a,b)=>mix(a,b,r()),at=(a,o)=>[hx+ux*a+nx*o,hy+uy*a+ny*o];
    for(let i=0,n=round(50+dust*200);i<n;i++){
      const q=(r()+r()+r()-1.5)*1.6+.3,end=rr(.5,1),pts=[];
      for(let j=0;j<=36;j++){const a=L*end*(j/36)**1.25;pts.push(at(a,centre(a)+q*width(a)))}
      const A=dust*r()*.15*exp(-q*q*(q<0?1.3:.45)),col=r()<.7?p[3]:blend(p[3],p[4],.5);
      path(pts);line(linear(hx,hy,hx+ux*L*end,hy+uy*L*end,alpha(col,0),[.06,alpha(col,A)],[.35,alpha(col,A*.6)],alpha(col,0)),rr(1.4,3.6));
    }
    for(let i=0,n=round(6+ion*16);i<n;i++){
      const o=(r()+r()-1)*1.5,len=L*rr(.45,1.1),pts=[];
      for(let j=0;j<=30;j++){const a=len*j/30;pts.push(at(a,o*(3.5+a*.03)*iw-kink(a)))}
      const A=ion*rr(.1,.32)*exp(-o*o*.4),col=blend(p[2],p[4],.25+.3*r());
      path(pts);line(linear(hx,hy,hx+ux*len,hy+uy*len,alpha(col,0),[.03,alpha(col,A)],[.4,alpha(col,A*.5)],alpha(col,0)),rr(1.4,2.8));
    }
    C.restore();
    halo(hx,hy,340,blend(p[2],p[4],.4),.3);halo(hx,hy,120,p[4],.55);halo(hx,hy,42,p[4],.95);circle(hx,hy,7,p[4]);
    if(v.land){
      const dk=dark?blend(p[0],'#000000',.25):blend(p[4],p[0],.2),f=x=>H-78+26*sin(x*.0031+ph*2)+44*fbm(x*.003,ph+7,5);
      terrain(x=>H-150+34*sin(x*.0019+ph)+70*fbm(x*.0022,ph,5),dark?blend(p[0],p[1],.55):blend(p[3],p[0],.45),3);
      for(let i=0,x=-30;x<W+30;i++){
        const z=noise(x*.004,ph)+.15,t=(26+70*sat(z+.2))*rr(.6,1.1);
        if(z>0)pine(x,f(x)+t*.13+3,t,dk,i);
        x+=z>0?rr(4,13):rr(15,50);
      }
      terrain(f,dk,3);
    }
  }
