  function canyon(){
    const w=canvas.width,h=canvas.height,SS=3,f=300,hy=pick(640,672),hk=.18+v.haze*.017,hs=v.height/70;
    const lum=c=>{const q=rgb(c);return q[0]*.3+q[1]*.59+q[2]*.11},flip=lum(p[0])>lum(p[4]);
    const RR=new Float32Array(1539);rgbRamp.forEach((c,i)=>RR.set(c,(flip?512-i:i)*3));
    const Q=new Float64Array(3);
    const tone=t=>{t=sat(t)*511.99;const i=t|0,k=i*3,u=t-i;Q[0]=RR[k]+(RR[k+3]-RR[k])*u;Q[1]=RR[k+1]+(RR[k+4]-RR[k+1])*u;Q[2]=RR[k+2]+(RR[k+5]-RR[k+2])*u};
    const dir=sign(),x0=960+dir*pick(150,620),r0=v.sun,ye=hy-pick(70,110),y0=ye-r0*.3,tanE=(hy-ye)/f,ox=pick(0,99),oy=pick(0,99);
    const sun=[0,1,2].map(i=>mix(RR[1536+i],255,.3));
    const G1=new Float32Array(9600),G2=new Float32Array(9600);
    for(let k=0;k<9600;k++){const d=k/4;G1[k]=.28*exp(-d/380)+.2*exp(-d/120)*(.4+r0/150);G2[k]=.42*exp(-d/700)}
    let sy=-1,sb=0,sg=0,se=0;
    function skyT(x,y,cl){
      if(y!==sy){sy=y;const g=sat(y/hy);sb=.1+.54*g*g+.24*g**8;sg=.46-.18*g**3;se=sat(y/170)*sat((hy-50-y)/150)}
      const dx=x-x0,dy=(y-y0)*1.3,gk=min(9599,sqrt(dx*dx+dy*dy)*4|0);
      let t=sb+G1[gk];
      if(cl&&se>0){
        const c=fbm(x*.0011+ox,y*.016+oy,3)+.25*noise(x*.005+oy,y*.04),a=sat((c-.1)*4)*se;
        if(a>0)t=mix(t,sg+G2[gk]+.16*(1-a)+.08*c,a*.9);
      }
      return t;
    }
    const gw=(w>>1)+2,gh=(Math.ceil(hy*s)>>1)+2,SG=new Float32Array(gw*gh);
    for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)SG[j*gw+i]=skyT((i*2+.5)/s,(j*2+.5)/s,1);
    function sky(x,y,cl=1){
      if(cl){
        const fx=min(gw-1.001,max(0,(x*s-.5)/2)),fy=min(gh-1.001,max(0,(y*s-.5)/2)),i=fx|0,j=fy|0,u=fx-i,k=j*gw+i;
        tone(mix(mix(SG[k],SG[k+1],u),mix(SG[k+gw],SG[k+gw+1],u),fy-j));
      }else tone(skyT(x,y,0));
      const dx=x-x0,dy=y-y0;if(cl>0&&r0>0&&abs(dx)<r0+2&&abs(dy)<r0+2){const a=sat((r0-sqrt(dx*dx+dy*dy))*s+.5);if(a>0){Q[0]=mix(Q[0],sun[0],a);Q[1]=mix(Q[1],sun[1],a);Q[2]=mix(Q[2],sun[2],a)}}
    }
    const hz=new Float32Array(w*3);
    for(let i=0;i<w;i++){sky((i+.5)/s,hy-90,0);const a=Q[0],b=Q[1],c=Q[2];sky((i+.5)/s,hy-2,0);hz[i*3]=mix(a,Q[0],.4);hz[i*3+1]=mix(b,Q[1],.4);hz[i*3+2]=mix(c,Q[2],.4)}
    const prof=(t,u)=>{
      const o=abs(u)-t.a;
      if(o<0)return t.hb*(1+.015*noise(u*5+t.n,2)-.03*smooth(sat(o/.07+1)));
      if(o<t.cw)return mix(t.hb*.97,t.ht,o/t.cw)+.05*t.hb*noise(o*30+t.n,4)*sat(o/t.cw*4);
      const q=(o-t.cw)/t.b;return q<1?t.ht*(1-q)**1.7*(1+.12*noise(o*7+t.n,5)):0;
    };
    const rk=pick(3.4,4.6),rA=pick(.3,.45),rp=pick(0,T),rB=((pick(560,1360)-x0)/428-rA*sin(rk*Math.log(.7)+rp)*.81)/.9;
    const river=z=>rA*sin(rk*Math.log(z)+rp)*pow(z,.6)+rB*pow(z,.3),nd=(i,j)=>noiseData[(i+(j<<8))&65535];
    const Hof=(tw,d)=>{let m=0;for(const t of tw)m=max(m,prof(t,d-t.c));return m},layers=[],n=v.mesas;
    for(let k=0;k<n;k++){
      const z=k?1.7*pow(5.5,(k-.4+R()*.8)/n):pick(1.15,1.4),S=f/z,base=hy+f/z,ty=k?R():pick(.3,.9),hb=(1.6+R()*1.1)*hs,tw=[];
      if(ty<.3)tw.push([0,min(pick(1.1,2.6),420/S),hb]);
      else if(ty<.9){const a=pick(.28,.75);tw.push([0,a,hb]);if(R()<.4)tw.push([sign()*(a+pick(.22,.6)),pick(.06,.12),hb*pick(.7,.95)])}
      else tw.push([0,pick(.07,.14),hb*pick(.95,1.2)]);
      const towers=tw.map(([c,a,hb])=>(hb=min(hb,(base-75)/S),{c,a,hb,ht:hb*pick(.28,.4),cw:hb*pick(.05,.1),b:hb*pick(.55,.9),n:R()*99}));
      const ext=max(...towers.map(t=>abs(t.c)+t.a+t.cw+t.b))*S,body=max(...towers.map(t=>abs(t.c)+t.a))*S,top=base-2.1*S,ta=max(...towers.map(t=>t.ht));
      let cx=960,best=-1e9;
      for(let c=0;c<18;c++){
        const x=pick(-120,W+120);let sc=-max(0,abs(x-960)-900)*1.5;
        if(top<ye+40)sc+=min(0,abs(x-x0)-body-150)*4;
        for(const o of layers){const ov=o.body+body+40-abs(x-o.cx);if(ov>0)sc-=ov/(1+abs(Math.log(z/o.z))*2.5)}
        for(let m=0;m<6;m++){const zz=z/(1+.09*m*ta/z),u=(river(zz)*f/zz+x0-x)/S,d=.45*min(ta,max(Hof(towers,u-.2),Hof(towers,u),Hof(towers,u+.2)))-z*z/zz+z;if(d>0)sc-=d*S/z*6}
        if(sc>best){best=sc;cx=x}
      }
      layers.push({z,S,base,cx,towers,ext,body,sg:x0>cx?1:-1,rl:.15+.35*exp(-abs(cx-x0)/500),H:x=>Hof(towers,(x-cx)/S)});
    }
    layers.sort((a,b)=>a.z-b.z);
    const seg=[];for(let x=-150;x<W+150;){const l=pick(60,330);seg.push([x,l,R()<.25?0:pick(.6,2.4)*hs]);x+=l}
    layers.push({rim:1,z:16,S:f/16,base:hy+f/16,cx:960,ext:1200,H:x=>{
      let j=0;while(j<seg.length-1&&seg[j+1][0]<=x)j++;
      const [a,l,lv]=seg[j],pv=j?seg[j-1][2]:lv,nx=j<seg.length-1?seg[j+1][2]:lv,u=x-a;
      let m=lv;if(u<14)m=mix(pv,lv,smooth(.5+u/28));else if(u>l-14)m=mix(lv,nx,smooth(.5-(l-u)/28));
      return m>0?m+.04*noise(x*.05,9):0;
    }});
    layers.forEach(L=>{L.hz=1-exp(-(L.z-.8)*.07*hk);L.mi=.7*min(1,hk*.35)*sat((L.z-1.2)/3)});
    const cols=Array.from({length:w},()=>[]),ct=new Float32Array(w).fill(1e9),gx=new Float32Array(w).map((_,i)=>exp(-((((i+.5)/s-x0)/480)**2)));
    layers.forEach((L,q)=>{
      L.i0=max(0,floor((L.cx-L.ext)*s));const i1=min(w,Math.ceil((L.cx+L.ext)*s)+1);
      const nt=max(0,i1-L.i0)*SS,ht=L.rim?0:max(...L.towers.map(t=>t.ht));L.tops=new Float32Array(nt);L.bots=new Float32Array(nt);L.bm=L.base;
      for(let m=0;m<nt;m++){const H=L.H((L.i0*SS+m+.5)/(s*SS));L.tops[m]=H>0?L.base-H*L.S:1e9;L.bots[m]=L.base+.45*min(H,ht)*L.S/L.z;L.bm=max(L.bm,L.bots[m])}
      for(let i=L.i0;i<i1;i++){const o=(i-L.i0)*SS,m=min(L.tops[o],L.tops[o+1],L.tops[o+2]);if(m<L.base){cols[i].push(q);ct[i]=min(ct[i],m)}}
      if(!L.rim){
        L.ti=new Uint8Array(i1-L.i0);L.hc=new Float32Array(i1-L.i0);L.tc=new Float32Array(i1-L.i0);
        for(let i=L.i0;i<i1;i++){
          const d=((i+.5)/s-L.cx)/L.S,c=i-L.i0;let b=-1;
          L.towers.forEach((t,k)=>{const hh=prof(t,d-t.c);if(hh>b){b=hh;L.ti[c]=k}});
          const t=L.towers[L.ti[c]];L.hc[c]=b;L.tc[c]=t.ht*(1+.06*noise((d-t.c)*5+t.n,3));
        }
      }
    });
    const shadows=[];
    for(const L of layers)if(!L.rim)for(const t of L.towers){
      const X=(L.cx-x0)*L.z/f+t.c;shadows.push({z:L.z,l:X-t.a,r:X+t.a,L:t.hb/tanE,tb:t.cw+t.b,Lt:t.ht/tanE,n:t.n,k:exp(-L.z*.06)});
    }
    function rock(L,x,y,i){
      const e=max(0,(L.base-y)/L.S),band=L.S*2.6/v.strata,E=e*v.strata/2.6,ps=L.S*s;let t,foot=0;
      if(L.rim)t=.44+.05*noise(x*.02,e*3)+.05*nd(floor(E),41)*sat(band/4-.6);
      else{
        const c=i-L.i0,tw=L.towers[L.ti[c]],Hb=L.hc[c],ht=L.tc[c],u=(x-L.cx)/L.S-tw.c;
        const sc=E+.4*sin(E*.7)+.2*sin(E*1.9+2)+.1*noise(u*1.4+tw.n,e*.6),bi=floor(sc),fr=sc-bi,hv=nd(bi,41),lw=1.3/band,bp=band*s,lv=sat(band/7-.6);
        const st=(.075*hv+(hv>.5?.05:0))*sat(band/4-.6)+.03*noise(u*3+tw.n,sc*4)*sat(band/10-.5)
          -(hv>-.3?lv:0)*(.05*smooth(sat(1-fr/.16))+.09*sat((lw-fr)*bp+.5))+(nd(bi+1,41)>-.3?.07*lv*sat((fr-1+lw)*bp+.5):0);
        const gf=sat(ps*.028-.5),grain=gf>0?.03*noise(u*36+tw.n,e*11)*gf:0;
        if(e<ht){
          const g=u/(tw.a+tw.cw+(1-e/ht)*tw.b);
          t=.3+.09*sat(.5+u*L.sg/(tw.a+tw.b))+.5*st+grain+.05*noise(g*19+tw.n,e*1.2)*sat(ps*.04-.5)-.05*(1-e/ht);
          foot=sat(1-e/(.18*ht));
        }else{
          const qw=tw.a-u*L.sg,sw=min(.5*tw.a,.2)*(1+.3*nd(bi,tw.n*2|0)+.06*noise(e*9,tw.n)),cap=sat(1-(Hb-e)/(.06*tw.hb));
          const streak=-.08*sat(noise(u*15+tw.n,e*.9)*5-.8)*sat(ps*.033-.5)*(.4+.6*sat(1-(Hb-e)/(.7*tw.hb)))+.035*noise(u*3+tw.n,11);
          t=qw<sw?.65+st*.7+grain+.06*e/tw.hb:.4+st+streak+grain-.1*sat((qw-2*tw.a+.2)/.2)+.08*(e/tw.hb-.5)-.06*cap;
          const rl=(Hb-e)*ps;if(rl<14)t+=L.rl*exp(-rl/2.5);
        }
      }
      tone(t);
      const a=L.hz,m=L.rim||e>2?0:L.mi*exp(-e/.3),q=a+(1-a)*m,k=i*3;
      Q[0]=mix(Q[0],hz[k],q);Q[1]=mix(Q[1],hz[k+1],q);Q[2]=mix(Q[2],hz[k+2],q);
      if(foot>0){const a=Q[0],b=Q[1],c=Q[2];ground(x,max(y,L.base+.5),i,shadows,1);foot*=.85;Q[0]=mix(a,Q[0],foot);Q[1]=mix(b,Q[1],foot);Q[2]=mix(c,Q[2],foot)}
    }
    let row=[],gy=-1,gz=1,gp=1,gg=0,Xr=0,dr=0,sl=0,wr=0,bk=0,rf=0;
    function ground(x,y,i,list,lite){
      let z,py,gl;
      if(lite){z=f/max(y-hy,.01);py=f/(z*z);gl=.25*exp(-(y-hy)/70)}
      else{
        if(y!==gy){
          gy=y;gz=f/max(y-hy,.01);gp=f/(gz*gz);gg=.25*exp(-(y-hy)/70);
          if(v.river){const c=pow(gz,.35);Xr=river(gz);dr=(river(gz*1.01)-Xr)/(gz*.01);sl=sqrt(1+dr*dr);wr=.07*(1+.35*sin(rk*Math.log(gz)*.7+rp))*c;bk=.03*c;rf=sat((24-gz)/10)}
        }
        z=gz;py=gp;gl=gg;
      }
      const X=(x-x0)*z/f;
      const h0=noise(X*.9+5,z*.9),fa=sat(py/6-.3);let t=.3+(.05*h0+.65*(h0-noise(X*.9+5,z*.9+.12)))*fa+.03*noise(X*1.5,z*7)*sat(py/20-.15)+gl*gx[i];
      let sh=0,rv=0,dist=9;
      for(let q=0;q<list.length;q++){
        const o=list[q],dz=o.z-z,soft=.05+dz*.06;if(dz<=0||dz>o.L||X<o.l-o.tb-soft-.1*dz||X>o.r+o.tb+soft+.1*dz)continue;
        const wd=o.tb*(1-sqrt(sat(dz/o.Lt))),Xn=X+.06*dz*(lite?noise(z*2+o.n,3):o.wb);
        sh=max(sh,smooth(sat((Xn-o.l+wd)/soft+.5))*smooth(sat((o.r+wd-Xn)/soft+.5))*smooth(sat((o.L-dz)/(o.L*.5)))*o.k);
      }
      t=mix(t,.14,sh*.7);
      if(v.river&&!lite&&rf>0){
        const g=abs(X-Xr),kp=f*s/(z*sqrt(1+(X-z*dr)**2)),u=g*kp,hw=wr*sl*kp;dist=g/sl;
        t*=1-.16*sat(((wr+bk*(1.2+noise(z*9,X*3)))*sl-g)*kp+.5);
        rv=sat(min(u+.5,hw)-max(u-.5,-hw))*rf;
      }
      if(z<3.2&&rv<1&&!lite){
        const cl=.1-.9*noise(X*.7+3,z*.7),gi=floor(X/.1),g0=floor(z/.1),fd=sat((3.2-z)/1.2);let bt=-1,ba=0,bs=0;
        for(let gj=g0+1;gj>=g0-1;gj--){
          if(nd(gi,gj+300)<(dist<wr+.3?-.9:cl))continue;
          const bz=(gj+.3+.25*nd(gi,gj+600))*.1,rw=.016+.008*nd(gi,gj+1200),bw=(gi+.5+.38*nd(gi,gj+900))*.1,rs=rw*f/bz,q=(bz-z)*tanE/(rw*.9);
          if(gj>=g0&&q>0&&q<1)bs=max(bs,(1-q)*sat((rw*(1-.5*q)-abs(X-bw))*f/z*s*.5+.5));
          if(gj<=g0&&bt<0){
            const dx=(x-x0-bw*f/bz)/rs,dy=(f/z-f/bz)/rs+.5,k=nd(gi,gj),ex=dx-.45*k,ey=dy+.3,dd=min(sqrt(dx*dx+dy*dy*2.2),1.25*sqrt(ex*ex+ey*ey*2.6));
            const a=sat((1-dd)*rs*s*.7+.5)*fd;if(a>0){bt=t*.5+(.05+.14*(1-sh))*sat((dd-.55)*3)*sat(-dy*1.6);ba=a}
          }
        }
        t=mix(t,t*.72,bs*fd*(1-sh));if(bt>=0)t=mix(t,bt,ba);
      }
      tone(t);
      if(rv>0){
        const a=Q[0],b=Q[1],c=Q[2],rx=x+noise(x*.05,y*.4)*6;sky(rx,hy-(y-hy)*.6,-1);
        const rip=.12*noise(X*4,z*45)*sat(py*.011-.5),gl=.6*exp(-(((rx-x0)/(r0*.7+25))**2))*sat(noise(x*.08,y*.9)+.4),dk=.12+rip;
        Q[0]=mix(a,mix(Q[0],RR[0],dk)+gl*(sun[0]-Q[0]),rv);Q[1]=mix(b,mix(Q[1],RR[1],dk)+gl*(sun[1]-Q[1]),rv);Q[2]=mix(c,mix(Q[2],RR[2],dk)+gl*(sun[2]-Q[2]),rv);
      }
      const a=1-exp(-(z-.6)*.07*hk),k=i*3;
      Q[0]=mix(Q[0],hz[k],a);Q[1]=mix(Q[1],hz[k+1],a);Q[2]=mix(Q[2],hz[k+2],a);
    }
    const img=C.createImageData(w,h),data=img.data;
    function scan(j){
      const y=(j+.5)/s,yA=y-.5/s,yB=y+.5/s;
      if(y>hy){const z=f/(y-hy);row=shadows.filter(o=>o.z>z&&o.z-o.L<z);for(const o of row)o.wb=noise(z*2+o.n,3)}
      for(let i=0,k=j*w*4;i<w;i++,k+=4){
        const x=(i+.5)/s,list=cols[i];let acc=0,r=0,g=0,b=0;
        if(yB>ct[i])for(let q=0;q<list.length;q++){
          const L=layers[list[q]];if(yA>=L.bm)continue;
          const o=(i-L.i0)*SS,tp=L.tops,bt=L.bots;let cov=0;
          for(let m=0;m<SS;m++){const d=min(bt[o+m],yB)-max(tp[o+m],yA);if(d>0)cov+=d}
          if(cov<=0)continue;cov=min(1,cov*s/SS);
          rock(L,x,y,i);const a=(1-acc)*cov;r+=a*Q[0];g+=a*Q[1];b+=a*Q[2];acc+=a;if(acc>.999)break;
        }
        if(acc<.999){if(y<hy)sky(x,y);else ground(x,y,i,row,0);const a=1-acc;r+=a*Q[0];g+=a*Q[1];b+=a*Q[2]}
        data[k]=r;data[k+1]=g;data[k+2]=b;data[k+3]=255;
      }
    }
    for(let j=0;j<h;j++)scan(j);
    C.putImageData(img,0,0);
  }
