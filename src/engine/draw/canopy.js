  function canopy(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,q=dark?p:[...p].reverse(),tone=t=>shade(dark?t:1-t);
    const n=v.depth,sp=v.spread*rad,ra=v.ratio/100,wd=v.wind*rad,side=sign(),tl=(.5+(ra-.6)*1.5)*pick(.85,1.2);
    const gy=pick(1000,1025),ph=pick(0,T),tilt=(R()-.5)*.16;
    const hill=(j,x)=>818+j*50+24*sin(x*.0042+j*2.3+ph)+16*noise(x*.006+ph,j*5);
    function grow(levels,key,lean=0,a0=0){
      const segs=[],box=[1e9,-1e9,1e9];
      (function g(x,y,a,l,w,d,id){
        const r=random(key+id),f=d/levels;
        const c=(r()-.5)*.34+wd*(.06+.22*f)+(lean+.16*cos(a))*f;
        const mx=x+cos(a)*l*.5,my=y+sin(a)*l*.5,e=a+c,X=mx+cos(e)*l*.5,Y=my+sin(e)*l*.5;
        segs.push([x,y,a,mx,my,X,Y,e,w,d,l]);
        box[0]=min(box[0],X);box[1]=max(box[1],X);box[2]=min(box[2],Y);
        if(d+1<levels){
          const u=(r()-.5)*.5;
          g(X,Y,e-sp*(.7+r()*.6),l*ra*(1+u*.5)*(.9+r()*.2),w*.71,d+1,id*2);
          g(X,Y,e+sp*(.7+r()*.6),l*ra*(1-u*.5)*(.9+r()*.2),w*.71,d+1,id*2+1);
        }
      })(0,0,-P/2+wd*.35+a0,tl,tl*.23,0,1);
      return {segs,box};
    }
    function draw(segs,x0,y0,k,col,minW,root=0){
      C.save();C.translate(x0,y0);C.scale(k,k);C.beginPath();
      const m=minW/k;
      for(const [x,y,a,mx,my,X,Y,e,w,d] of segs){
        const w0=max(m,w*(d?.5:.85)),w1=max(m,w*.355),wm=(w0+w1)/2,h=a+(e-a)/2;
        const s0=sin(a),c0=cos(a),s1=sin(e),c1=cos(e),sh=sin(h),ch=cos(h);
        C.moveTo(x+s0*w0,y-c0*w0);C.quadraticCurveTo(mx+sh*wm,my-ch*wm,X+s1*w1,Y-c1*w1);
        C.lineTo(X-s1*w1,Y+c1*w1);C.quadraticCurveTo(mx-sh*wm,my+ch*wm,x-s0*w0,y+c0*w0);C.closePath();
        if(w1>m*1.3){C.moveTo(X+w1,Y);C.arc(X,Y,w1,0,T)}
        if(!d&&root){
          const at=g=>[.56*(x+g*s0*w0)+.38*(mx+g*sh*wm)+.06*(X+g*s1*w1),.56*(y-g*c0*w0)+.38*(my-g*ch*wm)+.06*(Y-g*c1*w1)];
          C.moveTo(x-w0*root,y+w0*.25);C.quadraticCurveTo(x-w0*1.08,y,...at(1));C.lineTo(...at(-1));C.quadraticCurveTo(x+w0*1.08,y,x+w0*root,y+w0*.25);C.closePath();
        }
      }
      fill(col);C.restore();
    }
    // Flowers along the last two twig levels, shaded toward the sun and the crown top.
    function blossoms(segs,x0,y0,k,levels,count,size,cols,key,petals=5,base=.42){
      const tips=segs.filter(t=>t[9]>=levels-2),r=random(key),per=count/tips.length/.9,layers=cols.map(()=>[[],[],[]]);
      const top=y0+min(...tips.map(t=>t[6]))*k,low=y0+max(...tips.map(t=>t[6]))*k;
      let acc=0,i=0;
      for(const t of tips){
        const last=t[9]===levels-1,rr=max(6,t[10]*k*.36),tint=base+(r()-.5)*.22;
        acc+=per*(last?1:.7);
        for(;acc>=1;acc--){
          const u=last?.25+r()*.85:.55+r()*.45,a=r()*T,d=(r()+r())*rr*.55;
          const x=x0+mix(t[0],t[5],u)*k+cos(a)*d,y=y0+mix(t[1],t[6],u)*k+sin(a)*d*.85;
          const lit=.28*(1-hypot(x-sx,y-sy)/1400)+.32*(low-y)/(low-top+1)+(r()-.5)*.55+tint;
          layers[min(cols.length-1,max(0,floor(lit*cols.length)))][i++%3].push([x,y,size*(.6+r()*.7),r()*T]);
        }
      }
      for(let j=0;j<3;j++)layers.forEach((l,c)=>{
        C.beginPath();
        for(const [x,y,z,a] of l[j]){
          if(petals)for(let m=0;m<petals;m++){const b=a+m*T/petals,X=x+cos(b)*z*.5,Y=y+sin(b)*z*.5;C.moveTo(X+z*.55,Y);C.arc(X,Y,z*.55,0,T)}
          else{C.moveTo(x+z,y);C.arc(x,y,z,0,T)}
        }
        fill(cols[c]);
        if(petals&&j===2&&c>3){C.beginPath();for(const [x,y,z] of l[j]){C.moveTo(x+z*.17,y);C.arc(x,y,z*.17,0,T)}fill(alpha(tone(.62),.6))}
      });
    }
    // A notched cherry petal pointing along angle a.
    function petal(x,y,z,a){
      const c=cos(a)*z,d=sin(a)*z,at=(u,w)=>[x+u*c-w*d,y+u*d+w*c];
      C.moveTo(...at(-1,0));C.bezierCurveTo(...at(-.4,-.7),...at(.7,-.68),...at(1,-.2));C.lineTo(...at(.8,0));
      C.lineTo(...at(1,.2));C.bezierCurveTo(...at(.7,.68),...at(-.4,.7),...at(-1,0));
    }
    const {segs,box}=grow(n,7000,0,tilt),k=min((gy-pick(105,230))/-box[2],pick(1150,1450)/(box[1]-box[0]),330/tl);
    const hx=W/2-side*pick(150,340)-(box[0]+box[1])/2*k,ground=x=>gy-38*exp(-(((x-hx)/560)**2))+18+7*noise(x*.01,3),ty=ground(hx)+6;
    const sr=pick(46,72),sx=W/2+side*pick(250,720),sy=mix(pick(610,800),790,smooth(sat((side*(hx+box[side>0?1:0]*k-sx)+sr+40)/160)));
    rect(vertical(0,H,tone(.06),[.38,tone(.27)],[.7,tone(.6)],tone(.8)));
    halo(sx,sy,1300,q[3],.55);halo(sx,sy,520,q[4],.4);
    for(let i=0;i<7;i++)fogBank(sx+pick(-800,800),pick(620,780),pick(300,700),pick(10,24),q[3],.16);
    circle(sx,sy,sr,vertical(sy-sr,sy+sr*.5,q[4],blend(q[4],q[3],.4)));
    // Distant hills with small trees in the mist.
    for(let j=0;j<3;j++){
      const haze=.86-j*.16,hc=blend(q[0],tone(.66),haze),count=1+j+floor(R()*2);
      terrain(x=>hill(j,x),hc,4);
      for(let i=0;i<count;i++){
        const lv=max(5,min(7,n-3)),{segs,box}=grow(lv,40000+j*9000+i*2200,(R()-.5)*.2),k=(56+j*30)*pick(.75,1.25)/(-box[2]);
        const x=pick(-40,W+40),y=hill(j,x)+6;
        draw(segs,x,y,k,hc,1);
        if(v.blooms)blossoms(segs,x,y,k,lv,v.blooms*(2+j*1.6),2.5+j*.5,[blend(hc,q[3],.18),blend(hc,q[3],.32)],600+j*40+i,0);
      }
      rect(vertical(hill(j,W/2)-170,hill(j,W/2)+90,alpha(tone(.72),0),alpha(tone(.72),.4-j*.07)),0,0,W,H);
    }
    // Foreground knoll and the hero tree.
    terrain(ground,vertical(gy-40,H,blend(q[0],q[1],.35),q[0]),3);
    if(v.petals)fogBank(hx+(box[0]+box[1])/2*k,ty+28,560,46,q[3],.3);
    draw(segs,hx,ty,k,vertical(ty+box[2]*k,ty,blend(q[0],q[1],.38),q[0]),1.1,3.4);
    if(v.blooms){
      for(const t of segs)if(t[9]===max(1,min(6,n-4)))halo(hx+t[5]*k,ty+t[6]*k,t[10]*k*4,q[3],.09);
      blossoms(segs,hx,ty,k,n,v.blooms*120,4.6,[tone(.5),tone(.58),tone(.66),tone(.72),q[3],blend(q[3],q[4],.4),q[4]],900,5,.3);
    }
    if(v.petals){
      const r=random(77),tips=segs.filter(t=>t[9]===n-1),drift=wd*2.2+side*.12,list=[[],[]];
      for(let i=0;i<120+3*v.blooms;i++){
        const t=tips[floor(r()*tips.length)],X=hx+t[5]*k,Y=ty+t[6]*k,f=r()**1.2*(gy+30-Y)*1.1;
        list[r()<.6?0:1].push([X+f*(drift+(r()-.5)*.7)+sin(f*.02+i)*22,Y+f,3.4+r()*2.4,r()*T]);
      }
      for(let i=0;i<24;i++){const t=tips[floor(r()*tips.length)],f=r()*(H-ty-t[6]*k);list[i%2].push([hx+t[5]*k+f*(drift+(r()-.5)*1.4),ty+t[6]*k+f,7+r()*6,r()*T])}
      list.forEach((l,i)=>{C.beginPath();for(const [x,y,z,a] of l)petal(x,y,z,a);fill(alpha(q[3+i],.8))});
      C.beginPath();
      for(let i=0;i<900;i++){
        const x=hx+(r()+r()+r()-1.5)*700,y=ground(x)-8+r()**1.5*90,z=2.4+r()*2,a=(r()-.5)*.5;
        C.moveTo(x+cos(a)*z,y+sin(a)*z);C.ellipse(x,y,z,z*.4,a,0,T);
      }
      fill(alpha(q[3],.42));
    }
  }
