  function eclipse(){
    const x=pick(713,1210),y=pick(422,618),a=v.flare*rad,r=v.size;
    const X=x+r*.004*v.offset*cos(a),Y=y+r*.004*v.offset*sin(a),span=v.corona*6.8;
    rect(radial(x,y,r+span*1.9,shade(.75),[.38,shade(.25)],p[0]));
    if(v.stars)starField(1230,H,1.03,true);
    for(let i=0;i<3700;i++){
      const q=R()*T,u=sin(q),w=cos(q),n=fbm(w*6,u*6,5,.55);
      const h=r+max(13,(.45+n*.66)*span*(.33+R()**2)),xx=X+w*h,yy=Y+u*h;
      const grad=linear(X+r*w,Y+r*u,xx,yy,alpha(p[3],.7),alpha(p[2],.25),alpha(p[1],0));
      segment(X+w*(r-5),Y+u*(r-5),xx,yy,grad,pick(.51,3.3),.43);
    }
    circle(X,Y,r+6,radial(X,Y,r+6,p[4],[.91,p[3]],p[4]));
    for(let i=0;i<9;i++){
      C.beginPath();C.arc(X,Y,r+7+i*i*.38,0,T);line(p[3],2+i*3,.16-i*.014);
    }
    circle(x,y,r,radial(x,y,r,blend(p[0],'#000000',.54),p[0],shade(.084)));
    if(v.spark){
      const xx=X+(r+5)*cos(a),yy=Y+(r+5)*sin(a);
      halo(xx,yy,305,p[3],.83);halo(xx,yy,103,p[4],.91);fogBank(xx,yy,471,10,p[4],.54);
      star(xx,yy,24,p[4],true);
    }
  }
