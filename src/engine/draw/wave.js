  function wave(){
    const peaks=Array.from({length:v.beats},(_,i)=>[(i+pick(.22,.82))/v.beats,pick(.02,.12),pick(.29,1)]),base=v.mirror?540:914;
    rect(vertical(0,H,p[0],shade(.14),p[0]));
    if(v.grid){
      for(let x=0;x<=W;x+=64)segment(x,0,x,H,p[2],1.44,.22);
      for(let y=base-960;y<H;y+=64)segment(0,y,W,y,p[2],1.44,.19);
    }
    const step=W/v.bars,weight=step*(1-v.gap*.01);
    C.lineCap='round';
    for(let i=0;i<v.bars;i++){
      const x=(i+.5)*step,u=x/W;
      const env=peaks.reduce((h,[a,b,c])=>max(h,c*exp(-(((u-a)/b)**2))),.01);
      const h=max(1,(v.mirror?5.73:10.31)*v.level*env*(.22+.78*R())*(.65+.35*sin(u*P)));
      const col=shade(.4+.49*sin(u*P+.03)+.08*noise(i*.4,3));
      if(i%4===0)halo(x,base,h*1.17+30,col,.105);
      const g=linear(0,base-h,0,base+(v.mirror?h:0),col,shade(.38+u*.32),p[2]);
      segment(x,base-h,x,base+(v.mirror?h:0),g,weight);
    }
  }
