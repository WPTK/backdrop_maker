  function coral(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,fog=v.depth/100,br=v.branch/100,side=sign(),cur=sign()*pick(.5,1);
    const x0=W/2-side*pick(120,560),fogC=shade(.34),lite=dark?blend(p[2],p[4],.55):p[0];
    rect(vertical(0,H,shade(.5),[.45,shade(.34)],shade(.14)));
    halo(x0,-150,1300,blend(p[2],p[4],.4),.6);halo(x0,-60,560,p[4],.42);
    function fan(x,y,h,lean,top,bot,key){
      const r=random(key),kx=.75+.3*r(),sp=max(14,h*mix(.05,.02,br)),dv=sp*.55/h,ph=r()*9,bins={},rungs=[],wu=sp/(h*kx);
      const pos=(u,v,id)=>{u+=wu*(1.1*noise(v*5,id)+.35*noise(v*17,id));const g=sin(min(1,v*1.45)*P/2)**.8;return [x+h*kx*.66*sin(u*1.3)*g+lean*h*v*v*.3,y-h*(.08+.92*v)*(1-.2*u*u)]};
      const end=u=>(1-.15*u**4)*(1+.07*noise(u*3+ph,ph));
      const seg=(w,A,B)=>{w=max(1.5,round(w*2)/2);(bins[w]=bins[w]||[]).push(A,B)};
      const t0=pos(0,0,0);seg(h*.024,[x,y],t0);
      let act=[-.3,0,.3].map((u,i)=>({u,o:i===1?0:1,p:t0,q:t0,id:r()*99}));
      for(let v=dv;act.length;v+=dv){
        for(let i=0;i<act.length;i++){
          const b=act[i],lo=i?act[i-1].u:-1,hi=i<act.length-1?act[i+1].u:1;
          b.u+=(Math.asin((sin(lo*1.3)+sin(hi*1.3))/2)/1.3-b.u)*.08;
          const q=pos(b.u,v,b.id);seg(h*.02*.62**b.o*(1.15-v),b.p,q);b.q=b.p;b.p=q;
        }
        act=act.filter(b=>v<end(b.u));
        const nx=[],gap=(A,B)=>hypot(A[0]-B[0],A[1]-B[1]);
        for(let i=0;i<act.length;i++){
          const b=act[i],c=act[i+1];nx.push(b);if(!c)continue;
          const m=(b.u+c.u)/2;
          if(gap(b.p,c.p)>sp*2&&v<end(m)-dv*3){const k=r()<.5?b:c;nx.push({u:mix(k.u,m,.15),o:k.o+1,p:k.p,q:k.q,id:r()*99})}
          else if(v>.12&&gap(b.p,c.p)<sp*2.2&&r()<.15+.6*br)rungs.push(...(r()<.5?[b.p,c.q]:[b.q,c.p]),r()-.5);
        }
        for(const [e,k] of [[act[0],-1],[act[act.length-1],1]])
          if(e&&abs(pos(k,v,0)[0]-e.p[0])>sp*1.3&&v<end(k)-dv*3)nx[k<0?'unshift':'push']({u:mix(e.u,k,.15),o:e.o+1,p:e.p,q:e.q,id:r()*99});
        act=nx;
      }
      const col=vertical(y-h,y,top,bot);
      for(const w in bins){C.beginPath();const q=bins[w];for(let i=0;i<q.length;i+=2){C.moveTo(...q[i]);C.lineTo(...q[i+1])}line(col,+w)}
      C.beginPath();
      for(let i=0;i<rungs.length;i+=3){const [ax,ay]=rungs[i],[bx,by]=rungs[i+1],k=rungs[i+2];C.moveTo(ax,ay);C.quadraticCurveTo((ax+bx)/2-(by-ay)*k*.6,(ay+by)/2+(bx-ax)*k*.6-sp*.15,bx,by)}
      line(col,1.5,.85);
    }
    function stag(x,y,h,cols,key){
      const r=random(key),lv=1+round(br*3),segs=Array.from({length:lv+1},()=>[]),tips=[],n=3+floor(r()*4);
      for(let i=0;i<n;i++)(function g(X,Y,a,l,d){
        const e=a+(r()-.5)*.45,mx=X+cos(a)*l*.5,my=Y+sin(a)*l*.5,EX=mx+cos(e)*l*.5,EY=my+sin(e)*l*.5;
        segs[d].push([X,Y,mx,my,EX,EY]);
        if(d<lv)for(const k of [-1,1])g(EX,EY,mix(e+k*(.3+.35*r()),-P/2,.22),l*(.6+.2*r()),d+1);else tips.push([EX,EY,d]);
      })(x+(r()-.5)*h*.12,y,-P/2+(i/(n-1)-.5)*1.9+(r()-.5)*.3,h*(.36+.14*r())*(1.6/(1+.6*lv)+.4),0);
      const wd=d=>max(2,h*.075*.74**d);
      for(const [c,f,ox,oy,a] of [[cols[0],1,.12,.1,1],[cols[1],.8,0,0,1],[cols[2],.32,-.18,-.14,.6]])
        for(let d=0;d<=lv;d++){
          C.beginPath();const w=wd(d);
          for(const [X,Y,mx,my,EX,EY] of segs[d]){C.moveTo(X+ox*w,Y+oy*w);C.quadraticCurveTo(mx+ox*w,my+oy*w,EX+ox*w,EY+oy*w)}
          line(c,w*f,a);
        }
      C.beginPath();for(const [X,Y,d] of tips){C.moveTo(X+wd(d)*.38,Y);C.arc(X,Y,wd(d)*.38,0,T)}fill(cols[2]);
    }
    function brain(x,y,rx,cols,key){
      const r=random(key),ry=rx*(.6+.14*r()),wl=max(6,rx*.1),g=wl/4,as=q=>Math.asin(max(-1,min(1,q))),a0=r()*P;
      const wv=Array.from({length:5},(_,i)=>{const a=a0+(i/4-.5)*1.6+r()*.3;return [cos(a)*T/wl,sin(a)*T/wl,r()*T]});
      const F=(X,Y)=>{const u=as((X-x)/rx)*rx,v=as((Y-y)/ry)*ry;let z=0;for(const [a,b,c] of wv)z+=cos(a*u+b*v+c);return z};
      const nx=Math.ceil(2*rx/g),ny=Math.ceil(ry/g),pt=(i,j)=>[x-rx+i*g,y-j*g],val=[],seg=[];
      for(let j=0;j<=ny;j++){val.push([]);for(let i=0;i<=nx;i++)val[j].push(F(...pt(i,j)))}
      const inside=([X,Y])=>((X-x)/rx)**2+((Y-y)/ry)**2<(1-wl*.15/rx)**2&&Y<y-wl*.1;
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
        const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]];
        if(!c.every(q=>inside(pt(...q))))continue;
        const e=[];
        for(let k=0;k<4;k++){
          const [a,b]=[c[k],c[(k+1)%4]],fa=val[a[1]][a[0]],fb=val[b[1]][b[0]];
          if((fa<0)!==(fb<0)){const t=fa/(fa-fb),A=pt(...a),B=pt(...b);e.push([mix(A[0],B[0],t),mix(A[1],B[1],t)])}
        }
        for(let k=0;k+1<e.length;k+=2)seg.push(e[k],e[k+1]);
      }
      oval(x+rx*.06,y+2,rx*1.08,ry*.2,0,alpha(p[0],.3));
      C.beginPath();C.ellipse(x,y,rx,ry,0,P,T);C.closePath();
      fill(radial(x-rx*.3,y-ry*.9,rx*1.7,cols[2],[.45,cols[1]],cols[0]));
      for(const [c,o,w,a] of [[cols[2],-wl*.1,.12,.5],[cols[0],0,.16,.8]]){
        C.beginPath();for(let k=0;k<seg.length;k+=2){C.moveTo(seg[k][0],seg[k][1]+o);C.lineTo(seg[k+1][0],seg[k+1][1]+o)}line(c,max(1.5,wl*w),a);
      }
    }
    function soft(x,y,h,cols,key){
      const r=random(key),n=2+floor(r()*3);
      for(let i=0;i<n;i++){
        const a=(r()-.5)*1.1,len=h*(.55+.45*r()),bx=x+(r()-.5)*h*.1,w=max(1.6,h*.012),sw=cur*len*(.25+.3*r());
        const P0=[bx,y],P1=[bx+sin(a)*len*.3,y-len*.38],P2=[bx+sin(a)*len*.55+sw*.5,y-len*.72],P3=[bx+sin(a)*len*.7+sw,y-len*.95];
        const pt=t=>[0,1].map(k=>(1-t)**3*P0[k]+3*t*(1-t)**2*P1[k]+3*t*t*(1-t)*P2[k]+t**3*P3[k]);
        const m=16,Lp=[],Rp=[],c=i%3?cols[1]:cols[0];
        for(let k=0;k<=m;k++){
          const t=k/m,[X,Y]=pt(t),[X2,Y2]=pt(t+.01),[X1,Y1]=pt(t-.01),dl=hypot(X2-X1,Y2-Y1)||1,ww=w*(1-.6*t);
          Lp.push([X-(Y2-Y1)/dl*ww,Y+(X2-X1)/dl*ww]);Rp.push([X+(Y2-Y1)/dl*ww,Y-(X2-X1)/dl*ww]);
        }
        C.beginPath();
        for(let k=4;k<=48;k++){
          const t=k/48,[X,Y]=pt(t),[X2,Y2]=pt(t+.01),ang=Math.atan2(Y2-Y,X2-X),bl=len*.16*sin(P*min(1,(t-.06)*1.15))**.7;
          for(const s of [-1,1]){const b=ang+s*.95;C.moveTo(X,Y);C.quadraticCurveTo(X+cos(b)*bl*.6,Y+sin(b)*bl*.6,X+cos(b-s*.35)*bl,Y+sin(b-s*.35)*bl)}
        }
        line(c,1.6,.85);
        poly([...Lp,...Rp.reverse()],c);circle(P3[0],P3[1],w*.55,c);
      }
    }
    function anemone(x,y,h,cols,key){
      const r=random(key),w=h*.45;
      poly([[x-w*.32,y],[x-w*.42,y-h*.22],[x+w*.42,y-h*.22],[x+w*.32,y]],linear(x-w,0,x+w,0,cols[1],cols[0]));
      for(let k=0;k<2;k++){
        const tips=[],tr=max(1.2,h*.022);C.beginPath();
        for(let i=0;i<36;i++){
          const u=r()*2-1,bx=x+u*w*.42,by=y-h*.22+(k?1:-1)*r()*h*.05,a=-P/2+u*1.1+(r()-.5)*.4,l=h*(.45+.4*r())*(1-.3*abs(u)),sw=cur*l*(.3+.3*r());
          const ex=bx+cos(a)*l+sw,ey=by+sin(a)*l*.9;
          C.moveTo(bx,by);C.bezierCurveTo(bx+cos(a)*l*.4,by+sin(a)*l*.4,ex-sw*.6,ey+l*.2,ex,ey);tips.push(ex,ey);
        }
        line(vertical(y-h*.2,y-h*.85,k?cols[1]:cols[0],k?cols[2]:cols[1]),max(1.8,h*.035),1);
        C.beginPath();for(let i=0;i<tips.length;i+=2){C.moveTo(tips[i]+tr,tips[i+1]);C.arc(tips[i],tips[i+1],tr,0,T)}fill(k?cols[2]:cols[1]);
      }
    }
    function sponge(x,y,h,cols,key){
      const r=random(key),n=2+floor(r()*3);
      for(let i=0;i<n;i++){
        const hh=h*(1-i*.2)*(.8+.3*r()),w=h*.2*(.85+.3*r()),bx=x+(i%2?1:-1)*i*w*.7+(r()-.5)*w*.3,tx=bx+(r()-.5)*w*.8,ty=y-hh;
        C.beginPath();C.moveTo(bx-w*.42,y);C.bezierCurveTo(bx-w*.62,y-hh*.45,tx-w*.4,ty+hh*.25,tx-w*.6,ty);C.lineTo(tx+w*.6,ty);
        C.bezierCurveTo(tx+w*.4,ty+hh*.25,bx+w*.62,y-hh*.45,bx+w*.42,y);C.closePath();fill(linear(bx-w*.6,0,bx+w*.6,0,cols[2],[.4,cols[1]],cols[0]));
        oval(tx,ty,w*.6,w*.17,0,cols[2]);oval(tx,ty+w*.015,w*.47,w*.11,0,blend(cols[0],p[0],.45));
      }
    }
    function fish(x,y,l,d,col,a){
      C.save();C.translate(x,y);C.rotate(a);C.scale(d*l,l);
      C.beginPath();C.moveTo(.5,0);C.bezierCurveTo(.42,-.17,.2,-.23,.04,-.23);C.lineTo(-.05,-.31);C.lineTo(-.18,-.19);C.quadraticCurveTo(-.25,-.08,-.3,-.03);
      C.lineTo(-.5,-.2);C.quadraticCurveTo(-.43,0,-.5,.2);C.lineTo(-.3,.03);C.quadraticCurveTo(-.22,.11,-.12,.16);C.lineTo(-.08,.22);C.bezierCurveTo(.15,.21,.4,.15,.5,0);fill(col);C.restore();
    }
    const near={fan:[p[3],blend(p[3],p[1],.55)],stag:[blend(p[3],p[1],.35),blend(p[4],p[3],.35),p[4]],
      brain:[blend(p[3],p[0],.55),blend(p[3],p[4],.35),blend(p[4],p[3],.12)],soft:[blend(p[2],p[4],.25),blend(p[2],p[3],.5),p[4]],
      sponge:[blend(p[3],p[0],.55),blend(p[3],p[2],.3),blend(p[3],p[4],.4)],anem:[blend(p[2],p[0],.3),blend(p[2],p[4],.3),p[4]]};
    const fx=W/2+side*pick(260,560),L=3;
    const fans=Array.from({length:v.fans-1},(_,i)=>{const f=random(900+i),x=f()*W;return {j:floor(f()*L),x:abs(x-fx)<360?x-side*720:x,k:.6+f()*.6,key:910+i*31,lean:(f()-.5)*.8}});
    const sch=random(1200),schools=[];
    for(let left=v.fish;left>0;){const n=min(left,4+floor(sch()*9));schools.push({n,j:floor(sch()*3),x:fx-side*(440+sch()*900),y:200+sch()*420,d:sch()<.5?-1:1,key:1300+schools.length});left-=n}
    for(let j=0;j<L;j++){
      const t=j/L,z=mix(.4,.9,t),base=mix(760,880,t),r=random(500+j*37),haze=(1-t)*(.25+.72*fog)+.07;
      const tint=c=>blend(c,fogC,haze),tc=o=>o.map(tint);
      const mounds=Array.from({length:3+floor(r()*3)},()=>[r()*W,(160+r()*320)*z,(30+r()*80)*z]);
      const fl=x=>base+22*z*sin(x*.004/z+j*2.1)+fbm(x*.006/z,j*7.3,4)*45*z-mounds.reduce((s,[c,w,h])=>s+h*sqrt(max(0,1-((x-c)/w)**2)),0);
      terrain(fl,vertical(base-170*z,H,tint(shade(.3)),tint(shade(.05))),4);
      C.beginPath();for(let x=0;x<=W;x+=8)C.lineTo(x,fl(x)+2*z);line(tint(shade(.46)),3*z,.45);
      for(const f of fans)if(f.j===j)fan(f.x,fl(f.x)+8*z,440*z*f.k,f.lean,tint(near.fan[0]),tint(near.fan[1]),f.key);
      for(let i=0;i<2+floor(r()*2);i++){const x=r()*W;stag(x,fl(x)+10*z,230*z*(.7+.6*r()),tc(near.stag),600+j*50+i)}
      for(let i=0;i<3+floor(r()*3);i++){const x=r()*W;soft(x,fl(x)+8*z,280*z*(.6+.6*r()),tc(near.soft),700+j*50+i)}
      for(let i=0;i<2+floor(r()*3);i++){const x=r()*W;brain(x,fl(x)+14*z,95*z*(.6+.7*r()),tc(near.brain),800+j*50+i)}
      rect(vertical(base-320*z,base+160,alpha(fogC,0),alpha(fogC,.1+.65*fog)),0,base-320*z,W,H);
      for(const s of schools)if(s.j===j){
        const f=random(s.key),c=blend(shade(dark?.06:.9),fogC,haze*.7),l=mix(32,56,t)*(.8+.4*f()),pts=[];
        for(let i=0;i<s.n;i++){
          let X,Y;
          for(let k=0;k<40;k++){X=s.x+(f()+f()-1)*l*(2.6+s.n*.4);Y=s.y+(f()+f()-1)*l*(1.2+s.n*.15);if(pts.every(q=>hypot(q[0]-X,(q[1]-Y)*2)>l*1.2))break}
          pts.push([X,Y]);fish(X,Y,l*(.8+.3*f()),s.d,c,(f()-.5)*.2);
        }
      }
    }
    C.globalCompositeOperation=dark?'screen':'source-over';
    const ray=random(71);
    for(let i=0;i<14;i++){
      const bx=x0+(ray()-.5)*2600,w=10+ray()**2*90,a=(.05+.12*ray())*v.rays/100,len=600+ray()*500,tx=x0+(bx-x0)*.08;
      if(a>0)poly([[tx-w*.15,-20],[tx+w*.15,-20],[bx+w,len],[bx-w,len]],vertical(0,len,alpha(lite,a),alpha(lite,0)));
    }
    C.globalCompositeOperation='source-over';
    const r=random(560),tint=c=>blend(c,fogC,.03+.12*fog),tc=o=>o.map(tint),ox=W/2-side*pick(380,700);
    const mounds=[[fx,620,150],[ox,360,50],[fx+side*720,320,70]];
    const fb=pick(915,950),fl=x=>fb+16*sin(x*.003+1)+fbm(x*.004,21,4)*36-mounds.reduce((s,[c,w,h])=>s+h*sqrt(max(0,1-((x-c)/w)**2)),0);
    terrain(fl,vertical(760,H,tint(shade(.3)),shade(.04)),4);
    C.beginPath();for(let x=0;x<=W;x+=8)C.lineTo(x,fl(x)+2);line(tint(shade(.48)),3,.5);
    C.globalCompositeOperation=dark?'screen':'source-over';
    for(let i=0;i<8;i++){const x=r()*W;fogBank(x,fl(x)+40+r()*70,160+r()*200,26+r()*22,lite,.07+.08*r())}
    const hz=700,K=1.8*(H-hz),cs=62,cq=random(1700),cg=[],cb={},xl=mix(x0,fx,.3),NI=36,ca=(.3+.7*v.rays/100)*(1-.35*fog);
    for(let j=-1;j<17;j++){cg[j]=[];for(let i=-NI;i<=NI;i++)cg[j][i]=[(i+.05+.9*cq())*cs,K+(j+.05+.9*cq())*cs]}
    const pr=([a,b])=>{const k=K/b;return [W/2+a*k,hz+k*(H-hz)]},clip=(pl,[sx,sy],[qx,qy])=>{const nx=qx-sx,ny=qy-sy,c=(qx*qx+qy*qy-sx*sx-sy*sy)/2,o=[];
      for(let k=0;k<pl.length;k++){const a=pl[k],b=pl[(k+1)%pl.length],da=a[0]*nx+a[1]*ny-c,db=b[0]*nx+b[1]*ny-c;
        if(da<=0)o.push(a);if((da<=0)!==(db<=0)){const t=da/(da-db);o.push([mix(a[0],b[0],t),mix(a[1],b[1],t)])}}return o};
    for(let j=0;j<15;j++)for(let i=-NI+2;i<=NI-2;i++){
      const S=cg[j][i],z=K/S[1],X=W/2+S[0]*z;
      if(X<-cs||X>W+cs)continue;
      const lv=round(6*sat(.15+.85*exp(-(((X-xl)/650)**2)))*sat(.45+1.1*noise(S[0]/260,S[1]/260))*sat((z-.48)/.2));
      if(!lv)continue;
      let pl=[[S[0]-cs*2,S[1]-cs*2],[S[0]+cs*2,S[1]-cs*2],[S[0]+cs*2,S[1]+cs*2],[S[0]-cs*2,S[1]+cs*2]];
      for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++)if((di||dj)&&cg[j+dj])pl=clip(pl,S,cg[j+dj][i+di]);
      const o=pl.map(pr),cx=pl.reduce((t,q)=>t+q[0],0)/pl.length,cy=pl.reduce((t,q)=>t+q[1],0)/pl.length;
      if(o.some(([a,b])=>b<fl(a)+3))continue;
      (cb[lv]=cb[lv]||[]).push([o,pl.map(([a,b])=>pr([mix(cx,a,.84),mix(cy,b,.84)]))]);
    }
    for(const lv in cb){
      C.beginPath();
      for(const [o,q] of cb[lv]){
        const n=q.length,m=k=>[(q[k%n][0]+q[(k+1)%n][0])/2,(q[k%n][1]+q[(k+1)%n][1])/2];
        C.moveTo(...o[0]);o.forEach(e=>C.lineTo(...e));C.closePath();C.moveTo(...m(n-1));for(let k=0;k<n;k++)C.quadraticCurveTo(...q[k],...m(k));C.closePath();
      }
      C.fillStyle=alpha(lite,lv*.075*ca);C.fill('evenodd');
    }
    C.globalCompositeOperation='source-over';
    for(let k=0;k<3;k++){
      C.beginPath();
      for(let i=0;i<16;i++){
        const y0=850+i*14+i*i*.9;let on=false;
        for(let x=-10;x<=W+10;x+=10){
          const y=y0+7*sin(x*.009+i*1.9)+5*noise(x*.01,i*3),ok=y>fl(x)+10&&floor(sat(noise(x*.004+i,i*2.3)*1.2+.5)*3)===k;
          if(ok)on?C.lineTo(x,y):C.moveTo(x,y);on=ok;
        }
      }
      line(lite,2,.04+.04*k);
    }
    halo(fx,fl(fx)-380,620,lite,.14);
    const hh=pick(560,700),items=[{y:fl(fx)+10,f:()=>fan(fx,fl(fx)+10,hh,pick(-.4,.4),near.fan[0],near.fan[1],900)}];
    if(R()<.55){const x=fx+side*pick(330,420);items.push({y:fl(x),f:()=>fan(x,fl(x),hh*pick(.42,.58),pick(-.6,.6),tint(blend(near.fan[0],fogC,.2)),tint(near.fan[1]),901)})}
    const kinds={stag:(x,y,h,i)=>stag(x,y,h,tc(near.stag),1600+i),anem:(x,y,h,i)=>anemone(x,y,h*.55,tc(near.anem),1700+i),
      plume:(x,y,h,i)=>soft(x,y,h,tc(near.soft),1750+i),brain:(x,y,h,i)=>brain(x,y+h*.1,h,tc(near.brain),1800+i),sponge:(x,y,h,i)=>sponge(x,y,h,tc(near.sponge),1900+i)};
    const tall=['stag','plume','anem','stag','plume'],low=['brain','sponge','brain','anem','brain'],size={stag:190,plume:300,anem:250,sponge:170,brain:95};
    [[fx,-190,15,1.1,0],[fx,230,25,.9,0],[fx,-30,75,1.15,1],[fx,-430,30,.85,1],[fx,380,15,1.1,0],[fx,-320,10,1.1,0],[fx,120,45,1,1],[fx,560,40,1,1],
     [ox,0,10,.8,0],[ox,90,35,.85,0],[ox,-130,55,.9,1],[ox,-250,15,.8,0]].forEach(([c,dx,dq,h,o],i)=>{
      const k=(o?low:tall)[floor(r()*5)],x=c+side*(dx+(r()-.5)*120),y=fl(x)+dq*(.6+.8*r()),z=mix(.85,1.2,sat((y-800)/240))*(.8+.4*r());
      if(r()<.88)items.push({y,f:()=>kinds[k](x,y,size[k]*h*z,i)});
    });
    items.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
    const dk=blend(p[0],fogC,.12),fm=[[W/2-side*pick(820,960),460,150],[W/2+side*pick(820,960),300,60]];
    const fg=x=>1055+10*sin(x*.005)+fbm(x*.005,40,4)*30-fm.reduce((s,[c,w,h])=>s+h*sqrt(max(0,1-((x-c)/w)**2)),0);
    const fd=c=>blend(c,dk,.86);
    soft(fm[0][0]+side*110,fg(fm[0][0]+side*110)+10,420,[dk,dk,fd(p[2])],1990);
    stag(fm[0][0]-side*60,fg(fm[0][0])+12,250,[dk,dk,fd(p[4])],1991);
    terrain(fg,vertical(900,H,blend(dk,fogC,.25),dk),4);
    C.beginPath();for(let x=0;x<=W;x+=8)C.lineTo(x,fg(x)+2);line(fd(p[3]),3,.6);
    brain(fm[1][0],fg(fm[1][0])+18,150,[dk,fd(shade(.4)),fd(p[4])],1992);
    const sn=random(1500);
    for(const [k,a] of [[.7,.12],[1.1,.22],[1.7,.3]]){
      C.beginPath();for(let i=0;i<260;i++){const x=sn()*W,y=sn()*H,r=k*(.8+sn()*.6);C.moveTo(x+r,y);C.arc(x,y,r,0,T)}fill(alpha(lite,a));
    }
    if(v.bubbles){
      const b=random(1600),bb=[];
      for(let i=0;i<6;i++){
        let x=80+b()*(W-160),ph=b()*T;for(let k=0;k<6&&abs(x-fx)<hh*.6;k++)x=80+b()*(W-160);let y=fl(x)-b()*150;
        while(y>-40){
          for(let k=0,n=1+floor(b()*2.4);k<n;k++){
            const q=(4+(1-y/H)*12)*(.5+b()),X=x+(b()-.5)*q*5,Y=y+(b()-.5)*q*4;
            bb.push([X,Y,q]);
          }
          y-=50+b()*110;x+=sin(y*.008+ph)*14+(b()-.5)*24;
        }
      }
      const ring=(f,o=0,k=1)=>{C.beginPath();for(const [X,Y,q] of bb){C.moveTo(X-q*o+q*k,Y-q*o);C.arc(X-q*o,Y-q*o,q*k,0,T)}f()};
      ring(()=>fill(alpha(lite,.24)));ring(()=>line(lite,2.2,.6));ring(()=>fill(alpha(dark?p[4]:p[0],.8)),.35,.28);
    }
  }
