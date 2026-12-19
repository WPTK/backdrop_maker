  function lighthouse(){
    const flip=R()<.5,yh=round(pick(615,665)),f=1400,cx=960,Lz=600,hc=Lz*30/f,yb=yh+30;
    const tip=pick(640,820),lx=tip-pick(150,240),th=pick(170,205),bands=floor(R()*4),sd=R()*99,slope=pick(.1,.22);
    const mx=pick(1150,1780),mh=pick(170,470),mr=pick(19,28),mk=pick(.15,.7),mrot=pick(.2,1.2);
    const az=(v.beam+pick(-20,20))*rad,Dx=cos(az),Dz=sin(az),haze=v.haze/100,reach=70+.3*v.reach**2;
    const K=5+18*haze,dk=rgb(p[0]).reduce((a,b)=>a+b)<430,sh=t=>shade(dk?t:.97-t),spread=.055+.03*haze,sw=v.waves/100,a1=pick(-.25,.25),glowX=pick(1250,1750);
    const plateau=x=>yb-v.height*2.6+22*fbm(x/460,sd,3)+6*fbm(x/29,sd+7,4)+max(0,lx-60-x)*slope*v.height/55;
    const yg=plateau(lx),top=new Float32Array(W+3).fill(H+99);
    for(let x=0;x<=tip;x++){
      const q=smooth(sat((x-tip+110)/110));
      top[x]=mix(mix(plateau(x),yg,exp(-(((x-lx)/50)**4))),yb+2,q**1.6)+30*fbm(x/24,sd+4,3)*sin(q*P);
    }
    for(let k=floor(R()*3)+1;k-->0;){
      const sx=tip+pick(25,200),w=pick(12,34),h=min(w*3.4,pick(18,70)*(.5+v.height/100)),l=pick(-.25,.25),e=pick(2.6,6);
      for(let x=round(sx-w);x<=sx+w;x++){
        const u=(x-sx)/w,t=abs(u)<1?h*(1+l*u)*min(1,(1-abs(u))*e)*(1+.2*fbm(x/10,k*9,2)):0;
        if(t>1)top[x]=min(top[x],yb+2-t);
      }
    }
    const ty=x=>top[min(W+2,max(0,round(x)))];
    const bw=24,tw=15,yt=yg-th,ly=yt-21,LX=(lx-cx)/f*Lz,LY=(yh-ly)/f*Lz,my=max(70,min(yh-mh,ly-mh*.3));
    function beam(ox,oy,oz,dx,dy,dz,sx,sy,tmax=0,oc=0,bl=0){
      const wx=ox-LX,wy=oy-LY,wz=oz-Lz,a=dx*dx+dy*dy+dz*dz,b=dx*Dx+dz*Dz;
      const d=dx*wx+dy*wy+dz*wz,e=Dx*wx+Dz*wz,den=max(a-b*b,1e-7);
      let t=(b*e-d)/den,sc=(a*e-b*d)/den;
      if(t<0){t=0;sc=e}
      const px=ox+t*dx-LX-sc*Dx,py=oy+t*dy-LY,pz=oz+t*dz-Lz-sc*Dz;
      const as=abs(sc),r=2.5+as*spread+t*bl,q=(px*px+py*py+pz*pz)/(r*r);
      if(q>3)return 0;
      const sn=max(.04,sqrt(den/a)),cs=-(sc<0?-1:1)*b/sqrt(a),u=sx-lx,w=sy-ly,l=sqrt(u*u+w*w)+1e-3;
      const n=noise(u/l*22+(sc<0?40:0),w/l*22+l*.002)*sat(l/260);
      return K*exp(-q*q-(as/reach)**2)*.91/pow(1.09-.6*cs,1.5)/(r*sn)*(.8+.5*n)*(1-oc*sat((t-tmax)/40+.5));
    }
    const gT=new Float32Array(4000),sA=new Float32Array(2001),sB=new Float32Array(2001),gx=new Float32Array(W+2);
    for(let i=0;i<4000;i++)gT[i]=(.12+.5*haze)*exp(-i/440)+.9*exp(-i/76);
    for(let i=0;i<=2000;i++){sB[i]=.1*exp(-i/2000*22);sA[i]=.045+.33*exp(-i/2000*6.5)+.4*sB[i]}
    for(let i=0;i<=W+1;i++)gx[i]=exp(-(((i-glowX)/600)**2));
    const glow=(x,y)=>{const d=2*sqrt((x-lx)**2+(y-ly)**2);return d<3999?gT[d|0]:0};
    const sky=(e,x)=>{const i=min(2000,e*2000|0);return sA[i]+sB[i]*gx[x|0]};
    const fa=a=>Float32Array.from(a),tab=fa(rgbRamp.flat()),deep=fa(rgbRamp[10]),c3=fa(rgb(p[3])),c4=fa(rgb(p[4])),land=fa(rgb(sh(.05))),tower=fa(rgb(sh(.3)));
    const waves=[[130,.02,.2],[42,.022,.12],[14,.024,.3],[.02,.008],[.06,.006],[.2,.005],[.6,.004]].map(([k,A,d],i)=>i<3?[T/k,A*sw,cos(a1+d),sin(a1+d),0]:[k,A*(.25+sw),0,0,0]);
    const out=new Float32Array(3);let lastY=-1,Y=0,z=0,boost=1;
    field((x0,y)=>{
      const x=flip?W-x0:x0,X=(x-cx)/f;
      let I,F=1;
      if(y<yh){
        const e=(yh-y)/f,j=3*round(512*sat(sky(e,x)));
        out[0]=tab[j];out[1]=tab[j+1];out[2]=tab[j+2];I=beam(0,0,0,X,e,1,x,y)+glow(x,y);
      }else{
        if(y!==lastY){lastY=y;Y=max(.0004,(y-yh)/f);z=hc/Y;boost=1+Y*12;const q=z*z/(f*hc);for(const w of waves)w[4]=w[2]?sat(2-w[0]*q/.25):sat(2-w[0]*q*10)}
        const xw=X*z,warp=2.5*noise(xw*.012,z*.012);
        let m=0,n=0;
        for(let i=0;i<7;i++){
          const w=waves[i];if(w[4]<=0)continue;
          if(i<3)m+=w[1]*w[4]*cos((z*w[2]+xw*w[3])*w[0]+warp);else n+=w[1]*w[4]*noise(xw*w[0]*.5+i*31,z*w[0]);
        }
        const e=max(.0008,Y+2*(m*boost+n)),er=max(.0008,Y+.35*m*boost+1.5*n),g=(Y+m*boost+n),xr=x+n*f*.9;
        F=.04+.96*(1-min(1,max(0,g)))**5;
        const ys=yb-f*er*(1-z/Lz),near=z<Lz,top0=ty(xr),j=3*round(512*sat(sky(e,x)));
        const ct=near&&ys>yt-6&&ys<yg?sat(mix(bw,tw,(yg-ys)/th)-abs(xr-lx)+.5):0,cl=near?sat((ys-top0)/(2+12*sw)+.5):0;
        const mo=exp(-(((x-mx)/(mr+20+90*sw))**2)-(((e*f-yh+my)/(20+190*sw))**2))*.7,lw=.22+.38*sat((top0-10-yb+f*e*(1-z/Lz))/6)+.4*sw*sat((y-yb)/300),k=near?sat((ys-top0+40)/40)*.5*(1-cl):0;
        I=min(3,beam(xw,-hc,z,X,max(.0008,Y+.5*(m*boost+n)),1,xr,ys,Lz-z,cl*(1-ct),.01+.04*sw))+glow(xr,ys)*(1-cl*(1-ct));
        for(let i=0;i<3;i++){
          const s=tab[j+i];let q=mix(mix(s,mix(land[i],s,lw),cl),tower[i],ct);
          q=mix(deep[i],mix(q,land[i],k),F);out[i]=q+(c4[i]-q)*mo*F;
        }
        I=I*F+1.6*exp(-(((xr-lx)/(12+60*sw))**2)-(((e*f-yh+ly)/(8+80*sw))**2));
      }
      if(I>.002){
        const L=1-exp(-I),k=sat(I*.2-.1);
        for(let i=0;i<3;i++)out[i]+=(mix(c3[i],c4[i],k)-out[i])*L;
      }
      return out;
    });
    C.save();if(flip){C.translate(W,0);C.scale(-1,1)}
    if(v.stars){
      const r=random(77),a=r()*.5+.9,ca=cos(a),sa=sin(a),x0=1000+r()*500,y0=yh-260;
      for(let i=0;i<420;i++){
        const t=r()*2-1,o=(r()+r()-1)*(i<90?120:70),x=x0+t*900*ca-o*sa,y=y0+t*900*sa+o*ca;
        if(y>yh-20)continue;
        if(i<90)halo(x,y,50+r()*100,i%4?p[2]:shade(.62),.04+.03*r());else star(x,y,.4+r()**5*1.5,p[4],false,(.25+.6*r())*sat((yh-y)/250));
      }
      starField(1300,yh-30,.92,false,true);
    }
    halo(mx,my,mr*9,p[3],.1+.1*haze);halo(mx,my,mr*2.4,p[4],.22);circle(mx,my,mr,radial(mx-mr*.3,my-mr*.3,mr*1.4,alpha(p[2],.3),alpha(p[2],.12)));
    C.save();C.translate(mx,my);C.rotate(mrot);C.beginPath();C.arc(0,0,mr,-P/2,P/2);C.ellipse(0,0,mr*mk,mr,0,P/2,-P/2,true);fill(p[4]);C.restore();
    for(let i=0;i<9;i++)fogBank(pick(0,W),yh-pick(0,14),pick(300,700),pick(8,22),p[2],.12+.25*haze);
    const gr=random(57);
    for(let i=0;i<4000;i++){
      const u=gr(),y=yb+3+u*u*(H-yb),x=gr()*W,Y=(y-yh)/f,z=hc/Y,X=(x-cx)/f,Yj=Y+(gr()-.5)*(.012+.05*sw),ys=yb-f*Yj*(1-z/Lz);
      if(ys>=ty(x)||abs(x-lx)<bw&&ys>yt-6)continue;
      const a=(1-exp(-1.1*beam(X*z,-hc,z,X,Yj,1,x,ys)-exp(-hypot((x-lx)*1.6,ys-ly)/30)))**1.6*(.2+.8*gr()**2);
      const am=.5*exp(-(((x-mx)/(mr+20+90*sw))**2)-(((Yj*f-yh+my)/(20+190*sw))**2))*gr()**2*sw;
      if(a>.04||am>.04)rect(a>.04?alpha(a>.5?p[4]:p[3],a):alpha(p[4],am),x,y,(3+gr()*22)*(.35+u*1.3),.8+gr()*1.6*(.3+u));
    }
    const lf=vertical(yb-v.height*2.6-40,yb,blend(sh(.1),shade(.45),haze*.25),sh(.02));
    C.beginPath();
    for(let x=0;x<=W;){
      if(!(top[x]<yb)){x++;continue}
      const x1=x?x:-10;C.moveTo(x1,yb+1.5);C.lineTo(x1,top[x]);
      for(;x<=W+2&&top[x]<yb+1;x++)C.lineTo(x,top[x]);
      C.lineTo(x,yb+1.5);C.closePath();
    }
    const gl=.12+.12*haze;fill(lf);fill(linear(tip-180,0,tip+20,0,alpha(p[2],0),alpha(p[2],.25)));fill(radial(lx,yg,300,alpha(p[3],gl),[.35,alpha(p[3],gl*.52)],[.7,alpha(p[3],gl*.12)],alpha(p[3],0)));
    C.beginPath();for(let x=0;x<=tip-90;x+=2)C.lineTo(x,top[x]+1);line(radial(lx,yg,330,alpha(p[3],.35+.35*haze),[.4,alpha(p[3],.1+.1*haze)],alpha(p[3],0)),2);
    for(let i=0;i<300;i++){
      const x=pick(-10,tip+220),rx=pick(3,11),w=.15+.5*exp(-(((x-tip)/120)**2))+.6*sat(noise(x*.03,3)*2-.2);
      if(ty(x-rx)<yb-2&&ty(x+rx)<yb-2)oval(x,yb+R()*2.5-1,rx,pick(.6,1.3),0,alpha(p[4],w*R()*.16));
    }
    // keeper's house
    const hx=lx-bw-86;
    rect(sh(.09),hx,yg-30,70,34);poly([[hx-5,yg-29],[hx+35,yg-50],[hx+75,yg-29]],sh(.06));
    rect(sh(.06),hx+50,yg-52,8,14);
    for(const wx of [hx+12,hx+44]){rect(p[3],wx,yg-20,9,11);halo(wx+4,yg-15,26,p[3],.4)}
    // tower
    const hw=y=>mix(bw,tw,(yg+4-y)/(th+4)),band=(a,b,c)=>poly([[lx-hw(a),a],[lx-hw(b),b],[lx+hw(b),b],[lx+hw(a),a]],c);
    band(yg+4,yt,linear(lx-bw,0,lx+bw,0,sh(.14),sh(.3),sh(.44)));
    for(let j=0;j<bands;j++){const y=yt+th*(j+.5)/(bands+.5);band(y+th*.08,y-th*.08,alpha(p[0],.55))}
    for(let j=1;j<4;j++)rect(p[3],lx-2,yt+th*j/4-6,4,7);
    rect(sh(.05),lx-6,yg-17,12,21);
    rect(sh(.05),lx-tw-8,yt-5,2*tw+16,7);
    for(let x=-tw-7;x<=tw+7;x+=4.5)rect(sh(.05),lx+x-.8,yt-15,1.6,10);
    rect(sh(.05),lx-tw-8,yt-16,2*tw+16,2);
    rect(vertical(yt-35,yt-5,p[4],p[3]),lx-tw+3,yt-35,2*tw-6,30);
    for(let x=-tw+3;x<=tw-3;x+=6)rect(alpha(p[0],.7),lx+x-.8,yt-35,1.6,30);
    C.beginPath();C.ellipse(lx,yt-35,tw-1,15,0,P,T);fill(sh(.07));
    circle(lx,yt-51,3,sh(.07));segment(lx,yt-52,lx,yt-60,sh(.07),1.6);
    halo(lx,ly,320,p[3],.16+.3*haze);halo(lx,ly,90,p[4],.6);circle(lx,ly,6,p[4]);
    C.restore();
  }
