// A site's background, opened here to make a wallpaper of it: #design/<id>/<settings>, from the Backdrop
// kit's studioLink(). The settings are JSON, URI-encoded: {seed, colors, values, brightness, intensity, grain, subdued, darkText, crop}.
// The editor writes the open draft's own address in this form (linkHash), marked in history.state so that neither Back nor a reload applies it as a link.
// Whatever in them makes no sense keeps the design's default; a setting is held to its range and its step.
// Each link becomes that design's draft once per page load: coming Back to the same address later keeps what
// was changed since. Seeds go up to 4294967295, as the kit's do.
// The first route after a load applies whatever address is there, the editor's own included: it is exactly what was on screen, look and all.
const linked=new Set();let firstRoute=true;
function fromLink(d,text){
  let o;try{o=JSON.parse(decodeURIComponent(text))}catch{return null}
  if(!o||typeof o!=='object'||Array.isArray(o))return null;
  const st={...defaultState(d),...galleryOptions},v=o.values&&typeof o.values==='object'?o.values:{};
  if(Number.isInteger(o.seed)&&o.seed>=0&&o.seed<=4294967295)st.seed=o.seed;
  if(Array.isArray(o.colors)&&o.colors.length===5&&o.colors.every(c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)))st.colors=o.colors.map(c=>c.toLowerCase());
  for(const c of d.controls){
    const x=Object.hasOwn(v,c.id)?v[c.id]:undefined;
    if(c.type==='toggle'){if(typeof x==='boolean')st.values[c.id]=x}
    else if(typeof x==='number'&&Number.isFinite(x)){
      const step=c.step>0?c.step:1,n=Math.min(c.max,Math.max(c.min,x));
      st.values[c.id]=Math.min(c.max,+(c.min+Math.round((n-c.min)/step)*step).toFixed(6));
    }
  }
  const b=whole(o.brightness,5,140),i=whole(o.intensity,0,100),g=whole(o.grain,0,100);
  if(b!==null)st.brightness=b;
  if(i!==null)st.intensity=i;
  if(g!==null)st.grain=g;
  if(typeof o.subdued==='boolean')st.subdued=o.subdued;
  if(typeof o.darkText==='boolean')st.darkText=o.darkText;
  return {state:st,crop:cropOf(o.crop)};
}
const linkOf=(st,crop)=>{const {seed,colors,values,brightness,intensity,grain,subdued,darkText}=st;return encodeURIComponent(key({seed,colors,values,brightness,intensity,grain,subdued,darkText,crop}))};
// The open draft's address carries it exactly, for the browser's Share and bookmarks; replaceState adds no step to Back and fires no hashchange.
function linkHash(){
  if(!active||showingSaved||drafts[active.state.id]!==active)return;
  const h='#design/'+active.state.id+(untouched(active,{})?'':'/'+linkOf(active.state,active.crop));
  if(h!==location.hash){linked.add(h);try{history.replaceState({own:true},'',h)}catch{}}
}
// Hash navigation works from file://, including ordinary browser Back and Forward.
if('scrollRestoration' in history)history.scrollRestoration='manual';
function route(){
  const [where,param,linkText]=location.hash.slice(1).split('/');
  const previous=active;
  if(previous&&!showingSaved)useLook(previous.state);
  nearView?.disconnect();
  if(!previous)scrollPositions[showingSaved?'saved':'gallery']=scrollY;
  if(box.open)collapse();
  paletteOpen(false);merging=null;
  ++version;++pageVersion;clearTimeout(delayTimer);clearTimeout(paintTimer);
  showingSaved=where==='saved';
  const first=firstRoute;firstRoute=false;
  if(where==='design'&&linkText&&Object.hasOwn(drafts,param)&&(first||!linked.has(location.hash)&&!history.state?.own)){
    linked.add(location.hash);
    const got=fromLink(byId[param],linkText);
    if(got){drafts[param]=newSession(got.state,got.crop);beforeShuffle=null}
  }
  const entry=showingSaved&&param&&saved.find(x=>x.uid===param);
  active=entry?newSession(entry.state,entry.crop):where==='design'&&Object.hasOwn(drafts,param)?drafts[param]:null;
  for(const a of [$('#navGallery'),$('#navSaved')])a.removeAttribute('aria-current');
  $(showingSaved?'#navSaved':'#navGallery').setAttribute('aria-current','page');
  $('#galleryPage').hidden=!!active;$('#editPage').hidden=!active;updateCount();
  if(active){
    $('#cards').replaceChildren();
    const def=byId[active.state.id];
    const back=$('#back');back.href=showingSaved?'#saved':'#gallery';label(back,showingSaved?'Back to saved designs':'Back to gallery');
    document.title=def.name+' — Backdrop';$('#designTitle').textContent=def.name;$('#designBlurb').textContent=blurbs[def.id]||'';
    preview.setAttribute('aria-label',def.name+' wallpaper preview');
    createControls(def);syncEditor();placeMark();thumbIntoPreview(active.state);requestPreview();
    window.scrollTo(0,0);$('#designTitle').focus({preventScroll:true});rememberSoon();
  }else{
    document.title=showingSaved?'Saved designs — Backdrop':'Backdrop — Wallpaper studio';
    $('#galleryHeading').textContent=showingSaved?'Saved designs':'Wallpaper studio';
    $('#subtitle').textContent=showingSaved?'Your saved variations in this browser.':designs.length+' designs to customize and export.';
    fillGallery();window.scrollTo(0,scrollPositions[showingSaved?'saved':'gallery']);
    if(previous&&lastTile)all('.tile').find(t=>t.hash==='#'+lastTile)?.focus({preventScroll:true});
  }
}
window.addEventListener('hashchange',route);
route();

