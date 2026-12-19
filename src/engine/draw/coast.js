  function coast(){
    const theta=v.angle*rad,dx=cos(theta),dy=sin(theta),base=(.5-v.beach*.01)*W;
    const wet=(x,y)=>(x-960)*dx+(y-540)*dy-base+90*sin(y*.005)+122*fbm(.002*x,.003*y,4);
    const surf=v.foam/100;
    field((x,y)=>{
      const d=wet(x,y),q=fbm(x*.012,y*.013,4),t=fbm(x*.044,y*.047,3),u=d+19*q+8*t;
      if(u>1)return .742+.126*sat(u/112)+.035*q+.025*t;
      const wave=sin(u*.013*v.waves+q*.85);
      const z=.13+.41*exp(d*.0019)+.08*q+.022*t;
      const l=pow(max(0,wave),11)*.38+exp(-abs(u)/25)*.86;
      const foam=sat((.77+t+q*.72)*l*surf*1.86);
      const a=rgbRamp[round(512*sat(z))],b=rgbRamp[512];
      return [mix(a[0],b[0],foam),mix(a[1],b[1],foam),mix(a[2],b[2],foam)];
    });
    if(v.rocks)for(let j=0;j<58;j++){
      const x=pick(220,W),y=pick(0,H);
      if(wet(x,y)<60)continue;
      const r=2+R()**5*16,a=R()*P;
      oval(x+r*.49,y+r*.31,r*1.16,.77*r,a,alpha(p[0],.28));
      oval(x,y,r,.71*r,a,linear(x-r,y-r,x+r,y+r,p[4],p[1],p[0]));
    }
  }
