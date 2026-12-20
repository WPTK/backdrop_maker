  function lorenz(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,sys=v.system|0,NT=round(v.trails),glow=!!v.glow;
    const yaw=(v.angle+pick(-15,15))*rad,pitch=(v.tilt+pick(-8,8))*rad,side=sign(),offx=pick(.05,.12)*side,rt=random(14);
    const F=[
      (x,y,z,o)=>{o[0]=10*(y-x);o[1]=x*(28-z)-y;o[2]=x*y-8/3*z},
      (x,y,z,o)=>{o[0]=(z-.7)*x-3.5*y;o[1]=3.5*x+(z-.7)*y;o[2]=.6+.95*z-z*z*z/3-(x*x+y*y)*(1+.25*z)+.1*z*x*x*x},
      (x,y,z,o)=>{o[0]=Math.sin(y)-.19*x;o[1]=Math.sin(z)-.19*y;o[2]=Math.sin(x)-.19*z}
    ][sys],dt=[.01,.012,.09][sys],STEPS=[34000,34000,12000][sys];
    const k1=[0,0,0],k2=[0,0,0],k3=[0,0,0],k4=[0,0,0],tr=[];
    let mx=0,my=0,mz=0,cnt=0;
    for(let t=0;t<NT;t++){
      let x,y,z;
      if(sys===0){x=1+rt()*.3;y=1+rt()*.3;z=1+rt()*.3}else if(sys===1){x=.1+rt()*.05;y=rt()*.05;z=rt()*.05}else{x=1+rt()*.5;y=rt()*.5;z=rt()*.5}
      const a=new Float32Array(STEPS*3);
      for(let i=-1500;i<STEPS;i++){
        F(x,y,z,k1);F(x+dt/2*k1[0],y+dt/2*k1[1],z+dt/2*k1[2],k2);F(x+dt/2*k2[0],y+dt/2*k2[1],z+dt/2*k2[2],k3);F(x+dt*k3[0],y+dt*k3[1],z+dt*k3[2],k4);
        x+=dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);y+=dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);z+=dt/6*(k1[2]+2*k2[2]+2*k3[2]+k4[2]);
        if(i>=0){a[3*i]=x;a[3*i+1]=y;a[3*i+2]=z;mx+=x;my+=y;mz+=z;cnt++}
      }
      tr.push(a);
    }
    mx/=cnt;my/=cnt;mz/=cnt;
    // rotate and project, then fit the whole attractor into the frame
    const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch);
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,d0=1e9,d1=-1e9;
    for(const a of tr)for(let i=0;i<STEPS;i++){
      const A=a[3*i]-mx,B=a[3*i+1]-my,Cc=a[3*i+2]-mz;
      const u=A*cy+B*sy,w=-A*sy+B*cy,px=u,py=w*cp+Cc*sp,pz=-w*sp+Cc*cp;
      a[3*i]=px;a[3*i+1]=py;a[3*i+2]=pz;
      if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;if(pz<d0)d0=pz;if(pz>d1)d1=pz;
    }
    const sc=min(W*.6/(x1-x0),H*.84/(y1-y0)),ox=W*(.5+offx)-(x0+x1)/2*sc,oy=H/2+(y0+y1)/2*sc;
    // everything below happens on a fixed 1920 x 1080 grid, whatever the canvas size
    const GW=1920,GH=1080,dens=new Float32Array(GW*GH),dep=new Float32Array(GW*GH);
    const splat=(px,py,wt,dn)=>{
      const i=floor(px),j=floor(py);if(i<0||j<0||i>=GW-1||j>=GH-1)return;
      const fx=px-i,fy=py-j,k=j*GW+i,a=(1-fx)*(1-fy)*wt,b=fx*(1-fy)*wt,c=(1-fx)*fy*wt,d=fx*fy*wt;
      dens[k]+=a;dens[k+1]+=b;dens[k+GW]+=c;dens[k+GW+1]+=d;
      dep[k]+=a*dn;dep[k+1]+=b*dn;dep[k+GW]+=c*dn;dep[k+GW+1]+=d*dn;
    };
    for(const a of tr){
      let lx=a[0]*sc+ox,ly=oy-a[1]*sc,ld=a[2];
      for(let i=1;i<STEPS;i++){
        const px=a[3*i]*sc+ox,py=oy-a[3*i+1]*sc,dn=((a[3*i+2]+ld)/2-d0)/(d1-d0),wt=.2+.8*dn*dn;
        const len=hypot(px-lx,py-ly),m=Math.ceil(len/.6)||1;
        for(let q=1;q<=m;q++){const t=q/m;splat(lx+(px-lx)*t,ly+(py-ly)*t,wt*len/m*.5,dn)}
        lx=px;ly=py;ld=a[3*i+2];
      }
    }
    const blur=(src,r)=>{
      const tmp=new Float32Array(GW*GH),out=new Float32Array(GW*GH),inv=1/(2*r+1);
      for(let j=0;j<GH;j++){let acc=0;const o=j*GW;for(let i=-r;i<=r;i++)acc+=src[o+min(GW-1,max(0,i))];
        for(let i=0;i<GW;i++){tmp[o+i]=acc*inv;acc+=src[o+min(GW-1,i+r+1)]-src[o+max(0,i-r)]}}
      for(let i=0;i<GW;i++){let acc=0;for(let j=-r;j<=r;j++)acc+=tmp[min(GH-1,max(0,j))*GW+i];
        for(let j=0;j<GH;j++){out[j*GW+i]=acc*inv;acc+=tmp[min(GH-1,j+r+1)*GW+i]-tmp[max(0,j-r)*GW+i]}}
      return out;
    };
    const gl=glow?blur(blur(dens,9),9):null;
    const smp=[];for(let i=0;i<dens.length;i+=7)if(dens[i]>1e-3)smp.push(dens[i]);smp.sort((a,b)=>a-b);
    const ref=smp[floor(smp.length*.85)]||1,kk=pow(NT/8,.8)/ref,gk=glow?kk*60:0;
    const b0=rgb(p[0]),b1=rgb(blend(p[0],p[1],.55)),cxs=GW*(.5+offx);
    const img=offscreen(GW,GH),X=img.getContext('2d'),id2=X.createImageData(GW,GH),dd=id2.data;
    for(let j=0,k=0,q=0;j<GH;j++)for(let i=0;i<GW;i++,k+=4,q++){
      const dn=dens[q]>1e-4?dep[q]/dens[q]:.5;
      const t=sat(1-exp(-dens[q]*kk*1.1)),g=glow?sat(1-exp(-gl[q]*gk)):0;
      const e=sat(hypot(i-cxs,j-GH/2)/1150),bb=1-e*e;
      const c=rgbRamp[round(512*sat(.3+.62*dn+.12*t))];
      for(let m=0;m<3;m++){
        let a=b0[m]+(b1[m]-b0[m])*bb;
        a+=(c[m]-a)*g*.45;
        dd[k+m]=a+(c[m]-a)*t;
      }
      dd[k+3]=255;
    }
    X.putImageData(id2,0,0);
    C.imageSmoothingEnabled=true;C.imageSmoothingQuality='high';
    C.drawImage(img,0,0,W,H);
  }
