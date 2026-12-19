  function apollo(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,L=dark?1:-1,hi=dark?p[4]:p[0],R0=v.size*4.3,all=[],ghost=[],discs=[];
    const nx=(a,b,c,d)=>{const k=2*(a.k+b.k+c.k)-d.k;return {k,x:(2*(a.k*a.x+b.k*b.x+c.k*c.x)-d.k*d.x)/k,y:(2*(a.k*a.y+b.k*b.y+c.k*c.y)-d.k*d.y)/k}};
    function gasket(cx,cy,G,rot,list=all,rmin=max(1.6,G*.42*.555**v.depth)){
      const a=pick(.3,.7),r3=(1-a)*pick(.42,1),d2=1-a,d3=1-r3,k2=1/a,k3=1/r3;
      const ph=Math.acos(max(-1,min(1,(d2*d2+d3*d3-(a+r3)**2)/(2*d2*d3))))*sign();
      const O={k:-1,x:0,y:0},A={k:k2,x:d2,y:0},B={k:k3,x:d3*cos(ph),y:d3*sin(ph)};
      const k4=k2+k3-1+2*sqrt(max(0,k2*k3-k2-k3));
      const pr=k2*k3*(A.x*B.x-A.y*B.y),pi=k2*k3*(A.x*B.y+A.y*B.x),m=hypot(pr,pi);
      const sr=sqrt((m+pr)/2),si=(pi<0?-1:1)*sqrt(max(0,(m-pr)/2));
      let D=null;
      for(const g of [1,-1]){
        const x=(k2*A.x+k3*B.x+2*g*sr)/k4,y=(k2*A.y+k3*B.y+2*g*si)/k4,e=abs(hypot(x-A.x,y-A.y)-a-1/k4);
        if(!D||e<D.e)D={k:k4,x,y,e};
      }
      const cs=cos(rot),sn=sin(rot),add=c=>list.push({x:cx+G*(c.x*cs-c.y*sn),y:cy+G*(c.x*sn+c.y*cs),r:G/c.k,R:G});
      const rec=(a,b,c,d)=>{
        for(const [X,Y,Z] of [[a,b,c],[b,c,a],[c,a,b]]){
          const n=nx(Y,Z,d,X);if(G/n.k<rmin)continue;add(n);rec(Y,Z,d,n);
        }
      };
      const q=[O,A,B,D];add(A);add(B);add(D);
      for(let i=0;i<4;i++){
        const o=q.filter((_,j)=>j!==i),n=nx(o[0],o[1],o[2],q[i]);
        if(G/n.k>=rmin){add(n);rec(o[0],o[1],o[2],n)}
      }
    }
    const grand=R()<.36,M=grand?R0*1.4:R0,n=grand?floor(R()*1.8):1+floor(R()*2.7),bubbles=[[0,0,M]],turn=sign(),split=n>1&&random(91)()<.45;
    let a=0,r=M*(grand?pick(.24,.33):pick(.34,.47)),w=0,m=1e-9;
    for(let i=0;i<n;i++,r*=pick(.4,.6)){
      if(split&&i==1){a=P+pick(-.5,.5);r*=1.3}
      else if(i){const q=bubbles[i][2];a+=turn*Math.acos(((M+q)**2+(M+r)**2-(q+r)**2)/(2*(M+q)*(M+r)))}
      bubbles.push([a,M+r,r]);w+=a*r;m+=r;
    }
    const a0=(R()<.5?0:P)+pick(-.4,.4)-(split?0:w/m);
    for(let i=1;i<=n;i++){const [a,d]=bubbles[i];bubbles[i][0]=d*cos(a+a0);bubbles[i][1]=d*sin(a+a0)}
    const box=[0,1].map(k=>[min(...bubbles.map(b=>b[k]-b[2])),max(...bubbles.map(b=>b[k]+b[2]))]);
    const ox=960+(n?pick(-90,90):sign()*pick(200,300))-(box[0][0]+box[0][1])/2,oy=540+pick(-40,40)-(box[1][0]+box[1][1])/2;
    rect(radial(ox,oy,1500,shade(.2),p[0]));
    halo(ox,oy,R0*2,p[2],.2);
    gasket(ox+pick(-500,500),oy+pick(-300,300),1500,R()*T+v.tilt*rad,ghost,6);
    for(const {x,y,r} of ghost)if(x+r>0&&x-r<W&&y+r>0&&y-r<H){C.beginPath();C.arc(x,y,r,0,T);line(p[2],max(1.2,1.6*min(1.5,sqrt(r/60))),.16)}
    for(const [x,y,r] of bubbles){gasket(x+ox,y+oy,r,R()*T+v.tilt*rad);discs.push([x+ox,y+oy,r])}
    for(const [x,y,r] of discs){
      halo(x+r*.05,y+r*.1,r*1.3,dark?'#000000':p[4],.55);
      circle(x,y,r,radial(x,y,r,blend(p[0],p[1],.45),blend(p[0],p[1],.2)));
    }
    all.sort((a,b)=>b.r-a.r);
    const j=random(57),ch=[p[0],p[1],p[2],p[4],p[3]],at=[0,.3,.6,.86,1.01];
    const tone=t=>{t=sat(t);let i=0;while(t>at[i+1])i++;return blend(ch[i],ch[i+1],(t-at[i])/(at[i+1]-at[i]))};
    const gold=(x,y,r)=>linear(x-r,y-r,x+r,y+r,blend(p[3],p[4],.55),[.4,p[3]],blend(p[3],p[0],.4));
    for(const c of all){
      const {x,y,r}=c,u=sat(Math.log(c.R/r)/Math.log(c.R/1.6)),lit=((ox-x)*.55+(oy-y)*.83)/R0;
      const t=.4-.28*v.shade/100+1.15*u**1.25*v.shade/100+.16*(j()-.5)*(1-u)+.06*lit,col=tone(t);
      if(r*s<1.3)circle(x,y,r,col);
      else{
        circle(x,y,r,stops(C.createRadialGradient(x-.25*r,y-.3*r,0,x,y,r),[tone(t+.12*L),[.7,col],tone(t-.24*L)]));
        C.globalCompositeOperation=dark?'screen':'source-over';
        if(v.glow){const g=tone(t+.36*L);circle(x,y,r,radial(x+.08*r,y+.12*r,r*.92,alpha(g,.42),[.45,alpha(g,.18)],alpha(g,0)))}
        if(r*s>6){
          const sp=k=>linear(x-r*.86,y+r*.16,x+r*.06,y-r*.86,alpha(hi,0),[.45,alpha(hi,k)],alpha(hi,0));C.beginPath();C.arc(x,y,r*.86,P*1.04,P*1.5);line(sp(.1),r*.1);line(sp(.45),r*.022);
          const g=tone(t+.3*L);C.beginPath();C.arc(x,y,r*.9,P*.08,P*.5);line(linear(x+r*.9,y,x,y+r*.9,alpha(g,0),[.5,alpha(g,.3)],alpha(g,0)),r*.06);
        }
        C.globalCompositeOperation='source-over';
      }
      if(r>2){C.beginPath();C.arc(x,y,r,0,T);line(r*s>5?gold(x,y,r):p[3],v.outline*min(1.3,max(.4,sqrt(r/70))),1)}
    }
    for(const [x,y,r] of discs){
      const w=v.outline*min(1.6,sqrt(r/120));
      C.beginPath();C.arc(x,y,r+w*.6,0,T);line(gold(x,y,r),w*1.8,1);
      C.beginPath();C.arc(x,y,r+w*1.5,0,T);line(blend(p[3],p[0],.5),w*.35,.8);
    }
  }
