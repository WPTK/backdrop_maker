  function harmonograph(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,nf=v.figures,damp=v.damping/100,det=v.detune/100,wt=v.weight/100;
    C.fillStyle=radial(W*.5,H*.5,W*.8,blend(p[0],p[1],.5),p[0]);C.fillRect(0,0,W,H);
    const hr=random(5),rr=(a,b)=>a+(b-a)*hr();
    const sets=[[2,3],[3,4],[1,2],[4,5],[5,6],[3,5],[2,5],[3,7],[4,7],[5,7],[5,8],[1,3],[7,9],[3,8]];
    const figs=[[.5,.5,.5],[.2,.3,.27],[.8,.7,.27],[.81,.28,.22],[.19,.73,.22]];
    C.globalCompositeOperation=dark?'lighter':'source-over';
    for(let f=0;f<nf;f++){
      const big=f===0,size=H*figs[f][2]*(big?1.5:1.35)*(nf===1?1.25:1),cx=W*figs[f][0],cy=H*figs[f][1];
      const st=sets[floor(hr()*sets.length)],sg=hr()<.5?-1:1;
      const e1=rr(.004,.012)*det*sg,e2=rr(.004,.012)*det*-sg;
      const fq=[st[0],st[0]*(1+e1),st[1],st[1]*(1+e2)];
      const ph=[rr(0,T),rr(0,T),rr(0,T),rr(0,T)],d0=rr(.0045,.0075)*damp*(big?.8:1);
      const dm=[d0,d0,d0*rr(1,1.1),d0*rr(1,1.1)];
      const t1=min(2400,Math.log(10)/d0),dt=.02;
      const B=rr(.1,.26),A=.5-B;
      for(let pass=0;pass<(v.glow?2:1);pass++){
        const ofs=pass?1.1:0;let n=0,t0=0;
        C.beginPath();
        for(let t=0;t<t1;t+=dt){
          const x=(A+B)*sin(fq[0]*t+ph[0])*exp(-dm[0]*t)+B*sin(fq[1]*t+ph[1])*exp(-dm[1]*t);
          const y=(A+B)*sin(fq[2]*t+ph[2])*exp(-dm[2]*t)+B*sin(fq[3]*t+ph[3])*exp(-dm[3]*t);
          const X=cx+x*size+ofs,Y=cy+y*size+ofs;
          n?C.lineTo(X,Y):C.moveTo(X,Y);n++;
          if(n>1200){
            const env=exp(-d0*t);
            line(shade(.5+.5*env),(pass?1.5:.9)*wt,(pass?.08:(big?.5:.42))*(.2+.8*env*env)*(dark?1:3));
            C.beginPath();C.moveTo(X,Y);n=0;
          }
        }
      }
    }
    C.globalCompositeOperation='source-over';
  }
