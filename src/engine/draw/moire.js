  function moire(){
    const n=v.layers,sp=v.spacing,w=(.1+v.weight*.0045)*(n>2?.8:1),ring=v.circles,cx=pick(420,1500),cy=pick(270,810),a0=R()*T,b0=R()*P;
    const D=v.offset*.95,amp=ring?27:126,f1=pick(.0011,.0019),f2=pick(.0015,.0026),ph=R()*T,eps=pick(.015,.035)*sign(),el=pick(1.03,1.22);
    const d=1.15/(s*sp),z=[0,0,0],out=[0,0,0],L=[],F=x=>{const f=floor(x);return f*w+min(x-f,w)};
    for(let k=0;k<n;k++){
      const m=k/(n-1)-.5,t=b0+m*v.twist*rad*(ring?.9:.11);
      L.push([cx-2*D*m*cos(a0),cy-2*D*m*sin(a0),cos(t),sin(t),1/(sp*(1+eps*m)),[.26,.32,.29][k],[.86,.98,.92][k]]);
    }
    field((x,y)=>{
      const g=exp(-((x-cx)**2+(y-cy)**2)/1.1e6);
      let B=0;
      for(let k=0;k<n;k++){
        const l=L[k],X=x-l[0],Y=y-l[1],u=X*l[2]+Y*l[3],q=Y*l[2]-X*l[3];
        z[k]=((ring?sqrt(u*u*el+q*q/el):q)+amp*(sin(u*f1+q*f2*.6+ph)+.6*sin(q*f2-u*f1*.8+ph*2.3)))*l[4];
        for(let j=0;j<k;j++)B+=.5-.5*cos(T*(z[k]-z[j]));
      }
      B=smooth(B/(n*(n-1)/2));
      const bg=rgbRamp[round(512*(.02+g*(.14+.12*B)))];
      out[0]=bg[0];out[1]=bg[1];out[2]=bg[2];
      for(let k=0;k<n;k++){
        const l=L[k],e=z[k]+w/2,c=(F(e+d/2)-F(e-d/2))/d*(.4+.6*g),col=rgbRamp[round(512*mix(l[5],l[6],B)*(.55+.45*g))];
        for(let i=0;i<3;i++)out[i]+=(col[i]-out[i])*c;
      }
      return out;
    });
  }
