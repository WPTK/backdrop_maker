  function dandelion(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,side=sign(),k=v.size/100,fl=v.fluff/100;
    const wa=v.wind*rad,wx=side*cos(wa),wy=-sin(wa);
    const hr=235*k,hx=W/2-side*pick(280,470),hy=pick(390,500),foot=hx+side*pick(-30,150);
    const sx=hx+side*pick(560,900),sy=pick(110,300);
    const g=t=>shade(dark?t:(.55-t)*.6),A=dark?1:.6;
    rect(vertical(0,H,g(.55),[.4,g(.42)],[.72,g(.22)],g(.08)));
    halo(sx,sy,1500,g(.75),.6);halo(sx,sy,640,g(1),.36);halo(hx,hy,hr*2.6,g(.75),.26);
    const n=random(31);
    for(let i=0;i<16;i++)fogBank(n()*W,mix(620,1150,n()),mix(220,640,n()),mix(50,170,n()),g(i%3?0:.25),.42);
    for(let i=0;i<12;i++)fogBank(n()*W,mix(60,600,n()),mix(220,560,n()),mix(50,150,n()),g(i%2?.5:.75),.16);
    if(v.bokeh){
      C.globalCompositeOperation=dark?'screen':'source-over';
      const b=random(57);
      for(let i=0;i<52;i++){
        const r=mix(12,92,b()**1.7),x=b()*W,y=mix(-60,860,b()**1.25);
        const col=g(mix(.62,1,b())),a=mix(.1,.36,b())*sat(1.35-hypot(x-sx,y-sy)/1300);
        circle(x,y,r,radial(x,y,r,alpha(col,a*.5),[.8,alpha(col,a*.72)],[.92,alpha(col,a)],alpha(col,0)));
      }
      C.globalCompositeOperation='source-over';
    }
    const ink=(col,w,a,b)=>{if(b){line(col,w+b*1.7,a*.13);line(col,w+b*.75,a*.2)}else line(col,w,a)};
    const gb=random(64);
    for(let i=0;i<40;i++){
      const x=gb()*W,h=mix(70,360,gb()**1.4),c=x+(gb()-.5)*110+wx*h*.3;
      C.beginPath();C.moveTo(x,H+20);C.quadraticCurveTo(x+(c-x)*.2,H-h*.55,c,H-h);
      const col=g(gb()*.12);ink(linear(x,H,c,H-h,col,[.6,alpha(col,.7)],alpha(col,0)),mix(5,11,gb()),.6,mix(4,16,gb()));
    }
    const stem=(x,y,r,bx,w,a,b)=>{
      C.beginPath();C.moveTo(x,y+r*.1);C.quadraticCurveTo(mix(x,bx,.15),mix(y,H,.62),bx,H+30);
      ink(shade(dark?.17:.5),w,a,b);C.save();C.translate(side*w*.25,0);ink(g(.75),w*.24,a*.45,b);C.restore();
    };
    function head(x,y,r,n,m,lw,a,q,gap,b){
      const lean=-wx*.12,cl=cos(lean),sl=sin(lean),ys=cos(26*rad),list=[];
      for(let i=0;i<n;i++){
        const u=-1+(1+ys)*(i+q())/n,rho=sqrt(1-u*u),f=i*2.39996+q()*.3;
        let dx=rho*cos(f),dy=u,dz=rho*sin(f);
        [dx,dy]=[dx*cl-dy*sl,dx*sl+dy*cl];
        if(gap&&dx*wx+dy*wy>1-gap*(.75+.5*q()))continue;
        list.push([dx,dy,dz,q()]);
      }
      list.sort((a,b)=>a[2]-b[2]);
      halo(x,y,r*1.4,g(1),.14*a);
      const beaks=(lo,hi)=>{
        C.beginPath();
        for(let i=lo;i<hi;i++){const [dx,dy,,j]=list[i],L=r*(.74+.1*j);C.moveTo(x+dx*r*.1,y+dy*r*.1);C.lineTo(x+dx*L,y+dy*L)}
        ink(blend(p[4],p[3],.4),lw*.8,a*.3,b);
      };
      const pappus=s=>{
        const [dx,dy,dz,j]=s,L=r*(.74+.1*j),tx=x+dx*L,ty=y+dy*L,l=r*(.24+.06*j),e=hypot(dx,dy)||1,ex=-dy/e,ey=dx/e;
        C.beginPath();
        for(let i=0;i<m;i++){
          const t=(i+j)*T/m,cb=cos(t),sb=sin(t),px=ex*cb-dz*ey*sb,py=ey*cb+dz*ex*sb;
          C.moveTo(tx,ty);
          C.quadraticCurveTo(tx+l*.55*(dx*.2+px*.98),ty+l*.55*(dy*.2+py*.98),tx+l*(dx*.55+px*.83),ty+l*(dy*.55+py*.83));
        }
        const z=.5+.5*dz,lit=.5+.5*(dx*side*.8-dy*.6);ink(blend(p[3],p[4],.2+.5*z+.3*lit),lw,a*(.28+.4*z+.12*lit),b);
        if(!b)circle(tx,ty,r*.006,alpha(p[4],a*A*A*(.35+.5*z)));
      };
      const mid=max(0,list.findIndex(s=>s[2]>0));
      for(let i=0;i<mid;i++)pappus(list[i]);
      beaks(0,mid);
      C.beginPath();
      for(const [dx,dy] of list){C.moveTo(x+dx*r*.04,y+dy*r*.04);C.lineTo(x+dx*r*.14,y+dy*r*.14)}
      ink(blend(p[2],p[1],.3),r*.014,a*.55,b);
      circle(x,y,r*.045,alpha(shade(.4),a));halo(x,y,r*.3,g(1),.25*a);
      beaks(mid,list.length);
      for(let i=mid;i<list.length;i++)pappus(list[i]);
    }
    function seedling(x,y,z,ang,a,lw,q,b){
      const tz=q()*.9-.45,ax=sin(ang),ay=-cos(ang),L=46*z*sqrt(1-tz*tz),tx=x+ax*L,ty=y+ay*L,l=30*z,m=round((10+10*fl)*(b?2:1));
      if(b){C.save();C.translate(-5e3,0);C.shadowColor=blend(p[2],p[1],.45);C.shadowBlur=b*s;C.shadowOffsetX=5e3*s}
      oval(x-ax*5*z,y-ay*5*z,5.5*z,1.4*z,ang+P/2,alpha(blend(p[2],p[1],.45),a));if(b)C.shadowColor=p[4];
      C.beginPath();C.moveTo(x,y);C.lineTo(tx,ty);line(p[4],lw*.8,a*.6);
      C.beginPath();
      for(let i=0;i<m;i++){
        const t=(i+q())*T/m,cb=cos(t),sb=sin(t)*tz,px=-ay*cb-ax*sb,py=ax*cb-ay*sb;
        C.moveTo(tx,ty);C.quadraticCurveTo(tx+l*.55*(ax*.2+px),ty+l*.55*(ay*.2+py),tx+l*(ax*.6+px*.8),ty+l*(ay*.6+py*.8));
      }
      line(p[4],lw,a*.7);if(b)C.restore();
    }
    const others=[],o=random(23);
    for(let i=0;i<v.heads-1;i++){
      let x,y,r;
      for(let t=0;t<60;t++){
        x=mix(80,W-80,o());y=mix(250,860,o());r=hr*mix(.3,.68,o());
        if(hypot(x-hx,y-hy)>hr+r+60&&!others.some(h=>hypot(h[0]-x,h[1]-y)<h[2]+r+40))break;
      }
      others.push([x,y,r,o(),x+mix(-90,90,o())]);
    }
    others.sort((a,b)=>a[2]-b[2]);
    others.forEach(([x,y,r,f,bx],i)=>{
      const b=f<.55?r*.07:0;
      stem(x,y,r,bx,13*r/hr,b?.6:.85,b);
      head(x,y,r,round((b?60:110)*(.5+fl)),round(b?7:6+8*fl),1.1,(b?1:.75)*A,random(90+i),0,b);
    });
    stem(hx,hy,hr,foot,19*k,1,0);
    head(hx,hy,hr,round(140+260*fl),round(9+11*fl),1.1,A,random(77),v.seeds/80*.32,0);
    const d=random(15),lam=260/max(.2,abs(wa)),tr=[];
    for(let D=0,x=hx,y=hy,e=wa;D<2e3;D+=10,e=wa*exp(-D/lam)){tr.push([x,y,e]);x+=side*cos(e)*10;y-=sin(e)*10}
    for(let i=0;i<v.seeds;i++){
      const t=d()**.85,lat=(d()-.5)*(80+t*620)+sin(t*5+d())*60,[px,py,e]=tr[floor((hr*.85+t*1500)/10)];
      const x=px+sin(e)*lat,y=py+side*cos(e)*lat,q=d(),z=mix(.45,1.3,q)*(.7+.3*k);
      seedling(x,y,z,wx*(.2+.4*d())+(d()-.5)*.8,.6+.35*q,1.1,d,0);
    }
    const f=random(16),fg=[];
    for(let i=0;i<round(v.seeds/20);i++){
      const z=mix(2.3,3.3,f());let x,y,ok=0;
      for(let t=0;t<30&&!ok;t++){x=mix(60,W-60,f());y=mix(440,H-30,f());ok=hypot(x-hx,y-40*z-hy)>hr*1.3+70*z&&![...others,...fg].some(h=>hypot(h[0]-x,h[1]-y+40*z)<h[2]+70*z)}
      if(!ok)continue;fg.push([x,y-40*z,90*z]);
      halo(x,y-30*z,45*z,g(1),.08);seedling(x,y,z,wx*.5+f()-.5,.8,1.8,f,2.2*z);
    }
  }
