  function warp(){
    const a=v.angle*rad,dx=cos(a),dy=sin(a),size=v.size,cx=pick(591,1420),cy=pick(298,766),phase=R()*T;
    // Sample the inverse transform for a seamless checkerboard.
    field((x,y)=>{
      const xx=x-cx,yy=y-cy,d=(xx*xx+yy*yy)/393000;
      const q=v.twist*.043*exp(-d),c=cos(q),sn=sin(q);
      const u=(xx*dx+yy*dy)*c-(yy*dx-xx*dy)*sn,vv=(xx*dx+yy*dy)*sn+(yy*dx-xx*dy)*c;
      const m=(u+v.warp*1.93*sin(vv*.005+phase))/size,n=(vv+v.warp*1.45*cos(u*.0058+phase))/size;
      const a1=m-floor(m),b1=n-floor(n),z=(floor(m)+floor(n))&1;
      const color=.5+.18*sin(vv*.003+phase)+.16*cos(u*.004);
      const e=min(a1,1-a1,b1,1-b1)*size,aa=max(.2,(.48+abs(q)*d*.58)/s);
      if(v.line)return mix(.065,.45+color*.55,sat((3-e+aa)/(2*aa)));
      return color*.48+.215+(z?1:-1)*.28*sat(e/aa);
    });
  }
