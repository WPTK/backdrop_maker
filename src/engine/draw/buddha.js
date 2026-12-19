  function buddha(){
    const ceil=Math.ceil,flip=sign(),M=v.depth,nL=40,k=3.3*v.scale,th=v.tilt*rad,cs=cos(th),sn=sin(th),rc=-.5,gl=v.glow/100,off=pick(-1,1);
    const X0=round((960+250*off*abs(off))*s)/s,Y0=round(pick(515,535)*s)/s,rf=s>.7?.75:1,sb=s*rf,ks=k*sb,ph=pick(0,T),ph2=pick(0,T);
    rect(radial(X0,Y0-40,1150,shade(.035),p[0]));
    for(let i=0;i<4;i++)halo(pick(0,W),pick(0,H),pick(400,850),p[1+i%3],pick(.04,.09));
    // stars thin out towards the figure and never show through it
    if(v.stars){const r=random(482),sa=rgb(p[0]).reduce((a,b)=>a+b)<430?1:.5;for(let i=0,m=.45/s;i<1800;i++){const x=r()*W,y=r()*H,b=r(),z=r(),a=r(),u=((x-X0)*cs+(y-Y0)*sn)/k,w=((y-Y0)*cs-(x-X0)*sn)/k,f=smooth(sat(min((hypot(u,w-.15)-.85)/.5,(abs(u)-.04)/.12+max(0,abs(w+1.1)-.5)*9)));
      if(f>0){circle(x,y,max(m,.6+1.3*b**4),alpha(z<.2?p[3]:z<.3?p[2]:p[4],(.25+.6*a)*f*sa));if(b>.993){halo(x,y,18,p[4],.3*f);circle(x,y,1.7,alpha(p[4],f))}}}}
    halo(X0,Y0,k*2.6,p[1],.1*gl);
    // figure frame at device resolution (3/4 of it on large canvases): x = imaginary part (mirror symmetric), y = real part, head (negative real) at the top
    let e=0,r0=2.05,r1=-2.05;
    for(const [x,y] of [[0,0],[W,0],[0,H],[W,H]]){const dx=x-X0,dy=y-Y0,u=dx*cs+dy*sn,w=dy*cs-dx*sn;e=max(e,abs(u)/k);r0=min(r0,w/k+rc);r1=max(r1,w/k+rc)}
    r0=rc+floor((max(r0,-2.05)-rc)*ks)/ks;
    const hx=ceil(min(e,1.8)*ks),nx=2*hx,ny=ceil((min(r1,1.3)-r0)*ks),n=nx*ny;
    const L=new Float32Array(n),PQ=new Float32Array(2*n),ox=new Float64Array(M+2),oy=new Float64Array(M+2);
    const q=canvas.width*canvas.height/230400,a1=.7548776662466927,a2=.5698402909980532,re0=-2,rw=2.6,iw=1.25,A=rw*iw;
    const inside=(x,y)=>{const t=(x-.25)**2+y*y;return t*(t+x-.25)<.25*y*y||(x+1)**2+y*y<.0625};
    function orbit(cx,cy,lim){
      let x=0,y=0,i=0,sx=0,sy=0,next=8;
      for(;i<lim;i++){
        const t=x*x-y*y+cx;y=2*x*y+cy;x=t;if(x*x+y*y>4)return i;ox[i]=x;oy[i]=y;
        if(i===next){sx=x;sy=y;next*=2}else if(abs(x-sx)+abs(y-sy)<1e-4)return lim+1;
      }
      return lim+1;
    }
    function splat(m,wa,wb){
      for(let i=0;i<m;i++){
        const X=oy[i]*ks+hx,Y=(ox[i]-r0)*ks;
        if(X>=0&&X<nx&&Y>=0&&Y<ny){const o=(Y|0)*nx+(X|0);if(wb<0)L[o]+=wa;else{PQ[2*o]+=wa;PQ[2*o+1]+=wb}}
      }
    }
    // coarse escape map of the upper half plane: where short and long orbits start
    const g=128,gx=ceil(rw*g),gy=ceil(iw*g),cn=new Int32Array((gx+1)*(gy+1)),Mm=min(M,300),wL=new Uint8Array(gx*gy),wH=new Uint8Array(gx*gy);
    for(let j=0;j<=gy;j++)for(let i=0;i<=gx;i++)cn[j*(gx+1)+i]=inside(re0+i/g,j/g)?Mm+1:orbit(re0+i/g,j/g,Mm);
    for(let j=0;j<gy;j++)for(let i=0;i<gx;i++){
      let hi=0,inn=0,cnt=0,own=0,oh=0;
      for(let b=-1;b<=2;b++)for(let a=-1;a<=2;a++){
        const I=i+a,J=abs(j+b);if(I<0||I>gx||J>gy)continue;
        const c=cn[J*(gx+1)+I];cnt++;hi=max(hi,c);if(c>Mm)inn++;if(a>=0&&a<2&&b>=0&&b<2){if(c>Mm)own++;oh=max(oh,c)}
      }
      if(inn<cnt){wL[j*gx+i]=hi>=5;wH[j*gx+i]=own<4&&(own||oh>nL*.4)}
    }
    const rr=random(71),ramp=Array.from({length:nL+1},(_,i)=>smooth(sat((i-4)/16)));
    let u1=rr(),u2=rr(),TL=round(1.9e5*rf*q**.68*(1+(min(q,36)/36)**2*.8)*max(1,q/36)**.32),TH=0,SP=1;
    // short orbits: the smoky outer wings. The quasi-random sequence picks the cell, the point in it is random (a lattice of c prints moiré)
    for(let i=0;i<TL;i++){
      u1+=a1;if(u1>=1)u1-=1;u2+=a2;if(u2>=1)u2-=1;
      const I=u1*gx|0,J=u2*gy|0;if(!wL[J*gx+I])continue;
      const cx=re0+(I+rr())*rw/gx,cy=(J+rr())*iw/gy;if(inside(cx,cy))continue;
      const m=orbit(cx,cy,nL);if(m>4&&m<=nL)splat(m,ramp[m],-1);
    }
    // long orbits from cells along the boundary of the set: body, filaments and lattice. Orbits of c near the real axis form the central column
    for(let acc=0,NH=round(5e4*rf*q**.75*(1+(min(q,36)/36)**2*.8)*max(1,q/36)**.25*(600/M)**.3);acc<NH;){
      TH++;u1+=a1;if(u1>=1)u1-=1;u2+=a2;if(u2>=1)u2-=1;
      const I=u1*gx|0,J=u2*gy|0;if(!wH[J*gx+I])continue;
      acc++;const cx=re0+(I+rr())*rw/gx,cy=(J+rr())*iw/gy;if(inside(cx,cy))continue;
      const m=orbit(cx,cy,M),z=exp(-((cy/.28)**2));if(m>nL&&m<=M){SP+=m;splat(m,z,1-z)}
    }
    const soft=(a,st)=>{
      for(let j=0;j<ny;j++)for(let c=0;c<st;c++){let prev=a[j*nx*st+c];for(let i=0,o=j*nx*st+c;i<nx;i++,o+=st){const cur=a[o];a[o]=(prev+2*cur+(i<nx-1?a[o+st]:cur))/4;prev=cur}}
      for(let i=0;i<nx*st;i++){let prev=a[i];for(let j=0,o=i;j<ny;j++,o+=nx*st){const cur=a[o];a[o]=(prev+2*cur+(j<ny-1?a[o+nx*st]:cur))/4;prev=cur}}
    };
    soft(L,1);soft(PQ,2);
    // density of both half planes -> emission (depth is half normalised out, so it changes detail more than exposure); the wings drift from cool to warm across the figure, the column is rose
    const ex=2**((v.exposure-55)/32),f=A*ks*ks,g0=f/TL*.12,dn=(1.6*TH/SP)**.6,g1=f/TH*.18*dn,g2=f/TH*.3*dn;
    const col=c=>rgb(c).map((x,i)=>(x-rgb(p[0])[i])/255),cool=col(blend(p[1],p[4],.2)),warm=col(p[2]),rose=col(p[3]);
    const gf=max(1,round(14*sb)),gw=ceil(nx/gf)+1,gh=ceil(ny/gf)+1,G=[0,1,2].map(()=>new Float32Array(gw*gh));
    const side=Array.from({length:nx},(_,i)=>(i+.5-hx)/ks),wob=side.map(im=>cos(1.9*im+ph2)),core=side.map(im=>exp(-((im/.35)**2)));
    for(let j=0;j<ny;j++){
      const wave=.4*sin(2.7*(r0+(j+.5)/ks)+ph),gj=(j/gf|0)*gw;
      for(let i=0;i<hx;i++){
        const a=j*nx+i,b=j*nx+nx-1-i;
        let d0=L[a]+L[b],d1=PQ[2*a+1]+PQ[2*b+1],d2=PQ[2*a]+PQ[2*b];
        if(d0+d1+d2===0)continue;
        d0*=g0;d1*=g1;d2*=g2;d0*=sqrt(d0)*ex;d1*=sqrt(d1)*ex;d2*=sqrt(d2)*ex;
        const tot=d0+d1+d2;
        for(let o=a,ii=i;;o=b,ii=nx-1-i){
          const t=smooth(sat(.5+flip*.8*(side[ii]+wave*wob[ii]))),c=core[ii],wt=d0*(1-c*.5)+d1*(1-c)+d2*.12,rt=tot-wt,gi=gj+(ii/gf|0);
          for(let ch=0;ch<3;ch++){const val=(cool[ch]+(warm[ch]-cool[ch])*t)*wt*1.4+rose[ch]*rt;if(ch)PQ[2*o+ch-1]=val;else L[o]=val;G[ch][gi]+=val}
          if(o===b)break;
        }
      }
    }
    // soft glow: blurred emission on a coarse grid (cells of 14 design units); it also bounds the visible figure
    const tmp=new Float32Array(gw*gh),gn=gl*.9/(gf*gf);
    for(const a of G)for(let pass=0;pass<3;pass++){
      for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let t=0;for(let d=-3;d<=3;d++){const X=x+d;if(X>=0&&X<gw)t+=a[y*gw+X]}tmp[y*gw+x]=t/7}
      for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let t=0;for(let d=-3;d<=3;d++){const Y=y+d;if(Y>=0&&Y<gh)t+=tmp[Y*gw+x]}a[y*gw+x]=t/7}
    }
    let bx0=nx,by0=ny,by1=0;
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)if(abs(G[0][y*gw+x])+abs(G[1][y*gw+x])+abs(G[2][y*gw+x])>.006*gf*gf){bx0=min(bx0,x*gf);by0=min(by0,y*gf);by1=max(by1,y*gf+gf)}
    for(const a of G)for(let i=0;i<a.length;i++)a[i]*=gn;
    // composite over the background, tone mapped with a roll-off into the highlight colour
    const img=C.getImageData(0,0,canvas.width,canvas.height),px=img.data,cw=canvas.width,top=rgb(p[4]).map((x,i)=>x-rgb(p[0])[i]),pad=10*gf;
    const U0=max(0,bx0-pad),U1=min(nx-1.001,nx-bx0+pad),V0=max(0,by0-pad),V1=min(ny-1.001,by1+pad),[G0,G1,G2]=G,cr=cs*rf,sr=sn*rf;
    for(let j=0;j<canvas.height;j++){
      const dy=(j+.5)/s-Y0,dx=.5/s-X0;
      let u=(dx*cs+dy*sn)*sb+hx-.5,w=(dy*cs-dx*sn)*sb-(r0-rc)*ks-.5;
      for(let i=0,z=j*cw*4;i<cw;i++,z+=4,u+=cr,w-=sr){
        if(u<U0||w<V0||u>=U1||w>=V1)continue;
        const I=u|0,J=w|0,fx=u-I,fy=w-J,o=J*nx+I,gu=(u+.5)/gf-.5,gv=(w+.5)/gf-.5,GI=max(0,gu|0),GJ=max(0,gv|0),go=GJ*gw+GI,fu=sat(gu-GI),fv=sat(gv-GJ);
        const a=(1-fx)*(1-fy),b=fx*(1-fy),c=(1-fx)*fy,d=fx*fy,a2=(1-fu)*(1-fv),b2=fu*(1-fv),c2=(1-fu)*fv,d2=fu*fv,o2=o+nx,g2=go+gw,e1=2*o,e2=2*o2;
        const r=L[o]*a+L[o+1]*b+L[o2]*c+L[o2+1]*d+G0[go]*a2+G0[go+1]*b2+G0[g2]*c2+G0[g2+1]*d2;
        const gg=PQ[e1]*a+PQ[e1+2]*b+PQ[e2]*c+PQ[e2+2]*d+G1[go]*a2+G1[go+1]*b2+G1[g2]*c2+G1[g2+1]*d2;
        const bb=PQ[e1+1]*a+PQ[e1+3]*b+PQ[e2+1]*c+PQ[e2+3]*d+G2[go]*a2+G2[go+1]*b2+G2[g2]*c2+G2[g2+1]*d2,lum=abs(.3*r+.55*gg+.15*bb)+1e-6,fm=(1-exp(-lum))/lum*255,h=.75*smooth(sat((lum-.9)/3));
        px[z]+=r*fm*(1-h)+top[0]*h;px[z+1]+=gg*fm*(1-h)+top[1]*h;px[z+2]+=bb*fm*(1-h)+top[2]*h;
      }
    }
    C.putImageData(img,0,0);
  }
