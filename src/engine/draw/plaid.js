  function plaid(){
    const z=pick(-1,1),width=v.width*.01,c=cos(v.angle*rad),sn=sin(v.angle*rad),w=v.size;
    const cols=p.map(rgb);
    function stripe(t){
      t=abs(t-round(t));
      if(v.pin&&abs(t-.246)<.011)return 4;
      if(abs(t-.39)<width*.031)return 3;
      if(t<.019*width)return 0;
      if(t<.244*width)return 2;
      if(t<.318*width)return 0;
      return t>.47?0:1;
    }
    field((x,y)=>{
      const u=x*c-y*sn,t=y*c+x*sn,a=cols[stripe(u/w+z)],b=cols[stripe(t/w-z*.54)];
      const grain=.5+v.fibers*.0043*min(1,s*1.7)*sin((u+t)*1.42);
      return [mix(a[0],b[0],grain),mix(a[1],b[1],grain),mix(a[2],b[2],grain)];
    });
  }
