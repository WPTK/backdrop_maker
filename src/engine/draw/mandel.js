  function mandel(){
    // focal point, view width and iteration limit: seahorse spirals, an elephant trunk, a double spiral, two mini-brots
    const spots=[[-.7432875,.1312313,.0009,500],[-.7451625,.1125766,.0025,500],[.284901,.0111144,.002,500],[-.7454026,.1130071,.00007,600],
      [-.743642301658,.131826519813,.000025,1200],[-1.7548776662466927,0,.16,500]];
    const [x0,y0,wd,N]=spots[floor(R()*spots.length)];
    const ang=(v.tilt+pick(-180,180))*rad,k=wd*2**(pick(-.4,.4)-(v.zoom-50)/30)/W,kr=cos(ang)*k,ki=sin(ang)*k;
    const fx=W*(.5+sign()*pick(.04,.14)),fy=H*pick(.4,.6),K=v.bands*1.5,ph=R(),Rw=v.width,relief=v.relief?1:0;
    const gd=s<1.5?max(2,1.2/s):1,gw=Math.ceil(W/gd)+2&~1,gh=Math.ceil(H/gd)+2,nn=gw*gh;
    const [D,I,J,GX,GY,UX,UY,E,G]=Array.from({length:9},()=>new Float32Array(nn));
    // per sample: distance to the set in design units, outward direction, terraced band colour and slope
    const done=(q,zr,zi,dr,di,n)=>{
      if(n>=N){I[q]=1;E[q]=.5;return}
      const r2=zr*zr+zi*zi,lz=.5*Math.log(r2),mu=n+1-1.4427*Math.log(lz),dd=lz*sqrt(r2/(dr*dr+di*di))/k;
      const ar=zr*dr+zi*di,ai=zi*dr-zr*di,br=ar*kr+ai*ki,bi=ai*kr-ar*ki,bl=1/sqrt(br*br+bi*bi+1e-300);
      const u=(K*Math.log(mu)+ph)*6,f=u-floor(u),g=smooth(f),fb=smooth(sat((mu*dd*.693/K/6-6)/14));
      D[q]=dd;UX[q]=br*bl;UY[q]=bi*bl;E[q]=.5-.5*cos(T*(floor(u)+smooth(g))/6)*fb;G[q]=.6+fb*25*g*(1-g)*f*(1-f);
    };
    for(let j=0,q=0;j<gh;j++)for(let i=0;i<gw;i+=2,q+=2){
      // two neighbouring samples iterate together for speed
      const X=(i-.5)*gd-fx,Y=(j-.5)*gd-fy,ar=x0+X*kr-Y*ki,ai=y0+X*ki+Y*kr,br=ar+gd*kr,bi=ai+gd*ki;
      let zr=0,zi=0,dr=0,di=0,yr=0,yi=0,er=0,ei=0,n=0,m;
      for(;n<N;n++){
        let t=2*(zr*dr-zi*di)+1;di=2*(zr*di+zi*dr);dr=t;t=zr*zr-zi*zi+ar;zi=2*zr*zi+ai;zr=t;
        t=2*(yr*er-yi*ei)+1;ei=2*(yr*ei+yi*er);er=t;t=yr*yr-yi*yi+br;yi=2*yr*yi+bi;yr=t;
        if(zr*zr+zi*zi>1e8||yr*yr+yi*yi>1e8)break;
      }
      for(m=n;m<N&&zr*zr+zi*zi<=1e8;m++){const t=2*(zr*dr-zi*di)+1;di=2*(zr*di+zi*dr);dr=t;const x=zr*zr-zi*zi+ar;zi=2*zr*zi+ai;zr=x}
      done(q,zr,zi,dr,di,m);
      for(m=n;m<N&&yr*yr+yi*yi<=1e8;m++){const t=2*(yr*er-yi*ei)+1;ei=2*(yr*ei+yi*er);er=t;const x=yr*yr-yi*yi+br;yi=2*yr*yi+bi;yr=x}
      done(q+1,yr,yi,er,ei,m);
    }
    // box-blur the interior mask twice: a tight one shapes the lacquer bodies, a wide one domes them (rows, then columns row by row)
    const blur=(a,r)=>{const k=1/(2*r+1),acc=new Float64Array(gw);for(let it=0;it<2;it++){
      for(let j=0;j<gh;j++){const o=j*gw;let t=0;for(let b=-r;b<gw;b++){if(b+r<gw)t+=a[o+b+r];if(b>r)t-=a[o+b-r-1];if(b>=0)GX[o+b]=t*k}}
      acc.fill(0);for(let b=-r;b<gh;b++){const o=b*gw;if(b+r<gh)for(let i=0,p=o+r*gw;i<gw;i++)acc[i]+=GX[p+i];
        if(b>r)for(let i=0,p=o-(r+1)*gw;i<gw;i++)acc[i]-=GX[p+i];if(b>=0)for(let i=0;i<gw;i++)a[o+i]=acc[i]*k}}};
    J.set(I);blur(I,max(1,round(4/gd)));blur(J,max(2,round(22/gd)));
    for(let q=0;q<nn;q++)J[q]=3*I[q]+34*J[q];
    for(let q=0;q<nn;q++){GX[q]=J[min(nn-1,q+1)]-J[max(0,q-1)];GY[q]=J[min(nn-1,q+gw)]-J[max(0,q-gw)]}
    const la=(v.light-90)*rad,lx=cos(la)*.62,ly=sin(la)*.62,lz=.78,hl=hypot(lx,ly,lz+1),hx=lx/hl,hy=ly/hl,hz=(lz+1)/hl,A=-.5/gd;
    // the filigree casts a shadow away from the light: sample the distance field a little towards it
    const sh=Rw/gd,ox=round(cos(la)*sh),oy=round(sin(la)*sh),ew=max(1.1,1.1/s)/Rw;
    const G1=rgb(p[3]),G2=rgb(p[4]),SP=rgb(blend(p[4],'#ffffff',.5)),L0=rgb(blend(p[0],p[1],.2)),O=rgb(blend(p[3],p[0],.45));
    const cw=canvas.width,ch=canvas.height,img=C.createImageData(cw,ch),data=img.data,IX=new Int32Array(cw),FX=new Float32Array(cw);
    for(let px=0;px<cw;px++){const f=(px+.5)/s/gd+.5;IX[px]=f;FX[px]=f-IX[px]}
    for(let py=0,o=0;py<ch;py++){
      const fy=(py+.5)/s/gd+.5,j0=floor(fy),b=fy-j0,row=j0*gw,rs=min(gh-2,max(0,j0+oy))*gw;
      for(let px=0;px<cw;px++,o+=4){
        const a=FX[px],q=row+IX[px],q2=q+gw,w00=(1-a)*(1-b),w10=a*(1-b),w01=(1-a)*b,w11=a*b;
        const dd=D[q]*w00+D[q+1]*w10+D[q2]*w01+D[q2+1]*w11,ux=UX[q]*w00+UX[q+1]*w10+UX[q2]*w01+UX[q2+1]*w11,uy=UY[q]*w00+UY[q+1]*w10+UY[q2]*w01+UY[q2+1]*w11;
        const ii=I[q]*w00+I[q+1]*w10+I[q2]*w01+I[q2+1]*w11,e=E[q]*w00+E[q+1]*w10+E[q2]*w01+E[q2+1]*w11,g=G[q]*w00+G[q+1]*w10+G[q2]*w01+G[q2+1]*w11;
        const x=dd/Rw,m=smooth(sat((.95-x)/ew+.5)),body=smooth(sat(ii*2.5-.9)),h=x<1?1-x*x:0,hh=h*h,c=rgbRamp[round(512*(.03+.44*e))];
        let lit,sp=0,gm,ol=0;
        if(relief){
          // tilt of the surface: ground terraces lean away from the set, the filigree swells and bevels at its rim, bodies dome
          const S=((1-m)*g+m*(4*x*h+1.6*smooth(sat((x-.68)/.27))))*(1-body);let tx=S*ux,ty=S*uy,shd=0;
          if(ii>0){const wb=sat(ii*2.5-.4)*A;tx+=wb*(GX[q]*w00+GX[q+1]*w10+GX[q2]*w01+GX[q2+1]*w11);ty+=wb*(GY[q]*w00+GY[q+1]*w10+GY[q2]*w01+GY[q2+1]*w11)}
          const ni=1/sqrt(tx*tx+ty*ty+1);sp=max(0,(tx*hx+ty*hy+hz)*ni);sp*=sp;sp*=sp;sp*=sp;sp*=sp;sp*=sp*(.3+.7*max(m,body))*.7;
          if(m<1&&body<1){const qs=rs+min(gw-2,max(0,IX[px]+ox)),qs2=qs+gw,ds=D[qs]*w00+D[qs+1]*w10+D[qs2]*w01+D[qs2+1]*w11;shd=(1-m)*(1-body)*.6*smooth(sat((1.2-ds/Rw)/.6))}
          lit=(.3+.85*max(0,(tx*lx+ty*ly+lz)*ni))*(1-shd);gm=.02+.25*hh;
        }else{
          // flat enamel: gold veined lighter at the filament cores, a fine outline, and a soft halo instead of a shadow
          const h4=hh*hh*hh*hh;ol=m*sat(1-(.95-x)*Rw/max(1.4,1.1/s))*.55;gm=.12+.6*h4*h4;
          lit=.96*(1-m*.35*sat((x-.3)/.65)-(1-m)*(1-body)*.4*smooth(sat((1.7-x)/.75)));
        }
        for(let k=0;k<3;k++)data[o+k]=mix(mix(c[k],mix(mix(G1[k],G2[k],gm),O[k],ol),m),L0[k],body)*lit+SP[k]*sp;
        data[o+3]=255;
      }
    }
    C.putImageData(img,0,0);
  }
