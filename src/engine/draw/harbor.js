  function harbor(){
    const h=v.water?745:1080,x0=pick(440,1410),y0=pick(149,255);
    rect(vertical(0,h,p[0],shade(.3),[.72,p[3]],p[4]));
    halo(x0,y0+135,660,p[3],.49);
    if(v.stars)starField(440,364,.89,false,true);
    sun(x0,y0,v.moon);
    for(let i=0;i<23;i++)fogBank(pick(0,W),pick(205,465),pick(160,510),pick(5,26),p[3],.16);
    for(let j=0;j<3;j++){
      const r=random(306+j),z=(j+1)/3,scale=(W/v.towers)*(.54+z*.57);
      let n=0;
      for(let x=-80;x<W;){
        const w=scale*(.45+1.16*r()),peak=.6+.4*abs(sin(x*.004+.7));
        const a=r(),b=r(),rise=(.37+.95*b*b)*peak;
        const y=h-(h*.095+v.height*.0067*h*rise*(j===1?1:.79)+h*(2-j)*.06);
        const wall=shade(.02+.137*(2-j)+.096*a);
        const light=blend(wall,p[3],.08+(.16*(2-j)));
        rect(linear(x,y,x+w,y,wall,blend(wall,p[0],.45)),x,y,w,h-y);
        rect(light,x+(x<x0?w*.84:0),y,w*.16,h-y);
        if(a<.48)rect(wall,x+w*.12,y-w*.14,w*.57,w*.2);
        if(b>.78){
          const len=w*(.43+r()*.73);
          rect(wall,x+w*.31,y-26,w*.34,30);
          segment(x+w*.48,y,x+w*.48,y-len-28,wall,w*.036);
          circle(x+w*.48,y-len-28,2.2,p[3]);halo(x+w*.48,y-len-28,13,p[3],.51);
        }
        const win=random(24000+j*200+n++),step=7.2+z*5;
        for(let yy=y+10;yy<h-5;yy+=step){
          const intensity=win(),rowColor=win()<.24?p[4]:p[3];
          for(let xx=x+6;xx<x+w-6;xx+=step*.79){
            const on=win(),g=win();
            if(on>v.windows*.01*intensity*1.42)continue;
            rect(alpha(g>.7?p[4]:rowColor,(.14+.78*g)*(.45+.5*z)),xx,yy,step*.42,step*.48);
          }
        }
        x+=w+r()*scale*.065;
      }
      if(j<2)rect(vertical(h*.55,h,alpha(p[3],0),alpha(p[3],.39-j*.16)),0,h*.55,W,h*.45);
    }
    rect(p[0],0,h-17,W,17);
    for(let i=0;i<137;i++){let x=pick(0,W);halo(x,h-11,17,p[3],.5);circle(x,h-11,pick(1,3),p[4])}
    if(v.water){
      const w=canvas.width,y0=round(h*s),rows=canvas.height-y0;
      const data=C.getImageData(0,0,w,y0).data,img=C.createImageData(w,rows),bg=rgb(p[0]);
      for(let j=0,k=0;j<rows;j++){
        const z=j/rows,y=j/s,y1=(h-y*1.34+noise(y*.337,2)*(4+z*33))*s;
        for(let i=0;i<w;i++,k+=4){
          const offset=noise(i/s*.017,y*.48)*(7+z*85),a=.82-z*.51;
          let ix=round(i+offset*s),iy=round(y1+noise(i/s*.008,y*.61)*(5+z*47)*s);
          const loc=(min(y0-1,max(0,iy))*w+min(w-1,max(0,ix)))*4;
          for(let n=0;n<3;n++)img.data[k+n]=mix(bg[n],data[loc+n],a);
          img.data[k+3]=255;
        }
      }
      C.putImageData(img,0,y0);
      for(let i=0;i<2200;i++){
        const x=pick(-30,W),y=pick(h,H);rect(alpha(R()<.67?p[0]:p[3],R()**3*.36),x,y,pick(4,102),pick(.5,3));
      }
    }
  }
