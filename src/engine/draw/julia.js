  function julia(){
    const list=[[-.1226,.7449],[-.52,.57],[-.62772,.42193],[.36,.1,.001],[.28,.53],[0,1],[-.162,1.04],[-.390541,-.586788,0],[-.835,-.2321],[-.2,.7,.001],[-.56,.64],[-.82,.1],[.37,.33],[.45,.14],[-.75,.11,.001]];
    let [cr,ci,jit=.003]=list[floor(R()*list.length)];
    if(R()<.5)ci=-ci;
    cr+=pick(-jit,jit);ci+=pick(-jit,jit);
    const B=1e6,LR=.5*Math.log(B),G=v.glow/100,lace=v.lace/100,fill=v.fill;
    const orbit=(cr,ci)=>{
      let x=0,y=0,i=0,per=0,lam=1;
      for(;i<20000&&x*x+y*y<4;i++){const t=x*x-y*y+cr;y=2*x*y+ci;x=t}
      if(i<20000)return {dust:1,esc:i,per,lam};
      for(let j=1,a=x,b=y;j<60&&!per;j++){const t=a*a-b*b+cr;b=2*a*b+ci;a=t;if(abs(a-x)+abs(b-y)<1e-7)per=j}
      for(let j=0,a=x,b=y;j<per;j++){lam*=2*hypot(a,b);const t=a*a-b*b+cr;b=2*a*b+ci;a=t}
      return {dust:0,per,lam,ax:x,ay:y};
    };
    const o0=orbit(cr,ci);let o,turn=v.shape*.00035;
    for(let j=0;;j++,turn*=.6){
      const a=cr*cos(turn)-ci*sin(turn),b=cr*sin(turn)+ci*cos(turn);o=orbit(a,b);
      if(j>7||(o.dust?o0.dust&&o.esc<max(45,o0.esc*1.3):!o0.dust&&(!o0.per||o.per===o0.per&&o.lam<max(.9,o0.lam+.02)))){cr=a;ci=b;break}
    }
    let {dust,per,lam,ax=0,ay=0}=o,near=9;const N=dust?600:200;
    if(!per){const m=hypot(1-4*cr,4*ci),r=sqrt((m+1-4*cr)/2),j=sqrt(max(0,(m-1+4*cr)/2))*(ci<0?1:-1);ax=(1-r)/2;ay=-j/2}
    const pts=[];let sxx=0,syy=0,sxy=0;
    for(let j=0;j<90;j++)for(let i=0;i<90;i++){
      const x0=-2+(i+.5)/22.5,y0=-2+(j+.5)/22.5;let x=x0,y=y0,dx=1,dy=0,n=0,r2=0;
      for(;n<90;n++){r2=x*x+y*y;if(r2>1e4)break;const t=2*(x*dx-y*dy);dy=2*(x*dy+y*dx);dx=t;const xn=x*x-y*y+cr;y=2*x*y+ci;x=xn}
      if(n<90)near=min(near,hypot(x0-ax,y0-ay));
      if(n<90&&.5*Math.log(r2)*sqrt(r2/(dx*dx+dy*dy))>.045)continue;
      pts.push([x0,y0]);sxx+=x0*x0;syy+=y0*y0;sxy+=x0*y0;
    }
    const psi=.5*Math.atan2(2*sxy,sxx-syy)+(v.tilt+pick(-10,10))*rad,ca=cos(psi),sa=sin(psi);
    let ex=.3,ey=.3;for(const [x,y] of pts){ex=max(ex,abs(x*ca+y*sa));ey=max(ey,abs(y*ca-x*sa))}
    const rot=per?lam>.9:abs(2*hypot(ax,ay)-1)<.002,rho=near*.5,rr=per||rot?4*rho*rho:0,k=max((ex+.05)/790,(ey+.05)/435)/(v.zoom/100),q=1/s;
    const wc=max(1.4,.75*q),core=(.74-.24*G)*(1.4/wc)**.35,wl=max(1.2,.6*q),wn=max(1.1,.6*q),an=lace*.42*sqrt(1.1/wn);
    const inner=(tm,tz)=>{
      if(tm>1e8)return .17;
      let e=tm/k/wl,z=sat((tz/k*sqrt(max(0,1-lam))-3)/12);
      if(rot){const m=sqrt(tm)*4/rho;e=abs(m-round(m))*rho/4/sqrt(tz)/k/wl;z=1}
      return .17+z*(.4*exp(-e*e)+.1*exp(-e*wl/14));
    };
    const sample=(X,Y)=>{
      const u=X-960,w=Y-540;
      let x=(u*ca-w*sa)*k,y=(u*sa+w*ca)*k,dx=1,dy=0,n=0,r2=0,tm=1e9,tz=0,L=0;
      for(;n<N;n++){
        const xx=x*x,yy=y*y;r2=xx+yy;if(r2>B)break;
        const ox=x-ax,oy=y-ay,D=ox*ox+oy*oy;
        if(D<rr){if(!rot){const m=sqrt(dx*dx+dy*dy),t=abs(sqrt(D)-rho)/m;if(t<tm){tm=t;tz=rho/m}}else if(D<tm){tm=D;tz=dx*dx+dy*dy}}
        const t=2*(x*dx-y*dy);dy=2*(x*dy+y*dx);dx=t;y=2*x*y+ci;x=xx-yy+cr;
        if(dust?D<.01&&++L>130:abs(dx)+abs(dy)<1e-3||n===64&&rot&&abs(dx)+abs(dy)<40)break;
      }
      const g=.06*sat(1-sqrt(u*u+w*w)/1150);
      if(r2<=B){
        if(n===N&&(dust||dx*dx+dy*dy>1e10))return g+core+.12+.25*G;
        return fill&&!dust?inner(tm,tz):g;
      }
      const lr=.5*Math.log(r2),dd=lr*sqrt(r2/(dx*dx+dy*dy))/k;
      let t=g+.22*G*exp(-dd/(40+150*G));
      if(dd<160)t+=core*exp(-dd/wc)+(.14+.24*G)*exp(-dd/(5+14*G));
      if(an&&dd>24){
        const f=Math.log(lr/LR)*1.4427,e=min(f,1-f)*.693*dd/wn,a=abs(Math.atan2(y,x))/P,ra=min(a,1-a)*P*dd/lr/wn;
        if(e<3||ra<3)t+=an*(exp(-e*e)+exp(-ra*ra))*sat((dd-24)/60)*exp(-dd/(200+500*lace));
      }
      return g+(t-g)*sat((130-L)/80);
    };
    const cw=canvas.width,ch=canvas.height,img=C.createImageData(cw,ch),data=img.data,gw=(cw>>1)+2,grid=new Float32Array(gw*((ch>>1)+2));
    for(let j=0;j<=ch+1;j+=2)for(let i=0;i<=cw+1;i+=2)grid[(j>>1)*gw+(i>>1)]=sample((i+.5)*q,(j+.5)*q);
    for(let j=0,o=0;j<ch;j++)for(let i=0;i<cw;i++,o+=4){
      const a=(j>>1)*gw+(i>>1),fx=i&1,fy=j&1;
      let t=grid[a];
      if(fx||fy){
        const b=grid[a+1],c=grid[a+gw],d=grid[a+gw+1];
        t=max(t,b,c,d)-min(t,b,c,d)<.02?mix(mix(t,b,fx*.5),mix(c,d,fx*.5),fy*.5):sample((i+.5)*q,(j+.5)*q);
      }
      const col=rgbRamp[round(512*sat(t))]||rgbRamp[0];data[o]=col[0];data[o+1]=col[1];data[o+2]=col[2];data[o+3]=255;
    }
    C.putImageData(img,0,0);
  }
