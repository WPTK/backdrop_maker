  function twinkle(){
    const dark=rgb(p[0]).reduce((a,b)=>a+b)<430,wa=v.wash/85,sz=v.size/100,gl=v.glow/100;
    const o=Array.from({length:8},()=>pick(0,250)),out=[0,0,0];
    const rim=(n,L,w,d)=>{const u=n-L;return u<0?smooth(sat(1+u/w)):1+d*exp(-u*14)};
    field((x,y)=>{
      const qx=x+90*noise(x*.0016+o[0],y*.0016+o[1]),qy=y+90*noise(x*.0016+o[2],y*.0016+o[3]);
      const cl=abs(noise(qx*.008+o[1],qy*.008+o[0])),a=fbm(qx*.002+o[4],qy*.002,5,.5)+.07*(cl-.35),b=fbm(qx*.0026+o[5],qy*.0026+o[6],3,.52)+.05*(cl-.35),u=(x-W/2)/W,w=(y-H*.45)/H;
      let t=.47+.07*noise(x*.0008+o[7],y*.0008)-.16*(u*u+w*w)-.05*(1-y/H);
      const m=.1*rim(a,.06,.04,.8)+.08*rim(a,.25,.04,.8)+.07*rim(b,.2,.12,0);
      t-=wa*(m-.1*smooth(sat((-.05-b)/.05))+.04*exp(-abs(b+.05)*30)+(.01+.1*m)*noise(x*.035+o[5],y*.035+o[2]));
      if(!dark)t=.62-t;
      const f=sat(t)*511.99,i=floor(f),k=f-i,A=rgbRamp[i],B=rgbRamp[i+1],h=((Math.imul((x*s|0)*7919^(y*s|0)*104729,0x9e3779b1)>>>0)/4294967296)-.5;
      for(let c=0;c<3;c++)out[c]=A[c]+(B[c]-A[c])*k+h;
      return out;
    });
    const dc='#'+rgb(p[4]).map(c=>round(c*(c/255)**1.2)).map(c=>c.toString(16).padStart(2,'0')).join(''),hi=blend(p[4],dark?'#ffffff':p[3],.4);
    const gc=dark?p[4]:p[0],items=[],dens=(x,y)=>1+.5*noise(x*.0015+o[3],y*.0015+o[6]);
    const fx=W*(.5+sign()*pick(.1,.27)),fy=H*pick(.32,.64);
    function place(r,tries,margin,gap){
      let best=null,bs=-1e9;
      for(let k=0;k<tries;k++){
        const x=pick(margin,W-margin),y=pick(margin,H-margin);
        let d=min(x+r*.6,W-x+r*.6,y+r*.6,H-y+r*.6)*2-r;
        for(const q of items)d=min(d,hypot(x-q.x,y-q.y)-(r+q.r)*gap);
        d*=d>0?dens(x,y):1;if(d>bs){bs=d;best=[x,y]}
      }
      return best;
    }
    if(v.moon){const r=122*sz,mr=random(299),a=mr()<.5?mix(-.9,-.2,mr()):P-mix(-.9,-.2,mr()),x=fx,y=fy;items.push({x,y,r:r*1.3,m:r,a,gx:-cos(a)*r*.4,gy:-sin(a)*r*.4})}
    const n=v.count,dec=pick(2.2,3.2);
    for(let i=0;i<n;i++){
      const r=mix(20*(.5+.5*sz),92*sz,exp(-i/dec))*pick(.86,1.24),[x,y]=i||v.moon?place(r,i<4?60:30,i<3?r*1.8:r*.3,1.5):[fx,fy];
      items.push({x,y,r,s:1,i});
    }
    const dots=[];
    for(let i=0;i<v.dots;i++){
      const r=pick(3.5,7)*(.6+.4*sz),[x,y]=place(r,10,8,1.6);items.push({x,y,r});dots.push([x,y,r,pick(.6,1)]);
    }
    for(const q of items)if(q.s||q.m){const x=q.x+(q.gx||0),y=q.y+(q.gy||0),r=q.r*(q.m?.85:1);halo(x,y,r*(1.9+2*gl),gc,.3*gl);halo(x,y,r*1.45,gc,.45*gl)}
    for(const [x,y,r,a] of dots){halo(x,y,r*(2+3*gl),gc,.4*gl);circle(x,y,r,alpha(p[4],a))}
    let st;
    function starShape(x,y,R0,rot,pl){
      const pts=[];
      for(let i=0;i<10;i++){
        const a=rot+i*P/5+(st()-.5)*.16,r=i%2?R0*pl*(1+(st()-.5)*.16):R0*(1+(st()-.5)*.24);
        pts.push([x+r*sin(a),y-r*cos(a),i%2]);
      }
      C.beginPath();
      const cor=i=>{const A=pts[(i+9)%10],V=pts[i],B=pts[(i+1)%10],k=V[2]?.2:.36;return [V[0]+(A[0]-V[0])*k,V[1]+(A[1]-V[1])*k,V[0]+(B[0]-V[0])*k,V[1]+(B[1]-V[1])*k]};
      const cs=pts.map((_,i)=>cor(i));
      C.moveTo(cs[0][0],cs[0][1]);
      for(let i=0;i<10;i++){
        const c=cs[i],V=pts[i],e=cs[(i+1)%10];C.quadraticCurveTo(V[0],V[1],c[2],c[3]);
        const dx=e[0]-c[2],dy=e[1]-c[3],bw=(st()-.25)*.08;
        C.quadraticCurveTo((c[2]+e[0])/2+dy*bw,(c[3]+e[1])/2-dx*bw,e[0],e[1]);
      }
      C.closePath();
    }
    for(const q of items.filter(q=>q.s).reverse()){
      st=random(300+q.i);const rot=(st()-.5)*.9,pl=mix(.46,.62,st()),gx=q.x-q.r*.25,gy=q.y-q.r*.3;
      starShape(q.x,q.y,q.r,rot,pl);
      C.fillStyle=stops(C.createRadialGradient(gx,gy,0,gx,gy,q.r*1.25),[hi,[.45,p[4]],[1,blend(p[4],dc,.7)]]);C.fill();
    }
    for(const q of items.filter(q=>q.m)){
      const r=q.m,a=q.a,d=r*.45,r2=r*.9,l=(d*d+r*r-r2*r2)/(2*d),f1=Math.acos(l/r),f2=Math.atan2(sqrt(r*r-l*l),l-d);
      C.beginPath();C.arc(q.x,q.y,r,a+f1,a-f1+T);C.arc(q.x+cos(a)*d,q.y+sin(a)*d,r2,a-f2,a+f2,true);C.closePath();
      const g=q.x-cos(a)*r*.5,h=q.y-sin(a)*r*.5-r*.2;
      C.fillStyle=C.strokeStyle=stops(C.createRadialGradient(g,h,0,g,h,r*1.3),[hi,[.45,p[4]],[1,blend(p[4],dc,.7)]]);C.fill();C.lineWidth=r*.1;C.stroke();
    }
  }
