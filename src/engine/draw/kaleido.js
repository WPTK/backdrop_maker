  function kaleido(){
    const n=v.slices,a=T/n,off=pick(0,a),cx=pick(799,1121),cy=pick(444,636),count=v.layers;
    const layers=[];
    for(let j=0;j<=count;j++){
      const r=1480*(j/count)**1.52,ang=v.twist*.0043*a*sin(j*1.9+off);
      const layer={r,ang,z:pick(.045,.79),ratio:pick(.61,1.36),r2:pick(.82,1.44)};
      layers.push(layer);
    }
    const pt=(a,r)=>[cx+r*cos(a),cy+r*sin(a)];
    function tri(A,B,D,t){
      poly([A,B,D],linear(A[0],A[1],B[0],B[1],shade(t+.114),shade(t-.087)));
      line(v.gap?p[0]:shade(t),v.gap||.86/s,.85);
    }
    for(let j=0;j<count;j++)for(let i=0;i<n;i++){
      const b=off+a*i,l=layers[j],h=layers[j+1];
      const A=pt(b+l.ang,l.r),B=pt(b+a+l.ang,l.r),D=pt(b+h.ang,h.r),E=pt(b+a+h.ang,h.r);
      const F=pt(b+a*.5+(l.ang+h.ang)*.5,mix(l.r,h.r,.5*l.ratio)*cos(a*.5));
      tri(A,B,F,l.z);tri(D,E,F,l.z*.7+.07);tri(A,D,F,h.z*l.ratio);tri(B,E,F,h.z/l.r2);
    }
    if(v.jewel){
      const r=75;for(let i=0;i<n;i++)tri([cx,cy],pt(off+i*a,r),pt(off+(i+1)*a,r),.41+.45*(i%2));
    }
  }
