  function ringworld(){
    const rv=random(41),size=v.size/100,tilt=v.tilt*rad+(rv()-.5)*.12,open=v.open/100,turb=v.turb/100;
    const cx=W*.5,cy=H*.97,Rp=H*.62*size,ct=cos(tilt),st=sin(tilt),rg=random(9);
    const sg=rv()<.5?-1:1,Lr=[-.62*sg,-.45,.64],ln=sqrt(Lr[0]*Lr[0]+Lr[1]*Lr[1]+Lr[2]*Lr[2]),L=Lr.map(x=>x/ln);
    const o0=rgb(p[0]),light=(o0[0]*.3+o0[1]*.59+o0[2]*.11)>140,dk=rgb(p[4]),top=rgbRamp[512],neb=rgbRamp[190];
    const boff=rv()*60,bsc=2.6+1.2*rv(),bandVal=t=>{let q=0,a=.5,f=5;for(let k=0;k<5;k++){q+=noise(t*f+k*13.1+boff,3.7)*a;a*=.55;f*=1.9}return q};
    const storm=v.storm,stx=-.6+.9*rv(),sty=-.5+.35*rv(),gapU=.5+.2*rv(),ru=rv()*40;
    field((x,y)=>{
      const nx0=(x-cx)/Rp,ny0=(y-cy)/Rp,d=sqrt(nx0*nx0+ny0*ny0);
      const nb=.15*max(0,fbm(x*.0016,y*.0016+4)+.1);
      const bg=[o0[0]+(neb[0]-o0[0])*nb,o0[1]+(neb[1]-o0[1])*nb,o0[2]+(neb[2]-o0[2])*nb];
      if(d>1.004)return bg;
      const nz=sqrt(max(0,1-d*d)),rx=nx0*ct+ny0*st,ry=-nx0*st+ny0*ct;
      const lat=Math.asin(max(-1,min(1,ry)));
      let warp=fbm(rx*3+lat*2,ry*3,3)*.9*turb;
      let sw=0;
      if(storm){
        const ex=(rx-stx)/.22,ey=(ry-sty)/.11,e=sqrt(ex*ex+ey*ey);
        if(e<1.6){const k=smooth(sat(1.6-e)),a=Math.atan2(ey,ex)+e*3.2;warp+=k*.55*sin(a*2+e*4);sw=k}
      }
      const b0=bandVal(lat*bsc+warp*.35)*.95+.1*sin(lat*38+warp*6);
      let b=sat(.5+b0+sw*.22);
      const diff=max(0,nx0*L[0]+ny0*L[1]+nz*L[2]),lit=pow(diff,.8),limb=pow(nz,.35);
            const base=rgbRamp[round(sat(.1+.8*b)*512)],rimk=pow(1-nz,3)*.35*lit;
      const k=sat(lit*limb*1.05)*.93+.07;
      const dc=light?dk:o0,lm=light?pow(1-nz,2.2)*.55:0;
      const cr=[0,1,2].map(i=>{const c=dc[i]+(base[i]-dc[i])*k+(top[i]-base[i])*rimk*.5;return c+(dk[i]-c)*lm});
      const e=sat((1.004-d)*Rp*.5*s);
      return [0,1,2].map(i=>bg[i]+(cr[i]-bg[i])*e);
    });
    C.save();C.beginPath();C.rect(0,0,W,H);C.arc(cx,cy,Rp,0,T,true);C.clip('evenodd');
    starField(420,H*.78,1);C.restore();
    const r0=1.28,r1=2.25,ratio=open,phi=.36,sd=[sg*cos(phi),sin(phi)];
    const prof=u=>{
      let q=.55+noise(u*38+ru,9.3)*.6+noise(u*11+ru,2)*.5;
      if(abs(u-gapU)<.045)q*=.05;if(u<.1)q*=.5;if(u>.92)q*=.4;return sat(q);
    };
    const shadowAt=(rx,th)=>{
      const u=rx*cos(th),w=rx*sin(th),along=u*sd[0]+w*sd[1],perp=-u*sd[1]+w*sd[0];
      return smooth(sat(along/(Rp*.45)))*smooth(sat((Rp*1.04-abs(perp))/(Rp*.2)));
    };
    const ring=back=>{
      C.save();
      if(back){C.beginPath();C.rect(0,0,W,H);C.arc(cx,cy,Rp,0,T,true);C.clip('evenodd')}
      C.translate(cx,cy);C.rotate(tilt);C.lineCap='butt';
      const n=150,seg=128,a0=back?P:0;
      for(let i=0;i<n;i++){
        const u=i/n,rx=Rp*(r0+(r1-r0)*u),pr=prof(u);if(pr<.05)continue;
        const col=shade(light?.62+.22*noise(u*20,5)+.16*u:.45+.25*noise(u*20,5)+.25*u),lw=Rp*(r1-r0)/n*1.25+.6;
        for(let j=0;j<seg;j++){
          const t0=a0+P*j/seg,t1=a0+P*(j+1)/seg,sh=shadowAt(rx,(t0+t1)/2);
          C.beginPath();C.ellipse(0,0,rx,rx*ratio,0,t0,t1+.004);
          line(col,lw,pr*(light?.95:.72)*(1-.85*sh));
        }
      }
      C.restore();
    };
    ring(true);ring(false);
    if(v.moon){
      const mx=W*(.1+.8*rv()),my=H*(.1+.12*rv()),mr=36;
      halo(mx,my,mr*4,p[3],.16);
      circle(mx,my,mr,vertical(my-mr,my+mr,p[4],p[3]));
      C.save();C.beginPath();C.arc(mx,my,mr,0,T);C.clip();
      for(let i=0;i<9;i++){const a=rg()*T,r=rg()*mr*.75;circle(mx-4+cos(a)*r,my-4+sin(a)*r,1.5+rg()*4,alpha(p[2],.3))}
      circle(mx+mr*.55,my+mr*.45,mr*1.05,alpha(p[0],.82));
      C.restore();
    }
  }
