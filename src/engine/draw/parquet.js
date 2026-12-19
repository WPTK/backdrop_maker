  function parquet(){
    const L=v.size,w=L*v.ratio*.01,an=v.angle*rad,ca=cos(an),sa=sin(an),q=Math.SQRT1_2,cw=L*q,pitch=w/q;
    const gs=pow(L/300,.5),sp=6.5*gs,ox=pick(0,3000),oy=pick(0,3000),sd=floor(R()*4294967296)|0;
    const ta=pick(0,T),tx=cos(ta),ty=sin(ta),wa=ta+P/2+pick(-.5,.5),wx=cos(wa),wy=sin(wa);
    const cx=pick(540,1380),cy=pick(320,760),hw0=pick(240,370),hl=pick(290,470),nc=2+floor(R()*2),nr=2+floor(R()*2),two=R()<.35,hw=two?hw0*.6:hw0,off=1+pick(.12,.45);
    const det=wx*ty-wy*tx,st=abs(det),lx=-tx,ly=-ty;
    const lpx=q*((ca-sa)*lx+(sa+ca)*ly),lpy=q*((ca-sa)*ly-(ca+sa)*lx),lX=ca*lx+sa*ly,lY=ca*ly-sa*lx;
    const ps=1/s,gw=.85,bw=max(3.5,ps*1.2),f1=.05*sat(s*1.6),f2=.06*sat(s*1.2-.4),light=v.light*.01,varn=v.variation*.01;
    const lum=c=>{const k=rgb(c);return .3*k[0]+.59*k[1]+.11*k[2]},up=lum(p[3])>=lum(p[1])?1:-1,t0=up>0?.6:.36,warm=rgb(up>0?p[4]:p[0]),o=[0,0,0];
    const lw=lum(shade(t0)),ex0=1-light*(1-min(1,165/lw)),kp=light*min(1.05,max(.35,235/lw-.75*ex0));
    let h=0,key=NaN,tone,bc,h0,sl,o1,o2,o3,ka,kb,kr;
    const rn=()=>{h=Math.imul(h^h>>>15,2246822519)+1013904223|0;h^=h>>>13;return (h>>>0)/4294967296};
    const clip=c=>c<205?c:255-2500/(c-155);
    field((x,y)=>{
      const dx=x-960,dy=y-540,X=dx*ca+dy*sa+ox,Y=dy*ca-dx*sa+oy;
      let A=0,B=0,k1=0,k2=0,lb=0,la=0,lv=0,es=1;
      if(v.chevron){
        const u=X/cw,c=floor(u),x0=(u-c)*cw,sg=c&1?-1:1,Yp=Y-(sg>0?x0:cw-x0),j=floor(Yp/pitch);
        A=x0/q;B=(Yp-j*pitch)*q;k1=c;k2=j*2;lb=q*(lY-sg*lX);la=lX;lv=q*(lX+sg*lY);es=q;
      }else{
        const px=(Y+X)*q,py=(Y-X)*q,n0=floor((px-py+L)/(2*L));
        for(let n=n0;n>=n0-1;n--){
          const qx=px-n*L,qy=py+n*L;
          let k=floor(qx/w),t=qy-k*w;
          if(t>=0&&t<L){A=t;B=qx-k*w;k1=n;k2=k*2;lb=lpx;la=lv=lpy;break}
          k=floor(qy/w);t=qx-k*w-w;
          if(t>=0&&t<L){A=t;B=qy-k*w;k1=n;k2=k*2+1;lb=lpy;la=lv=lpx;break}
        }
      }
      const eb=B<w-B?B:w-B,ea=(A<L-A?A:L-A)*es,e=eb<ea?eb:ea,nd=eb<ea?(B<w-B?-lb:lb):(A<L-A?-la:la);
      const kk=k1*131071+k2;
      if(kk!==key){
        key=kk;h=Math.imul(k1,374761393)+Math.imul(k2,668265263)+sd|0;rn();rn();
        tone=(rn()-.5)*.3*varn+(rn()<.12?-.11*varn:0);
        const flat=rn()>.3;
        bc=w*(.5+(rn()-.5)*(flat?1.4:5));h0=flat?(40+rn()*170)*gs:rn()*6;sl=(rn()-.5)*(flat?.1:.02);
        o1=rn()*200;o2=rn()*200;o3=rn()*200;
        kr=rn()<.09?(3+rn()*3.5)*gs:0;ka=L*(.15+.7*rn());kb=w*(.25+.5*rn());
      }
      const yy=B-bc,hh=max(4,h0+sl*A+3*gs*sin(A/160+o1)),r0=sqrt(yy*yy+hh*hh);
      let rr=r0+1.6*gs*noise(A/80+o2,B/18+o3),D=0;
      if(kr){const dk=hypot((A-ka)*.5,B-kb);if(dk<kr*6){rr+=kr*2.6*exp(-dk*dk/(kr*kr*3));D+=.32*smooth(sat(1.4-dk/kr))}}
      const ph=rr/sp,z=ph-floor(ph),fw=(abs(yy)+abs(hh*sl))/r0*ps/sp,f=.5+.5*cos(T*ph*3),f6=f*f*f*f*f*f;
      const late=smooth(sat((z-.6)/.37))*sat((1-z)/max(fw,.04));
      D+=.26*mix(late,.24,sat(fw*2.5-.4))*(.75+.4*noise(A/140+o3,ph*.37))+.04*(.226+(f6-.226)*sat(1.2-fw*7));
      D+=f1*noise(A/60+o1,B/3+o2);if(f2)D+=f2*noise(A/14+o3,B/1.2);
      const t=t0+up*tone*.5-up*D*1.1;
      const ax=x-cx,ay=y-cy,a0=(ax*ty-ay*tx)/(det*hw),a1=two?abs(a0)-off:a0,b1=(wx*ay-wy*ax)/(det*hl),ex=(1-abs(a1))*hw*st,ey=(1-abs(b1))*hl*st;
      let pool=0;
      if(ex>-60&&ey>-60){
        const pen=5+15*(b1+1),ma=(a1+1)*nc*.5,mb=(b1+1)*nr*.5;
        const fa=abs(ma-round(ma))*2*hw/nc*st,fb=abs(mb-round(mb))*2*hl/nr*st;
        pool=smooth(sat(ex/pen+.5))*smooth(sat(ey/pen+.5))*smooth(sat((fa-8)/pen+.5))*smooth(sat((fb-8)/pen+.5))*(1-.15*(b1+1));
      }
      const gd=1+(ax*ax+ay*ay)/1e6,gl=1/(gd*gd*gd),prof=sat(1-(e-gw)/bw),cov=min(sat((gw+.5*ps-e)/ps),2*gw/ps);
      const m=((.74-light*.2*(1-gl)-.18*(dx*dx+dy*dy)/1.3e6)*ex0+kp*(pool+.12*gl))*(1+(.1+.45*light*pool)*nd*prof-.05*prof)*(1-.72*cov)*(1+(.08+.12*pool)*(lv*lv-.5))*(1+tone);
      const c=rgbRamp[round(512*sat(t))],wl=.1*kp*pool,ds=1-light*(.22-.3*pool),g=(1-ds)*(.3*c[0]+.59*c[1]+.11*c[2]);
      o[0]=clip((c[0]*ds+g)*m+warm[0]*wl);o[1]=clip((c[1]*ds+g)*m+warm[1]*wl);o[2]=clip((c[2]*ds+g)*m+warm[2]*wl);
      return o;
    });
  }
