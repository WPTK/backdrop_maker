  function frost(){
    rect(radial(W/2,H/2,hypot(W,H)*.6,blend(p[0],p[1],.5),p[0]));
    const GW=640,GH=360,cell=3,mode=v.seeds,N=round(v.growth*[.4,.75,1,.8][mode]),stick=(120-v.thick)/100,rg=random(5);
    const occ=new Uint8Array(GW*GH),par=new Int32Array(N+700).fill(-1),px=new Int16Array(N+700),py=new Int16Array(N+700);
    const idx=new Int32Array(GW*GH).fill(-1);
    const seeds=[];
    if(mode==0)seeds.push({x:GW*(.4+.2*rg())|0,y:GH*(.4+.2*rg())|0});
    else if(mode==1)for(let k=0;k<3;k++)seeds.push({x:floor(GW*((k+.5)/3+(rg()-.5)*.12)),y:floor(GH*(.5+(k%2?.2:-.2)+(rg()-.5)*.12))});
    else if(mode==2)for(let k=0;k<6;k++)seeds.push({x:floor(GW*((k%3+.5+(rg()-.5)*.35)/3)),y:floor(GH*((floor(k/3)+.5+(rg()-.5)*.35)/2))});
    else seeds.push({x:GW>>1,y:GH-4,line:true,top:GH-4});
    for(const s of seeds){s.n=0;s.q=0;s.c=1}
    let count=0;
    const CW=GW>>3,CH=GH>>3,coarse=new Uint16Array((CW+2)*(CH+2));
    const put=(x,y,pa)=>{occ[y*GW+x]=1;idx[y*GW+x]=count;px[count]=x;py[count]=y;par[count]=pa;count++;coarse[((y>>3)+1)*(CW+2)+(x>>3)+1]++};
    for(const s of seeds){
      if(s.line)for(let x=3;x<GW-3;x++)put(x,GH-4,x>3?count-1:-1);
      else put(s.x,s.y,-1);
    }
    const dx=[1,-1,0,0,1,1,-1,-1],dy=[0,0,1,-1,1,-1,1,-1];
    let guard=0;const seedCount=count;
    while(count<N+seedCount&&guard++<N*60&&!(mode==3&&seeds[0].top<GH*.3)){
      let s=seeds[0];for(const q of seeds)if(q.n<s.n)s=q;s.n++;
      let x,y,L,kill;
      if(s.line){
        L=GH-4-s.top+10;y=max(3,s.top-12);x=3+rg()*(GW-6);kill=L*3+20;
      }else{
        const rms=sqrt(s.q/s.c);L=rms*1.5+8;kill=L*2.4+10;const a0=rg()*T;x=s.x+cos(a0)*L;y=s.y+sin(a0)*L;
      }
      for(let it=0;it<6000;it++){
        const ix=round(x),iy=round(y);
        if(ix<2||iy<2||ix>=GW-2||iy>=GH-2)break;
        const ddx=x-s.x,ddy=y-s.y;
        if(s.line){if(y>GH-3||y<s.top-40)break}
        else if(ddx*ddx+ddy*ddy>kill*kill)break;
        let nb=-1;
        for(let q=0;q<8;q++){const j=idx[(iy+dy[q])*GW+ix+dx[q]];if(j>=0){nb=j;break}}
        if(nb>=0&&!occ[iy*GW+ix]&&rg()<stick){
          put(ix,iy,nb);
          if(s.line)s.top=min(s.top,iy);else{s.q+=ddx*ddx+ddy*ddy;s.c++}
          break;
        }
        const cx=(ix>>3)+1,cy=(iy>>3)+1,ci=cy*(CW+2)+cx;
        const busy=coarse[ci]+coarse[ci-1]+coarse[ci+1]+coarse[ci-CW-2]+coarse[ci+CW+2]+coarse[ci-CW-3]+coarse[ci-CW-1]+coarse[ci+CW+1]+coarse[ci+CW+3];
        if(!busy){const a=rg()*T;x+=cos(a)*7;y+=sin(a)*7}
        else{const q=floor(rg()*8);x+=dx[q];y+=dy[q]}
      }
    }
    const nb=28,per=Math.ceil(count/nb),gl=v.glow/100;
    C.globalCompositeOperation=rgb(p[0]).reduce((a,b)=>a+b,0)>384?'source-over':'lighter';
    C.lineCap='round';
    for(let b=0;b<nb;b++){
      const t=b/(nb-1),col=shade(.1+.9*t),i0=b*per,i1=min(count,i0+per);
      C.beginPath();
      for(let i=i0;i<i1;i++){const q=par[i];if(q<0)continue;C.moveTo(px[q]*cell+1.5,py[q]*cell+1.5);C.lineTo(px[i]*cell+1.5,py[i]*cell+1.5)}
      const w=2.6-1.5*t;
      line(col,w*7,.035*gl);line(col,w*3,.08*gl);line(col,w,.55+.3*t);
    }
    for(let i=max(0,count-1500);i<count;i+=2)circle(px[i]*cell+1.5,py[i]*cell+1.5,1.6,alpha(p[4],.6));
    C.globalCompositeOperation='source-over';
    rect(radial(W/2,H/2,hypot(W,H)*.55,alpha(p[0],0),[.6,alpha(p[0],.1)],alpha(p[0],.6)));
  }
