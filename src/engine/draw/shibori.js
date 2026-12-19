  function shibori(){
    const st=round(v.style),F=v.size,b=v.bleed*.01,dp=v.depth*.01,ox=pick(0,99),oy=pick(0,99);
    const a=(v.angle+(st===3?pick(-40,-24):0))*rad,ca=cos(a),sa=sin(a),flip=rgb(p[0]).reduce((a,b)=>a+b)>=430;
    const fa=mix(.5,5.5,b),wd=max(mix(1.2,11,b),1.3/s),hw=mix(1.5,18,b)*(st===3?.5:1),cw=max(2.2,1.2/s),len=(x,y)=>sqrt(x*x+y*y);
    const sq=(x,y,r,c)=>{const X=abs(x)-r+c,Y=abs(y)-r+c;return len(max(X,0),max(Y,0))+min(max(X,Y),0)-c};
    const r1=pick(.18,.32),r2=pick(.44,.62),r3=pick(.12,.24),A0=pick(0,2),B0=pick(0,2);
    const board=[
      (x,y)=>sq(x-.5,y-.5,r1,.04),
      (x,y)=>len(x-.5,y-.5)-r1-.05,
      (x,y)=>min(len(x,y)-r2,len(1-x,1-y)-r3),
      (x,y)=>(abs(x-.5)+abs(y-.5))*.7071-r1*.85,
      (x,y)=>min(sq(x,y,r2*.62,.02),len(x-.5,y-.5)-r3*.8),
      (x,y)=>min(min(x,y)-r3*.35,len(x-.5,y-.5)-r1),
      (x,y)=>min(len(x,y-.5),len(x-.5,y))-r2*.55
    ][floor(R()*7)];
    const mg=5.4*hw+2*fa+4,G=80,M=30,lists=Array.from({length:M*M},()=>[]),bursts=[];
    const add=(x,y,r)=>{
      const q=[x,y,r,max(8,round(r/5.5)),R(),round(pick(3,6.4)),R()*50],e=r+mg,X=x*ca-y*sa,Y=x*sa+y*ca;
      if(abs(X)>960+e||abs(Y)>540+e)return;bursts.push(q);
      for(let j=floor((y-e+1200)/G);j<=floor((y+e+1200)/G);j++)for(let l=floor((x-e+1200)/G);l<=floor((x+e+1200)/G);l++)
        if(l>=0&&j>=0&&l<M&&j<M)lists[l+j*M].push(q);
    };
    if(st===2&&R()<.4){
      const d=F*pick(1.25,1.5),r0=d*pick(.36,.42),h=pick(.82,.95);
      for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){
        const x=(i+(j&1)*.5+pick(-.08,.08))*d,y=(j+pick(-.08,.08))*d*h;
        if(abs(x)<1200&&abs(y)<1200)add(x,y,r0*pick(.8,1.12));
      }
    }else if(st===2)for(let i=0,big=1+floor(R()*2.6);i<3000&&bursts.length<400;i++){
      const f=i<big,r=f?F*pick(.8,1.15):F*pick(.3,.62)*(1-.3*i/3000),x=f?pick(-560,560):pick(-1180,1180),y=f?pick(-300,300):pick(-1180,1180);
      if(!bursts.some(q=>(q[0]-x)**2+(q[1]-y)**2<(q[2]+r+F*.45)**2))add(x,y,r);
    }
    const pitch=max(F,105)*.13,lam=F*pick(.6,1.2),zz=pick(.2,.5),ph=pick(.3,.8)*sign(),cs=cos(ph),ss=sin(ph),Pw=F*pick(1.6,2.3);
    const q=max(1/s,1.5),gw=Math.ceil(W/q)+2,gh=Math.ceil(H/q)+2,buf=new Float32Array(gw*gh);
    for(let j=0,o=0;j<gh;j++)for(let i=0;i<gw;i++,o++){
      const x=i*q,y=j*q,X=x-960,Y=y-540,u=X*ca+Y*sa,w=Y*ca-X*sa;
      const un=.66*noise(x*.0021+oy,y*.0025+ox)+.33*noise(x*.0071+ox,y*.0064),n2=noise(x*.13+oy,y*.13+ox);
      let d=1e9,g=0,lk=0,cr=0,n=noise(x*.05+ox,y*.05+oy)+.45*n2,sp=1;
      if(st===1){
        const A=u/F+A0,B=w/F+B0,I=floor(A),J=floor(B),fx=A-I,fy=B-J,tx=I&1?1-fx:fx,ty=J&1?1-fy:fy,U=tx*F*.05,V=ty*F*.05;
        n=.45*n+.6*noise(U*.9+V*.44+ox,V*.9-U*.44+oy)+.3*noise(U*2.1-V*.8+oy,V*2.1+U*.8);
        d=board(tx,ty)*F+F*.03*noise(A*.7+50,B*.7);sp=1+.3*noise(A*.6+20,B*.6+20);
        const cx=(min(fx,1-fx)*F+n)/cw,cy=(min(fy,1-fy)*F+n)/cw;
        g=.2*min(tx,1-tx,ty,1-ty)+.045*(noise(I+40,3)+noise(9,J+70));lk=.16*exp(min(d,0)/(F*.07))*(1+.6*noise(x*.03+oy,y*.03));
        cr=(exp(-cx*cx)*(round(A)&1?.9:.45)+exp(-cy*cy)*(round(B)&1?.9:.45))*2.2/cw;
      }else if(st===2){
        const L=lists[floor((u+1200)/G)+floor((w+1200)/G)*M];
        for(let m=0;m<L.length;m++){
          const c=L[m],dx=u-c[0],dy=w-c[1],rr=dx*dx+dy*dy,R0=c[2];
          if(rr>(R0+mg)**2)continue;
          const rho=sqrt(rr),qn=rho/R0,an=Math.atan2(dy,dx)*c[3]/T+c[4]+.22*noise(qn*2.5+c[6],c[6]),fp=an-round(an),sg=sin(P*fp)**2;
          const cz=9*sat((.2-qn)/.07),sd=abs(fp)*T/c[3]*rho-mix(.3,5,qn*sqrt(qn))+cz,rq=qn*c[5]-.4*sg+.3;
          const rd=qn<.94?abs(rq-round(rq))*R0/c[5]-1.4+cz:9;
          const e=max(rho-R0*(1-.05*sg),R0*.025-rho,-min(sd,rd));
          if(e<d){d=e;lk=.3*min(1,qn)**4}
        }
      }else{
        n=.35*n+.8*noise(u*.012+oy,w*.09);
        const sb=(u*cs+w*ss)/Pw+.25*noise(u*.003+ox,w*.003),kb=floor(sb),fr=min(sb-kb,(1+kb-sb)*6);
        const z=w/pitch+(kb+smooth(sat((sb-kb-.96)*25)))*.37+zz*sin(u/lam+2*noise(u*.002+ox,w*.004))+2.2*noise(u*.001+oy,w*.004+ox)+.12*noise(u*.05+ox,w*.025);
        d=(abs(z-round(z))-.1-.2*fr*fr-.07*noise(u*.02+oy,w*.05))*pitch;
        g=.2*fr-.08;sp=.6;
      }
      const e=d+fa*n*sp,wv=smooth(sat(.5-e/(wd*sp))),ex=max(0,e)/(hw*sp*(.35+sat(.5+.9*n2))),au=ex<6?exp(-ex):0;
      const dye=mix(.52,.04,dp)+un*mix(.17,.08,dp)+g*(1-.4*dp),wt=.985-.05*(un+1)-lk-.2*exp(min(e,0)/(wd*sp+2))*(1-dp*.4);
      let t=mix(dye+(wt-dye)*.55*au,wt,wv);
      if(v.weave)t+=.03*(noise(x*.006+ox,y*.11)+noise(x*.11,y*.006+oy))*(1-.5*wv);
      buf[o]=mix(t,.55,.32*min(1,cr));
    }
    const ww=canvas.width,wh=canvas.height,img=C.createImageData(ww,wh),data=img.data,f=1/(s*q),k=T/4,fine=v.weave?.04*sat(s*2-1):0;
    const col=fn=>Float32Array.from({length:ww},(_,i)=>fn((i+.5)/s)),cx=col(x=>cos(x*k)+.8*noise(round(x/4),5)),hx=col(x=>cos(x*k/2));
    for(let y=0,o=0;y<wh;y++){
      const Y=(y+.5)*f,j=floor(Y),fy=Y-j,yu=(y+.5)/s,cy=cos(yu*k)+.8*noise(9,round(yu/4)),hy=cos(yu*k/2);
      for(let x=0;x<ww;x++,o+=4){
        const X=(x+.5)*f,i=floor(X),fx=X-i,m=i+j*gw,t0=buf[m]+(buf[m+1]-buf[m])*fx,t1=buf[m+gw]+(buf[m+gw+1]-buf[m+gw])*fx;
        let t=t0+(t1-t0)*fy;
        if(fine)t+=fine*(1-.5*t)*(hx[x]*hy>0?cx[x]:cy);
        const c=rgbRamp[round(512*sat(flip?1-t:t))];
        data[o]=c[0];data[o+1]=c[1];data[o+2]=c[2];data[o+3]=255;
      }
    }
    C.putImageData(img,0,0);
  }
