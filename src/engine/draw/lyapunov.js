  function lyapunov(){
    // exponent grid at a fixed 640 x 360, smoothed when scaled; the window is the best of 14 seeded candidates
    const seqs=['AB','AABAB','ABBAB','BBAAB','BBBBBBAAAAAA','ABABB'],rr=random(23);
    const sIdx=v.seq>0?v.seq-1:floor(rr()*seqs.length),seq=[...seqs[sIdx]].map(ch=>ch==='A'?1:0),n=seq.length;
    const zoom=v.zoom/100,dark=v.chaos/100,relief=v.relief/100,LW=640,LH=360,Log=Math.log;
    const calc=(a0,b0,wa,wb,gw,gh,out)=>{
      for(let j=0;j<=gh;j++)for(let i=0;i<=gw;i++){
        const A=min(3.999,a0+wa*i/gw),B=min(3.999,b0+wb*j/gh);
        let x=.5,sum=0;
        for(let k=0;k<40;k++){const r=seq[k%n]?A:B;x=r*x*(1-x)}
        for(let k=0;k<100;k++){const r=seq[k%n]?A:B,d=abs(r*(1-2*x));sum+=Log(d>1e-9?d:1e-9);x=r*x*(1-x)}
        let l=sum/100;if(!isFinite(l)||l<-6)l=-6;out[j*(gw+1)+i]=l>0?0:l;
      }
    };
    let best=null,bs=-1,bq=null;
    for(let t=0;t<22;t++){
      const ca=2.5+1.0*rr(),cb=2.5+1.2*rr(),wa=1.6,wb=.9,q=new Float32Array(65*37);
      calc(ca-wa/2,cb-wb/2,wa,wb,64,36,q);
      let st=0,ge=0,fl=0;
      for(let j=0;j<36;j++)for(let i=0;i<64;i++){const k=j*65+i,s0=q[k]<-.03;if(s0)st++;if(s0!==(q[k+1]<-.03))fl++;if(s0!==(q[k+65]<-.03))fl++;ge+=Math.min(.3,abs(q[k+1]-q[k]))+Math.min(.3,abs(q[k+65]-q[k]))}
      const fr=st/2304,sc=(ge/2304-1.2*fl/4608)*(1-1.4*abs(fr-.58))*(.35+1.3*rr());
      if(sc>bs||!best){bs=sc;best=[ca,cb];bq=q}
    }
    // zooming heads for the busiest spot of the chosen window, so a close view keeps its detail
    let fx0=32,fy0=18,fb=-1;
    for(let j=4;j<32;j++)for(let i=6;i<58;i++){
      let e=0;for(let dj=-3;dj<=3;dj++)for(let di=-4;di<=4;di++){const k=(j+dj)*65+i+di;e+=Math.min(.3,abs(bq[k+1]-bq[k]))+Math.min(.3,abs(bq[k+65]-bq[k]))}
      if(e>fb){fb=e;fx0=i;fy0=j}
    }
    const zk=Math.min(1,(zoom-1)*1.5),ccA=mix(best[0],best[0]-1.6/2+1.6*fx0/64,zk),ccB=mix(best[1],best[1]-.9/2+.9*fy0/36,zk);
    const wa=1.6/zoom,wb=.9/zoom,a0=ccA-wa/2,b0=ccB-wb/2,G=new Float32Array((LW+1)*(LH+1));
    calc(a0,b0,wa,wb,LW,LH,G);
    const flx=rr()<.5,fly=rr()<.5,at=(i,j)=>G[min(LH,max(0,j))*(LW+1)+min(LW,max(0,i))];
    field((X,Y)=>{
      const fx=(flx?W-X:X)/W*LW,fy=(fly?H-Y:Y)/H*LH,i=floor(fx),j=floor(fy),u=fx-i,w=fy-j;
      const l=mix(mix(at(i,j),at(i+1,j),u),mix(at(i,j+1),at(i+1,j+1),u),w);
      if(l>=-.001)return sat(.02+.13*dark*(.55+.9*Y/H));
      const gx=at(i+1,j)-at(i-1,j),gy=at(i,j+1)-at(i,j-1),light=Math.max(-.3,Math.min(.3,(gx*-.7+gy*-.7)*relief*3.2));
      const t=sat(1-Math.exp(l*.9)),edge=smooth(sat(-l/.08));
      return mix(sat(.02+.13*dark*(.55+.9*Y/H)),sat(.12+.78*pow(t,.8)+light+dark*.4*(1-t)),edge);
    });
  }
