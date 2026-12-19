  function aurora(){
    const phase=pick(-1.1,1.1),tilt=sign();
    rect(vertical(0,H,p[0],shade(.14),shade(.33)));
    halo(1400,920,940,p[2],.55);
    const bands=[];
    for(let j=0;j<v.bands;j++){
      const f=pick(4.1,7.1),a=phase+j*1.4,width=v.rays*pick(4,7);
      const y=x=>535+(j-(v.bands-1)*.5)*188+tilt*(x-W*.5)*.16+
        v.bend*(2.43*sin(x*f/W+a)+.73*sin(x*.008-.8*a)+.32*sin(x*.013+2*a));
      bands.push({y,width,a});
    }
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430;
    C.save();C.globalCompositeOperation=dark?'screen':'multiply';
    for(let j=0;j<v.bands;j++){
      const {y,width,a}=bands[j],col=j%2?shade(.48):p[3];
      for(let x=-310;x<W+280;x+=58)halo(x,y(x)-30,298,col,.074);
      // Light columns, with thin rays and a glow just below the curtain.
      for(let x=-320;x<W+350;x+=2){
        const h=y(x),u=(x-950)/1800;
        const str=sat(.56+.32*sin(x/331+a*2)+.19*noise(x*.003,j*6));
        const streak=(noise(x*.082,j*41)*.55+noise(x*.197,j*40)*.45)*v.streaks/100;
        const len=width*(1.06+.31*sin(x*.004+j)+streak*.36);
        const color=blend(col,j%2?p[3]:p[2],.38+.35*sin(x*.006+a));
        C.save();C.translate(x,h);C.transform(1,0,.13+u*.29,1,0,0);
        const gradient=vertical(-len,105,alpha(p[1],0),[.32,alpha(p[2],.14)],[.68,alpha(color,.52)],[len/(len+105),alpha(color,.94)],alpha(col,0));
        C.globalAlpha=sat((str+.19)*(1+streak*.93)*.83);
        rect(gradient,-.3,-len,2.65,len+105);C.restore();
      }
    }C.restore();
    if(v.stars)starField(1350,932,1,true,true);
    if(v.land){
      for(let j=0;j<3;j++){
        const base=910+74*j;
        const f=x=>base-abs(x-1000)*.115+fbm(x*.0055,22*j+3,8,.56)*(141-j*25)+33*sin(.008*x+j*.8);
        terrain(f,vertical(740,H,shade(.15-.07*j),blend(p[0],'#000000',j*.24)),1);
      }
    }
  }
