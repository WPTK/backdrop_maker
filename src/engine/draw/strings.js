  function strings(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,N=v.pins,wt=v.weight,tilt=v.tilt*rad;
    const side=sign(),hx=960+side*pick(210,400),hy=540+pick(-60,60),hr=pick(360,420);
    const lum=c=>rgb(c).reduce((a,b,i)=>a+b*[.21,.72,.07][i],0),amp=min(1,35/max(1,abs(lum(p[1])-lum(p[0]))));
    field((x,y)=>{const d=hypot((x-hx)/1250,(y-hy)/880);return amp*(.015+.15*exp(-d*d*2.4)+.03*fbm(x/300,y/300,3))});
    const kinds=['rose','stitch','whirl','table'].map(k=>[R(),k]).sort((a,b)=>a[0]-b[0]).map(e=>e[1]);
    if(kinds[0]=='rose')kinds.push(kinds.shift());
    kinds.splice(R()<.55?1:3,0,'sweep');
    const sizes=[pick(215,265),pick(150,200),pick(120,165),pick(150,210),pick(115,150)],cy=R()<.5?0:H,ey=cy?-1:1,ex=side>0?1:-1,cx=side>0?0:W;
    const hc=R()<.65?3:2,figs=[['table',hx,hy,hr,v.factor,R()*T,p[hc],N]],used=kinds.slice(0,v.figures-1),pins=[];
    const sw=random(69),ins=mix(62,84,sw()),L1=mix(.4,.54,sw())*W,L2=mix(.58,.8,sw())*H,room=[...figs];
    for(let t=0;t<=1;t+=.05)room.push([0,cx+ex*(ins+L1*t*t),cy+ey*(ins+L2*(1-t)*(1-t)),0]);
    for(let j=1;j<v.figures;j++){
      const k=used[j-1],r=sizes[j-1];
      let best=null,score=-1e9,d=(hr+r*(k=='stitch'?.5:1))*pick(.7,.85);
      for(let c=0;c<40&&score<(j==1?20:1e9);c++){
        const a=(side>0?P:0)+pick(-.9,.9),x=j>1?pick(r+50,W-r-50):min(W-r-50,max(r+50,hx+cos(a)*d)),y=j>1?pick(r+50,H-r-50):min(H-r-50,max(r+50,hy+sin(a)*d));
        const u=max(0,ex*(x-cx)-ins),w=max(0,ey*(y-cy)-ins);
        const q=min(...room.slice(j>1?0:1).map(f=>hypot(x-f[1],y-f[2])-r-f[3]))-(sqrt(u/L1)+sqrt(w/L2)<1?1e3:0);
        if(q>score){score=q;best=[x,y]}
      }
      const ks=[2,3,4,5].filter(n=>n!=v.factor),f=[k,best[0],best[1],r,ks[floor(R()*ks.length)],R()*T,p[j%2?5-hc:hc],round(N*.6)];
      figs.push(f);if(k!='sweep')room.push(f);
    }
    const base=.8*pow(200/N,.3)*pow(1.5/wt,.4),pt=(x,y,r,a)=>[x+r*cos(a),y+r*sin(a)],ink=(c,t)=>blend(c,p[4],.55-.55*abs(2*t-1));
    const glow=dark?.045:.015,hi=dark?blend(p[4],'#ffffff',.6):p[4];
    C.globalCompositeOperation=dark?'screen':'multiply';
    const thread=(A,B,c,a)=>{
      C.beginPath();C.moveTo(A[0],A[1]);C.lineTo(B[0],B[1]);
      line(c,wt*5,glow*a);line(c,wt,a*base);line(hi,wt*.35,a*base*.25);
    };
    figs.forEach(([k,x,y,r,m,a0,c,n],j)=>{
      const a=a0+tilt*(j%2?-1:1),P0=[],rr=random(70+j);
      if(k=='table'){
        for(let i=0;i<n;i++)P0.push(pt(x,y,r,a+i*T/n));
        for(let i=0;i<n;i++){const t=i/n,e=(i*m)%n;if(e!=i)thread(P0[i],P0[e],ink(c,.5+.5*cos(T*t)),.85)}
      }else if(k=='rose'){
        const q=min(24,max(10,round(N/12)));
        for(let i=0;i<q;i++)P0.push(pt(x,y,r,a+i*T/q));
        for(let i=0;i<q;i++)for(let e=i+1;e<q;e++){const d=min(e-i,q-e+i)/q*2;thread(P0[i],P0[e],ink(c,1-d),.5*min(1,16/q))}
      }else if(k=='stitch'){
        const sp=4+floor(rr()*4),q=max(8,round(N/9)),arms=[];
        for(let i=0;i<sp;i++){const b=a+i*T/sp,L=[];for(let e=1;e<=q;e++)L.push(pt(x,y,r*e/q,b));arms.push(L)}
        for(let i=0;i<sp;i++){const A=arms[i],B=arms[(i+1)%sp];for(let e=0;e<q;e++)thread(A[e],B[q-1-e],ink(c,e/q),.8)}
        P0.push(...arms.flat(),[x,y]);
      }else if(k=='whirl'){
        const sp=3+floor(rr()*4),g=mix(.07,.11,rr()),q=max(10,round(N/7));let V=regular(x,y,r,sp,a);if(rr()<.5)V.reverse();P0.push(...V);
        for(let l=0;l<q;l++){
          for(let i=0;i<sp;i++)thread(V[i],V[(i+1)%sp],ink(c,l/q),.8);
          V=V.map((A,i)=>{const B=V[(i+1)%sp];return [mix(A[0],B[0],g),mix(A[1],B[1],g)]});
        }
      }else{
        const q=max(14,round(N/6)),A=[],B=[];
        for(let i=1;i<=q;i++){A.push([cx+ex*(ins+L1*i/q),cy+ey*ins]);B.push([cx+ex*ins,cy+ey*(ins+L2*i/q)])}
        for(let i=0;i<q;i++)thread(A[i],B[q-1-i],ink(c,i/q),.5);
        P0.push(...A,...B,[cx+ex*ins,cy+ey*ins]);
      }
      pins.push(...P0.filter(([x,y])=>pins.every(([X,Y])=>abs(X-x)>6||abs(Y-y)>6)));
    });
    C.globalCompositeOperation='source-over';
    if(v.nails)for(const [x,y] of pins){
      circle(x+1.4,y+1.9,3.6,alpha(dark?'#000000':p[4],.4));
      circle(x,y,3.3,radial(x-1.1,y-1.1,3.9,blend(p[4],'#ffffff',.5),p[4],blend(p[4],p[1],.6)));
    }
  }
