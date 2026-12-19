  function circuits(){
    const d=v.spacing,cols=Math.ceil(W/d)+4,rows=Math.ceil(H/d)+4,used=new Set(),chips=[];
    const index=(i,j)=>i+j*512,center=(i,j)=>[(i-1.5)*d,(j-1.5)*d],inside=(x,y)=>x>=0&&x<cols&&y>=0&&y<rows;
    rect(linear(0,H,W,0,p[0],shade(.19),p[0]));halo(1542,163,672,p[2],.25);
    for(let i=0;i<v.chips;i++){
      const r=i===0?4:2+floor(R()*2);
      for(let a=0;a<69;a++){
        const cx=round(pick(r+1,cols-r-2)),cy=round(pick(r+1,rows-r-2));
        if(chips.some(([x,y,l])=>abs(cx-x)<l+r+3&&abs(cy-y)<l+r+3))continue;
        chips.push([cx,cy,r]);
        for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++)used.add(index(cx+j,cy+k));break;
      }
    }
    const dirs=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],lights=random(642);
    function pad(x,y,color){if(!v.vias)return;circle(x,y,d*.159,p[0]);line(color,max(1,v.width*.7))}
    function route(x,y,a){
      if(!inside(x,y)||used.has(index(x,y)))return;
      const pts=[center(x,y)];used.add(index(x,y));
      for(let i=0,n=round(pick(5,27));i<n;i++){
        const turn=R()<.77?0:sign();let found=false;
        for(const dir of [turn,0,1,-1]){
          const angle=(a+dir+8)%8,[dx,dy]=dirs[angle],xx=x+dx,yy=y+dy;
          if(!inside(xx,yy)||used.has(index(xx,yy)))continue;
          if(dx&&dy&&used.has(index(x,yy))&&used.has(index(xx,y)))continue;
          pts.push(center(xx,yy));x=xx;y=yy;a=angle;found=true;used.add(index(x,y));break;
        }if(!found)break;
      }
      const lit=lights()*100<v.lights,color=lit?p[3]:shade(.37+lights()*.15);
      if(pts.length>1){
        path(pts);if(lit)line(p[3],v.width*3,.21);
        line(color,v.width,.95);pad(...pts[0],color);pad(...pts.at(-1),color);
      }else circle(...pts[0],d*.055,alpha(p[2],.6));
    }
    for(let [x,y,r] of chips){
      for(let j=-r+1;j<=r-1;j++)for(let side of [-1,1]){
        route(x+side*(r+1),y+j,side===1?0:4);route(x+j,y+side*(r+1),side===1?2:6);
      }
    }
    for(let i=0;i<rows*cols*3;i++)route(floor(R()*cols),floor(R()*rows),floor(R()*4)*2);
    for(let [x,y,r] of chips){
      const [cx,cy]=center(x,y),a=d*r;
      C.save();C.translate(cx,cy);
      for(let i=0;i<4;i++){
        C.rotate(P/2);
        for(let k=1-r;k<r;k++){
          segment(-a-d,k*d,-a+d,k*d,p[3],v.width);rect(p[2],-a-d*.36,k*d-d*.15,d*.85,d*.3);
        }
      }
      rect(p[0],-a,-a,2*a,2*a);C.beginPath();C.rect(-a,-a,2*a,2*a);line(p[2],3);
      rect(linear(-a,-a,a,a,shade(.39),p[0]),-a*.77,-a*.77,1.54*a,1.54*a);
      circle(-a*.56,-a*.56,d*.096,p[4]);C.restore();
    }
  }
