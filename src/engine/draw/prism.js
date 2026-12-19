  function prism(){
    // a beam refracted through an equilateral glass prism (real Snell refraction, exaggerated dispersion)
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,flip=R()<.5,fl=v.floor,g=v.glow/100,dust=v.dust/100,gk=dark?1:.45;
    const L=v.size*pick(.82,1.18),h=L*.866,Yf=pick(670,885),a=v.angle*rad,ta=Math.tan(a),m=pick(25,90);
    let cx=pick(470,860),f=max(pick(.36,.6),(m+ta*(cx-L/2))/(h-ta*L/2));
    if(f>.8){f=.8;cx=(f*h-m)/ta+L/2*(1-f)}
    const A=[cx,Yf-h],B=[cx-L/2,Yf],Q=[cx+L/2,Yf],E=[mix(B[0],A[0],f),mix(B[1],A[1],f)];
    const d=[cos(a),-sin(a)],n1=[.866,.5],n2=[.866,-.5],dn=.03+.0027*v.spread;
    const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
    const refract=(d,n,eta)=>{const c=dot(d,n),k=1-eta*eta*(1-c*c),z=sqrt(max(0,k))-eta*c;return k<0?null:[eta*d[0]+z*n[0],eta*d[1]+z*n[1]]};
    const trace=u=>{
      const n=1.25+dn*u,t=refract(d,n1,1/n),s=dot([A[0]-E[0],A[1]-E[1]],n2)/dot(t,n2),X=[E[0]+s*t[0],E[1]+s*t[1]],o=refract(t,n2,n);
      return o&&[X,o,t];
    };
    let uM=1;while(uM>.05&&!trace(uM))uM-=.02;
    const [X0,o0,t0]=trace(0),[X1,o1,t1]=trace(uM),th0=Math.atan2(o0[1],o0[0]),th1=Math.atan2(o1[1],o1[0]);
    const D=max(.01,th1-th0),k0=cross([X1[0]-X0[0],X1[1]-X0[1]],o1)/cross(o0,o1);
    const O=[X0[0]+k0*o0[0],X0[1]+k0*o0[1]],Xm=[(X0[0]+X1[0])/2,(X0[1]+X1[1])/2];
    const rf=[d[0]-2*dot(d,n1)*n1[0],d[1]-2*dot(d,n1)*n1[1]],Di=Math.atan2(cross(t0,t1),dot(t0,t1)),tl=hypot(Xm[0]-E[0],Xm[1]-E[1]),tm=[(Xm[0]-E[0])/tl,(Xm[1]-E[1])/tl];
    // sometimes a card stands in the fan and catches the spectrum
    const xs=O[0]+(W-O[0])*pick(.42,.7),ys=O[1]+(xs-O[0])*Math.tan(th0)-pick(50,130),ws=pick(110,180),scr=R()<.4&&ys>60&&Yf-ys>110;
    // colours: dark palettes add light, light palettes subtract ink
    const fx=(c,z=160)=>{c=rgb(c);if(!dark)return c.map(a=>a/255-1);const m=(c[0]+c[1]+c[2])/3,k=min(3,max(1.6,z/(max(...c)-min(...c)+1)));c=c.map(a=>max(0,m+(a-m)*k));const t=max(...c,1);return c.map(a=>a/t)};
    const seq=[p[1],p[2],p[4],p[3]],spec=new Float32Array(771);
    for(let i=0;i<=256;i++){const z=(1-i/256)*3,k=min(2,floor(z));spec.set(fx(blend(seq[k],seq[k+1],z-k)),i*3)}
    const wt=fx(dark?blend(p[4],'#ffffff',.6):p[4],0),wb=5.5,w0=12,sc=.75+.5*dust,ns=pick(0,200);
    const S=z=>z<=-1?0:z>=1?1:smooth(.5+.5*z);
    // sometimes the beam comes through a slit in a dark panel standing in the room
    const rs=random(31),wp=100+rs()*80,xr=max(wp+60,E[0]*mix(.3,.55,rs())),slit=rs()<.4&&E[0]-xr>180&&xr<B[0]-L*.15-30&&Yf-E[1]-(E[0]-xr)*ta>45;
    const ts=slit?(xr-6-E[0])/d[0]:-1e9,Sp=[xr-6,E[1]+(E[0]-xr+6)*ta],yt=Sp[1]-90-rs()*110;
    let lr,lg,lb;
    function light(x,y,bl,beam=1){
      lr=lg=lb=0;
      let X=x-E[0],Y=y-E[1];
      if(beam){
        const t=X*d[0]+Y*d[1],q=X*d[1]-Y*d[0],w=wb+bl,hz=22+46*g+bl*2.5,q2=q*q;
        const tr=X*rf[0]+Y*rf[1],qr=X*rf[1]-Y*rf[0],e2=X*X+Y*Y,gl=30+40*g+bl;
        let i=0;
        if(q2<hz*hz*9)i=(exp(-q2/(w*w))*wb/w*sat(.5-t/3)*sat((t-ts)/3)+g*gk*.18*exp(-q2/(hz*hz))*sat(.5-t/160)*sat((t-ts)/50))*sc;
        if(tr>0&&qr*qr<w*w*20)i+=.07*exp(-qr*qr/(w*w*1.6))*sat(tr/4)*exp(-tr/600);
        if(e2<gl*gl*150)i+=(dark?1:.2)*((.5+g)*.45*exp(-e2/(gl*gl))+g*.12*exp(-e2/(gl*gl*16)));
        lr=wt[0]*i;lg=wt[1]*i;lb=wt[2]*i;
      }
      const fm=(x-A[0])*n2[0]+(y-A[1])*n2[1];
      if(fm<2&&y<Yf+2&&x>B[0]-2&&x<Q[0]+2){
        // the narrow refracted beam inside the glass
        const mk=sat(((x-B[0])*.866+(y-Yf)*.5)/1.5)*sat(-fm/1.5)*sat((Yf-y)/1.5);
        X=x-E[0];Y=y-E[1];
        const t=X*tm[0]+Y*tm[1],q=tm[0]*Y-tm[1]*X,sp=max(.01,t*Di),w=wb+bl;
        if(mk>0&&q*q<w*w*80){
          const i=mk*(exp(-q*q/(w*w))*wb/w+(.1+.35*g)*gk*exp(-q*q/(w*w*20)))*sc,j=round(sat(.5+q/sp)*256)*3,wh=exp(-sp/(w0*1.6));
          lr+=i*mix(spec[j],wt[0],wh);lg+=i*mix(spec[j+1],wt[1],wh);lb+=i*mix(spec[j+2],wt[2],wh);
        }
      }
      if(fm<-6)return;
      X=x-O[0];Y=y-O[1];
      const r=sqrt(X*X+Y*Y)+.01,wf=w0*.5+r*.005+bl,hw=wf*4+26+70*g+bl*2;
      const e0=o0[0]*Y-o0[1]*X,e1=X*o1[1]-Y*o1[0];
      if(e0<-hw||e1<-hw||e0+e1<=0)return;
      const yc=O[1]+(xs-O[0])*Y/max(X,1),cut=scr?1-sat((x-xs)/10+.5)*sat((yc-ys)/4+.5)*sat((Yf-yc)/4+.5):1;
      const core=S(e0/wf)*S(e1/wf),haze=S(e0/hw)*S(e1/hw),u=sat(e0/(e0+e1));
      const I=sqrt(w0/(w0+r*D))*sat(fm/8+.75),st=1+.45*dust*noise(e0/r*90+ns,r*.0017)*sat(r/500-.25);
      const k=(core*st+haze*g*gk*.32)*I*sc*cut,j=round(u*256)*3,wh=exp(-r*D/(w0*1.6));
      lr+=k*mix(spec[j],wt[0],wh);lg+=k*mix(spec[j+1],wt[1],wh);lb+=k*mix(spec[j+2],wt[2],wh);
    }
    // light reaching the floor line, sampled once per design unit
    const pool=new Float32Array(3*2002);
    for(let x=0;x<2001;x++){light(x,Yf-1,4);pool[x*3]=lr;pool[x*3+1]=lg;pool[x*3+2]=lb}
    const cy=Yf-h*.45,out=[0,0,0],xc=th1>.02?O[0]+(Yf-O[1])/Math.tan(th1)-150:W*2;
    const c0=rgb(p[0]).map((c,i,a)=>dark?c*min(1,120/(a[0]+a[1]+a[2]+1)):c),c1=rgb(p[1]).map((c,i)=>(c-c0[i])*4),wall=(x,y)=>{const dx=(x-cx)/850,dy=(y-cy)/520;return .004+.03*exp(-dx*dx-dy*dy)};
    field((x0,y)=>{
      const x=flip?W-x0:x0;
      let r,gr,b;
      if(fl&&y>Yf){
        const z=y-Yf,t=wall(x,Yf)*(.35+.65*exp(-z/60));r=c0[0]+c1[0]*t;gr=c0[1]+c1[1]*t;b=c0[2]+c1[2]*t;
        light(x,2*Yf-y,z*.06);
        const kr=(.42*exp(-z/320)+.08)*255;r+=kr*lr;gr+=kr*lg;b+=kr*lb;
        const i=min(1999,max(0,floor(x))),u=x-i,j=i*3,q=noise(x*.004,z*.02)*1.4,
          cw=(1-abs(noise(x*.012+q,z*.05+ns)))**8+(1-abs(noise(x*.017-q+40,z*.07+9)))**8,k=255*(.9*exp(-z*z/30)+.35*exp(-z/60)*(.3+1.3*cw));
        r+=k*mix(pool[j],pool[j+3],u);gr+=k*mix(pool[j+1],pool[j+4],u);b+=k*mix(pool[j+2],pool[j+5],u);
      }else{
        const t=wall(x,y);r=c0[0]+c1[0]*t;gr=c0[1]+c1[1]*t;b=c0[2]+c1[2]*t;
        light(x,y,0);r+=255*lr;gr+=255*lg;b+=255*lb;
        if(fl&&x>xc&&y>Yf-600){
          const z=Yf-y;light(x,2*Yf-y,z*.04,0);
          const kb=38*exp(-z/220);r+=kb*lr;gr+=kb*lg;b+=kb*lb;
        }
      }
      out[0]=r;out[1]=gr;out[2]=b;return out;
    });
    if(flip){C.translate(W,0);C.scale(-1,1)}
    const ink=dark?'lighter':'source-over',ec=dark?blend(p[4],'#ffffff',.5):p[4],view=sign()*pick(.05,.12),vy=pick(.03,.07);
    const bg='#'+c0.map(c=>round(c).toString(16).padStart(2,'0')).join(''),cd=[blend(bg,p[1],.32),blend(bg,p[1],.08)];
    const hex=(r,g,b)=>'#'+[r,g,b].map(c=>round(255*sat(dark?c:1+c)).toString(16).padStart(2,'0')).join('');
    const tint=o=>{const t=max(abs(lr),abs(lg),abs(lb),1e-3);return alpha(hex(lr/t,lg/t,lb/t),t*o)};
    const mirror=(y,f)=>{C.save();C.translate(0,2*y);C.scale(1,-1);f();C.restore()};
    // an edge that picks up the colour of the light passing near it
    function lit(a,b,o,w){
      const gr=C.createLinearGradient(...a,...b);
      for(let i=0;i<=14;i++){light(mix(a[0],b[0],i/14),mix(a[1],b[1],i/14),10);gr.addColorStop(i/14,tint(o))}
      segment(...a,...b,gr,w);
    }
    function glass(A,B,Q,k,fade,main){
      const L=Q[0]-B[0],h=Q[1]-A[1],ox=L*view,oy=-L*vy;
      const A2=[A[0]+ox,A[1]+oy],B2=[B[0]+ox,B[1]+oy],Q2=[Q[0]+ox,Q[1]+oy],S2=ox>0?[A,A2,Q2,Q]:[A,A2,B2,B];
      const col=(c,a)=>fade?vertical(Q[1]-h,Q[1],alpha(c,0),alpha(c,a*k)):alpha(c,a*k),edge=(a,b,o,w)=>segment(...a,...b,col(ec,o),w);
      C.globalCompositeOperation=ink;
      poly(S2,fade?col(p[3],.07):linear(...S2[0],...S2[3],alpha(p[4],.2*k),[.5,alpha(p[3],.05*k)],alpha(p[2],.1*k)));
      poly([A,B,Q],fade?col(p[3],.05):linear(B[0],A[1],Q[0],Q[1],alpha(p[4],.1*k),[.5,alpha(p[3],.02*k)],alpha(p[2],.08*k)));
      path([A2,B2,Q2],true);line(col(ec,.07),1.5);
      edge(B,B2,.1,1.5);edge(A,A2,.45,2);edge(Q,Q2,.3,1.8);
      edge(A,B,.42,2.2);edge(B,Q,.3,2);edge(A,Q,.6,2.6);
      if(!fade){lit(A,B,.5*k,2.6);lit(A,Q,.5*k,3);lit(B,Q,.35*k,2.4)}
      if(main){
        const gx=mix(E[0],Xm[0],.5),gy=mix(E[1],Xm[1],.5),ga=(.06+.1*g)*k*gk,gc=fade?p[2]:ec;
        poly([A,B,Q],radial(gx,gy,L*.6,alpha(gc,ga),[.35,alpha(gc,ga*.52)],[.7,alpha(gc,ga*.12)],alpha(gc,0)));
      }
      C.globalCompositeOperation='source-over';
    }
    // sometimes a second, smaller prism stands further back, clear of the light
    const Y2=Yf-L*pick(.04,.1),l2=L*pick(.4,.6);let T2=null;
    if(R()<.8)for(let i=0;i<5&&!T2;i++){
      const x=i%2?cx+L*pick(.9,1.6):cx-L*pick(.6,1.4),L2=min(l2,(Y2-20-E[1]-(E[0]-x)*ta)/.866),H2=L2*.866;
      let ok=L2>L*.28&&x>L2*.8+20&&x<W-L2*.8-20&&abs(x-cx)>(L+L2)/2+20&&!(scr&&x+L2>xs-30&&x-L2<xs+ws+30)&&!(slit&&x-L2*.6<xr+30);
      for(let j=0;j<=12&&ok;j++){light(x+(j%5-2)*L2*.2,Y2-H2*j/12-20,0,0);ok=max(abs(lr),abs(lg),abs(lb))<.05}
      if(ok)T2=[[x,Y2-H2],[x-L2/2,Y2],[x+L2/2,Y2]];
    }
    if(fl){mirror(Yf,()=>glass(A,B,Q,.38,true,true));if(T2)mirror(Y2,()=>glass(...T2,.22,true,false))}
    if(T2)glass(...T2,.55,false,false);
    glass(A,B,Q,1,false,true);
    if(scr){
      const P=[[xs,ys],[xs+ws,ys+ws*.14],[xs+ws,Yf-ws*.1],[xs,Yf]],sub=(a,b)=>[...[a,b].map(t=>[mix(P[0][0],P[1][0],t),mix(P[0][1],P[1][1],t)]),...[b,a].map(t=>[mix(P[3][0],P[2][0],t),mix(P[3][1],P[2][1],t)])];
      const G=C.createLinearGradient(0,ys,0,Yf);
      for(let i=0;i<=20;i++){light(xs-4,mix(ys,Yf,i/20),3);G.addColorStop(i/20,tint(2.2))}
      const card=k=>{
        C.globalCompositeOperation='source-over';poly(P,linear(xs,0,xs+ws,0,alpha(cd[0],k),alpha(cd[1],k)));
        C.globalCompositeOperation=ink;
        for(let i=0;i<30;i++){const t=i/30,z=abs(t+1/60-.3);C.globalAlpha=k*(.85*smooth(sat((.15-z)/.07))+.16*exp(-z*z/.04));poly(sub(t,t+1/30),G)}
        C.globalAlpha=1;segment(...P[0],...P[3],alpha(ec,.35*k),2);segment(...P[0],...P[1],alpha(ec,.2*k),1.5);
        C.globalCompositeOperation='source-over';
      };
      if(fl)mirror(Yf,()=>card(.3));
      card(1);
    }
    if(slit){
      const P=[[xr,yt],[xr-wp,yt+wp*.14],[xr-wp,Yf-wp*.1],[xr,Yf]],panel=k=>{
        poly(P,linear(xr,0,xr-wp,0,alpha(cd[0],k),alpha(cd[1],k)));segment(xr,yt,xr,Yf,alpha(ec,.3*k),2);segment(...P[0],...P[1],alpha(ec,.15*k),1.5)};
      if(fl)mirror(Yf,()=>panel(.3));
      panel(1);C.globalCompositeOperation=ink;halo(...Sp,40+50*g,ec,.3*gk);segment(Sp[0],Sp[1]-14,Sp[0],Sp[1]+14,alpha(ec,.7),2.4);star(...Sp,2.2+g,ec,true,.9);
    }
    C.globalCompositeOperation=ink;
    star(E[0],E[1],2.6+g*1.4,ec,true,.95);star(Xm[0],Xm[1],2+g,ec,true,.7);
    // dust motes drifting in the light
    const rd=random(77),n=round(dust*900);
    for(let i=0;i<n;i++){
      let x,y;
      if(rd()<.3){const t=-rd()*min(E[0]*1.2,-ts);x=E[0]+d[0]*t+(rd()-.5)*40;y=E[1]+d[1]*t+(rd()-.5)*40}
      else{const r=30+rd()**.8*1500,an=(th0+th1)/2+(rd()-.5)*D*1.25;x=O[0]+cos(an)*r;y=O[1]+sin(an)*r}
      if(fl&&y>Yf-3)continue;
      light(x,y,0);
      const big=rd()<.06;
      if(max(abs(lr),abs(lg),abs(lb))<.015)continue;
      if(big)circle(x,y,5+rd()*12,tint(.05*rd()));
      else circle(x,y,.9+rd()**3*2.2,tint(.6*(.3+.7*rd())));
    }
    C.globalCompositeOperation='source-over';
  }
