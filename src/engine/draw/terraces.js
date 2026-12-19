  function terraces(){
    // ps: output pixels per unit, kept a double so the per-pixel code is not re-optimized when s happens to be a whole number.
    const pa=rgb(p[0]).reduce((a,b)=>a+b)<430?p:[...p].reverse(),ps=s+1e-9,w=canvas.width,n=v.hills,cv=v.curve/100,wet=v.water/100,mist=v.mist/100,ph=R()*T,side=sign();
    const Yh=pick(372,412),Yr=Yh+90,x0=W/2+side*pick(60,440),y0=Yh-pick(95,190),sr=46,rhF=300/v.steps,wv=mix(.15,.5,cv);
    const zen=rgb(blend(pa[1],pa[4],.3)),hor=rgb(blend(pa[3],pa[4],.6)),warm=rgb(pa[3]),hi=rgb(blend(pa[4],'#ffffff',.4)),white=rgb(pa[4]);
    const grass=rgb(blend(pa[2],pa[1],.5)),foot=rgb(blend(pa[1],pa[0],.5)),far=rgb(blend(pa[1],pa[4],.25)),rice=rgb(blend(pa[2],pa[1],.12)),lite=rgb(blend(pa[2],pa[4],.6)),cloud=rgb(blend(pa[4],pa[3],.25));
    const hash=(a,b)=>{let h=Math.imul(a,374761393)^Math.imul(b,668265263)^seed;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296};
    const I=(z,a,b)=>{const k=floor(z),f=z-k;return k*(b-a)+min(max(f,a),b)-a};
    const cover=(z,d,a,b)=>(I(z+d/2,a,b)-I(z-d/2,a,b))/d;
    const set=(o,c)=>{o[0]=c[0];o[1]=c[1];o[2]=c[2];return o};
    const put=(o,c,t)=>{o[0]+=(c[0]-o[0])*t;o[1]+=(c[1]-o[1])*t;o[2]+=(c[2]-o[2])*t;return o};
    const ST=Float32Array.from({length:1026},(_,i)=>sin(i*T/1024)),fs=a=>{a*=1024/T;const i=floor(a),f=a-i,k=i&1023;return ST[k]+(ST[k+1]-ST[k])*f};
    const S=[0,0,0],A=[0,0,0],Pd=[0,0,0],Q=[0,0,0],B=[0,0,0],O=[0,0,0];
    // The sky (also seen mirrored in the paddies) and the mist's billows are smooth, so both are tabulated and interpolated.
    const gx=482,gy=232,tab=new Float32Array(gx*gy*3);
    for(let j=0,k=0;j<gy;j++)for(let i=0;i<gx;i++,k+=3){
      const x=i*4,y=j*4-180,o=set(S,zen),dx=x-x0,dy=(y-y0)*1.45,d2=dx*dx+dy*dy;
      put(o,hor,sat(y/Yh)**1.3);put(o,warm,exp(-d2/300000)*.5);put(o,hi,exp(-d2/26000)*.85);
      const cl=sat(noise(x*.0018+ph,y*.012)*1.9+noise(x*.0051,y*.034+9)*.6-.32)*sat(1.15-y/Yh);
      put(o,cloud,cl*.55*(.5+.5*exp(-d2/500000)));
      tab[k]=o[0];tab[k+1]=o[1];tab[k+2]=o[2];
    }
    function sky(x,y,o){
      const u=min(gx-1.001,max(0,x/4)),t=min(gy-1.001,max(0,(y+180)/4)),i=u|0,j=t|0,a=u-i,b=t-j,k=(j*gx+i)*3,l=k+gx*3;
      for(let c=0;c<3;c++)o[c]=mix(mix(tab[k+c],tab[k+3+c],a),mix(tab[l+c],tab[l+3+c],a),b);
      return o;
    }
    const nt=new Float32Array(242*137);for(let j=0,k=0;j<137;j++)for(let i=0;i<242;i++)nt[k++]=noise(i*.0336+3,j*.128);
    const mn=(x,y)=>{const u=min(240.99,max(0,x/8)),t=min(135.99,max(0,y/8)),i=u|0,j=t|0,a=u-i,k=j*242+i;return mix(mix(nt[k],nt[k+1],a),mix(nt[k+242],nt[k+243],a),t-j)};
    // Hill j: a spur running in from one side or a rounded knoll on rolling foothills (raised when few hills leave wide gaps), terraced every
    // rh of height. Per output column: crest height H, and the contour bulge wc, which bends the contours below the crest by wc*u*um/(u+um)
    // for a depth u below it (inverted exactly by uOf). Low ground (fl) becomes broad flat paddies whose cross-bunds recede in perspective.
    const layers=[],F32=()=>new Float32Array(w);
    for(let j=0;j<=n;j++){
      const o=j?(j-1)/(n-1):-.3,t=j?mix(max(0,(4-n)*.17),1,o):o,tt=max(0,t),oo=max(0,o),dir=((n-j)%2?side:-side)*(j>1&&j<n&&R()<.2?-1:1),knoll=j&&R()<(j==n?.2:.35),e=1;
      const L={rh:j?rhF*mix(.24,1,t**1.2):0,pf:mix(.24,1,tt**1.2),id:j*101+7,haze:j?.5*(1-t)**1.25:.72,bw:mix(1.8,3.4,tt),seg:mix(70,260,tt)*pick(.8,1.2),
        top:F32(),H:F32(),wc:F32(),dw:F32(),dh:F32(),nrm:F32(),fl:F32(),zo:0,f1:F32(),f2:F32(),hz:new Float32Array(3*w),mz:new Float32Array(3*w)};
      const base=j?mix(560,1100,o)+(j==n)*45:Yh+24,hm=j?mix(150,540,o):60,reach=W*mix(.42,.74,oo)*pick(.8,1.2),cx=W/2+dir*pick(.12,.4)*W,wx=W*pick(.15,.25)*mix(.8,1.3,tt);
      const fr=mix(.011,.0045,tt)*pick(.8,1.2),fq=mix(.008,.0022,tt)*pick(.8,1.25),p1=R()*T,p2=R()*T,kn=mix(.05,.2,cv),gp=516.6/(n-1)-220+(j>=n-1)*45,fa=(j<n?.6:.3)*sat(gp/300),fo=.0018+.0012*hash(j,77);
      const qb=j?mix(.45,1,tt):0,qa=cv*qb*.6;
      const Ff=x=>.06+fa*smooth(sat(.5+.9*noise(x*fo+p2,50+j))),Hf=j?x=>{const P=knoll?exp(-(((x-cx)/wx)**2)):smooth(sat(1-(dir>0?W-x:x)/reach)),F=Ff(x);return hm*(F+(1-F)*P*(1+kn*sin(x*fr+p1))+.04*noise(x*fr*2.3,30+j))}:
        x=>hm*(1+.5*sin(x*.004+p1)+.6*fbm(x*.003,j+3,3));
      const Qf=x=>qa*(.75*sin(x*fq+p2)+.55*noise(x*fq*1.6,70+j)),F1=x=>x*.0023+2.2*noise(x*.0016,j*5+1),F2=x=>-x*.0017+3*noise(x*.0021,j*5+3);
      for(let i=0;i<w;i++){
        const x=(i+.5)*W/w,h=Hf(x),dh=(Hf(x+e)-Hf(x-e))/(2*e);
        L.f1[i]=j?F1(x):Yh+40-42*(1+.6*sin(x*.0031+p2)+.7*fbm(x*.0042,9,3));L.f2[i]=F2(x);
        L.top[i]=base-h;L.H[i]=h;L.wc[i]=Qf(x);L.dw[i]=(Qf(x+e)-Qf(x-e))/(2*e);L.dh[i]=dh;L.nrm[i]=sqrt(1+dh*dh);L.fl[i]=j?1-sat((h/hm-.06)/.3):0;
        sky(x,Yh,S);for(let c=0;c<3;c++){L.hz[3*i+c]=mix(S[c],white[c],.2);L.mz[3*i+c]=mix(S[c],white[c],.4)}
      }
      // Shift the steps so the highest summit inside the frame tops a paddy instead of a cut-off riser.
      let xm=0,hb=0;if(j)for(let x=40,a=Hf(38),b=Hf(40),c;x<1880;x+=2,a=b,b=c)if((c=Hf(x+2))<b&&b>=a&&b>hb){hb=b;xm=x}
      if(xm){const z0=hb*(1+.0004*hb)/L.rh,zc=z0+wv*fs(.9*z0+F1(xm))+.12*fs(2.3*z0+F2(xm)),k=floor(zc),G=1+qb+Qf(xm);L.zo=.85*(G-1)/G*(.7+.6*hash(k,L.id+5))-zc+k}
      L.ch=j?.4*hm:45;L.hm=hm;L.aq=1+qb;L.um=j?.4*max(hm,260):99;layers.push(L);
    }
    const uOf=(L,i,Y)=>{const m=L.um,b=(L.aq+L.wc[i])*m-Y,d=sqrt(b*b+4*L.aq*Y*m);return b>0?2*Y*m/(d+b):(d-b)/(2*L.aq)};
    // Mist pools below a height set just above where the next hill starts hiding this one.
    for(let j=0;j<=n;j++){
      const L=layers[j],nx=layers[j+1];let cb=0,nb=0;
      if(nx)for(let i=0;i<w;i++)if(nx.top[i]>L.top[i]){cb+=L.H[i]-uOf(L,i,nx.top[i]-L.top[i]);nb++}
      L.cm=nx?cb/max(1,nb)+mix(-.8,1.6,mist)*L.ch:-1e6;
    }
    const mo=min(.9,1.25*mist**.5);
    let cl=null,ck=0,h1=0,h2=0;
    function shadeLayer(L,i,x,y){
      const u=uOf(L,i,y-L.top[i]),c=L.H[i]-u;
      if(L.rh){
        const ug=u+L.um,G=L.aq+L.wc[i]*L.um*L.um/(ug*ug),q=G-1,z0=c*(1+.0004*c)/L.rh,a1=.9*z0+L.f1[i],a2=2.3*z0+L.f2[i];
        const z=z0+wv*fs(a1)+.12*fs(a2)+L.zo,k=floor(z),f=z-k;
        if(k!==ck||L!==cl){cl=L;ck=k;h1=hash(k,L.id);h2=hash(k,L.id+5)}
        const sl=L.dh[i]*q+L.dw[i]*u*L.um/ug,nr=sqrt(1+sl*sl),d=min(6,nr*(1+.0008*c)*(1+.9*wv*fs(a1+1.5708)+.28*fs(a2+1.5708))/(ps*G*L.rh));
        const a=mix(q/G*(.7+.6*h2),.78+.12*h2,L.fl[i]),bw=min(.3,L.bw/(G*L.rh)),pc=cover(z,d,0,a),bc=cover(z,d,1-bw,1);
        const sx=x0-x,lit=sat(.12-.85*sl/nr*sx/(abs(sx)+260)),g=sat((f-a)/(1-a));
        put(set(Q,foot),grass,.3+.15*g+.55*lit);
        put(set(B,lite),Q,.15);
        if(pc>0){
          const sg=L.seg*(.55+.9*h1),fl=L.fl[i],pv=mix(1,260/max(60,y-Yh),fl),xs=(W/2+(x-W/2)*pv)/sg+h1*13,m=floor(xs),hm=hash(k*977+m,L.id+3);
          if(hm<wet){
            if(v.reflect){
              sky(x,2*Yr-y,Pd);const dx=(x-x0)/64;
              if(dx*dx<16){const dy=(2*Yr-y-y0)/300;put(Pd,hi,.9*exp(-dx*dx-dy*dy))}
            }else{set(Pd,hor);put(Pd,rice,.22+.2*hm)}
          }else{set(Pd,rice);put(Pd,warm,.35*hash(m,k));put(Pd,lite,.25*(1-f/a))}
          put(Pd,B,cover(xs,pv/(ps*sg),1-L.bw/sg,1));
        }
        const rc=1-pc-bc;for(let c=0;c<3;c++)A[c]=Q[c]*rc+Pd[c]*pc+B[c]*bc;
      }else set(A,far);
      const k=3*i,hz=L.hz,mz=L.mz,m=(L.cm-c)/L.ch,hs=L.rh?L.haze:L.haze+.12*sat((y-L.top[i])/160)-.16*sat((y-L.f1[i])*ps+.5);
      for(let c=0;c<3;c++)A[c]+=(hz[k+c]-A[c])*hs;
      if(m>-.6){const t=mo*smooth(sat(m+.55*mn(x,y)));for(let c=0;c<3;c++)A[c]+=(mz[k+c]-A[c])*t}
    }
    field((x,y)=>{
      const i=min(w-1,x*w/W|0);let rem=1;O[0]=O[1]=O[2]=0;
      for(let j=n;j>=0;j--){
        const L=layers[j],c=sat((y-L.top[i])*ps/L.nrm[i]+.5);
        if(c<=0)continue;
        shadeLayer(L,i,x,y);const k=rem*c;
        O[0]+=k*A[0];O[1]+=k*A[1];O[2]+=k*A[2];rem*=1-c;if(rem<.004)break;
      }
      if(rem>=.004){
        sky(x,y,S);const d=hypot(x-x0,y-y0);
        if(d<sr+3)put(S,hi,sat(.5-(d-sr)*ps));
        O[0]+=rem*S[0];O[1]+=rem*S[1];O[2]+=rem*S[2];
      }
      return O;
    });
    // A hamlet on a level crest of the second-nearest hill: a thatched hut among a few palms.
    const L=layers[n-1],N=layers[n],r=random(61),z=L.pf*1.3,ix=x=>min(w-1,max(0,floor(x*w/W))),gt=x=>L.top[ix(x)]+3*z;
    let bi=-1;
    for(let k=0;k<90;k++){const i=floor((.12+.76*r())*w);if(N.top[i]-L.top[i]>150*z&&L.nrm[i]<1.06&&L.H[i]>.4*L.hm&&L.cm-L.H[i]<-.5*L.ch&&(bi<0||L.top[i]<L.top[bi]))bi=i}
    if(z>.4&&bi>=0){
      const x=(bi+.5)*W/w,y=gt(x),dir=r()<.5?-1:1,cs='rgb('+[0,1,2].map(c=>round(mix(mix(foot[c],grass[c],.45),L.hz[3*bi+c],L.haze*1.2+.08))).join(',')+')';
      for(let k=0;k<2+floor(r()*2);k++){
        const px=x+dir*(k%2?1:-1)*(32+k*24+r()*14)*z,py=gt(px),h=(68+r()*34)*z,lean=(r()-.5)*.36*h,tx=px+lean,ty=py-h;
        if(abs(py-y)>22*z||N.top[ix(px)]<py+4*z)continue;
        C.beginPath();C.moveTo(px-h*.022,py);C.quadraticCurveTo(px+lean*.15,ty+h*.5,tx,ty);C.lineTo(tx+h*.02,ty);C.quadraticCurveTo(px+lean*.15+h*.03,ty+h*.5,px+h*.022,py);fill(cs);
        for(let f=0;f<11;f++){
          const a=(f-5)*.44+(r()-.5)*.22,l=h*(.27+.13*r()),sa=sin(a),ca=cos(a),dr=sa*sa,wd=l*.1;
          const mx=tx+sa*l*.52,my=ty-ca*l*.5-l*.2*abs(sa),ex=tx+sa*l*(1-.15*dr),ey=ty-ca*l*.45+l*.42*dr;
          C.beginPath();C.moveTo(tx,ty);C.quadraticCurveTo(mx-ca*wd,my-sa*wd,ex,ey);C.quadraticCurveTo(mx+ca*wd,my+sa*wd,tx,ty);fill(cs);
        }
        circle(tx,ty+h*.02,h*.03,cs);
      }
      const u=26*z,hy=max(gt(x-u*.42),gt(x+u*.42));
      rect(cs,x-u*.42,hy-u*.55,u*.84,u*.6);
      C.beginPath();C.moveTo(x-u*.84,hy-u*.4);C.quadraticCurveTo(x-u*.72,hy-u*1.14,x,hy-u*1.2);C.quadraticCurveTo(x+u*.72,hy-u*1.14,x+u*.84,hy-u*.4);C.closePath();fill(cs);
      rect(blend(pa[3],pa[4],.35),x-u*.13,hy-u*.33,u*.17,u*.15);
    }
  }
