  function bokeh(){
    rect(linear(0,H,W,0,shade(.33),p[0],shade(.15),shade(.4)));
    const a=pick(-164,164),y0=H*v.focus*.01;
    for(let j=0;j<v.count;j++){
      const x=pick(-115,W+115),y=y0+(R()+R()-1)*764+sin(x*.003)*a,r=v.size*(.15+1.91*(j/v.count)**1.84)*pick(.59,1.24);
      const col=shade(pick(.34,1)),shine=pick(.07,.41);
      halo(x,y,r*2.2,col,shine*.43);
      const focus=pick(.7,.94);
      const g=radial(x,y,r,alpha(col,shine*.74),[focus-.051,alpha(col,shine)],[focus,alpha(col,shine+v.rim*.0035)],alpha(col,0));
      if(v.hex){
        poly(regular(x,y,r,6,.17),g);line(col,1+r*.014,v.rim*.004);
      }else circle(x,y,r,g);
    }
  }
