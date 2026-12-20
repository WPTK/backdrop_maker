// Gallery drafts and saved snapshots are independent. The latter survive a reload
// if the browser allows local storage for this file.
function newSeed(previous){
  let n;do{n=100000+Math.floor(Math.random()*900000)}while(n===previous);return n;
}
function validSaved(s){
  return s&&typeof s.uid==='string'&&/^[0-9a-z]+$/.test(s.uid)&&s.state&&Object.hasOwn(byId,s.state.id)&&
  Number.isInteger(s.state.seed)&&Number.isFinite(s.state.brightness)&&Number.isFinite(s.state.grain)&&
  Array.isArray(s.state.colors)&&s.state.colors.length===5&&s.state.colors.every(c=>/^#[0-9a-f]{6}$/i.test(c))&&
  s.state.values&&byId[s.state.id].controls.every(c=>{const v=s.state.values[c.id];return c.type==='toggle'?typeof v==='boolean':Number.isFinite(v)&&v>=c.min&&v<=c.max&&(c.type!=='choice'||Number.isInteger(v))});
}
// A setting added to a design after it was saved takes its default, so the saved picture is kept.
function withNewSettings(s){
  const v=s&&s.state&&s.state.values,d=s&&s.state&&Object.hasOwn(byId,s.state.id)&&byId[s.state.id];
  if(d&&v&&typeof v==='object')for(const c of d.controls)if(!Object.hasOwn(v,c.id))v[c.id]=c.init;
  return s;
}
const cropOf=c=>{const f=v=>Number.isFinite(v)?Math.min(1,Math.max(0,v)):.5;return {x:f(c?.x),y:f(c?.y)}};
let saved=load('saved',[]);saved=Array.isArray(saved)?saved.map(withNewSettings).filter(validSaved):[];
for(const s of saved){const {state}=s;
  if(!Number.isFinite(state.intensity))state.intensity=100;
  state.subdued=state.subdued===true;state.darkText=state.darkText===true;s.crop=cropOf(s.crop);
}
const savedIndex=state=>saved.findIndex(x=>imageKey(state)===imageKey(x.state));
function updateCount(){
  $('#savedCount').textContent=saved.length;$('#savedCount').hidden=!saved.length;
}
function bookmark(state,crop){
  const i=savedIndex(state);
  if(i<0)saved.unshift({uid:Date.now().toString(36)+newSeed().toString(36),state:clone(state),crop:cropOf(crop)});
  else saved.splice(i,1);
  const ok=store('saved',saved);
  say(i<0?(ok?'Design saved in this browser':'Saved for this session only'):(ok?'Removed from saved designs':'Removed for this session'));
  updateCount();
}
const newSession=(state,crop)=>({state:clone(state),past:[],future:[],crop:cropOf(crop)});
// Use one foreground selection throughout the gallery. Saved items always
// reopen exactly as bookmarked, including those from earlier versions.
const lookOf=st=>({subdued:st.subdued===true,darkText:st.darkText===true});
const galleryOptions=lookOf(load('look',{}));
const drafts=Object.fromEntries(designs.map(d=>[d.id,newSession({...defaultState(d),...galleryOptions})]));
let active=null,showingSaved=false,filter='All designs',savedFilter='All designs',compact=load('compact',false)===true;
let beforeShuffle,scrollPositions={gallery:0,saved:0},lastTile='';
const narrowGallery=matchMedia('(max-width:980px)');
function placeSwitch(){
  const group=$('#galleryLook');
  if(narrowGallery.matches)$('.filterbar').append(group);
  else $('#shuffleArea').before(group);
}
narrowGallery.addEventListener('change',placeSwitch);placeSwitch();
const filterValue=()=>showingSaved?savedFilter:filter;
const fits=state=>filterValue()==='All designs'||(filterValue()==='New'?newIds.has(state.id):byId[state.id].category===filterValue());
function dots(colors){return '<span class="palette-dots" aria-hidden="true">'+colors.map(c=>'<b style="background:'+c+'"></b>').join('')+'</span>'}
function selectFilter(title){
  if(showingSaved)savedFilter=title;else filter=title;
  fillGallery();
}
for(const title of ['All designs','New','Abstract','Fractal','Geometric','Landscape','Nature','Pattern','Space']){
  const b=document.createElement('button');b.textContent=title;b.className='filter';b.setAttribute('aria-label',title);
  b.onclick=()=>selectFilter(title);
  $('#filters').append(b);
  $('#categorySelect').add(new Option(title,title));
}
$('#categorySelect').onchange=e=>selectFilter(e.target.value);
function syncLook(which,st){
  const ink=$('#'+which+'Ink');
  $('#'+which+'Subdued').checked=st.subdued;
  ink.value=st.darkText?'dark':'light';
  ink.parentElement.hidden=!st.subdued&&(which==='gallery'||sample.hidden);
  if(which==='editor')sample.classList.toggle('ink',st.darkText);
}
function useLook(st){
  const look=lookOf(st);
  if(look.subdued===galleryOptions.subdued&&look.darkText===galleryOptions.darkText)return;
  Object.assign(galleryOptions,look);store('look',look);
  for(const session of Object.values(drafts))Object.assign(session.state,look);
  if(beforeShuffle)for(const snapshot of Object.values(beforeShuffle))Object.assign(snapshot,look);
}
function changeGalleryLook(){
  useLook({subdued:$('#gallerySubdued').checked,darkText:$('#galleryInk').value==='dark'});
  fillGallery();
}
$('#gallerySubdued').onchange=$('#galleryInk').onchange=changeGalleryLook;
$('#editorSubdued').onchange=e=>commit(s=>s.subdued=e.target.checked);
$('#editorInk').onchange=e=>commit(s=>s.darkText=e.target.value==='dark');

// Preview text sits above the bitmap and never enters the PNG. Remember its
// position as a fraction of the available space, including in expanded view.
const art=$('#artwork'),sample=$('#sample');
let sampleX=.25,sampleY=.48,dragSample=null;
function positionSample(x=sampleX,y=sampleY){
  sampleX=Math.min(1,Math.max(0,x));sampleY=Math.min(1,Math.max(0,y));
  sample.style.left=sampleX*100+'%';sample.style.top=sampleY*100+'%';
  sample.style.transform='translate('+(-sampleX*100)+'%,'+(-sampleY*100)+'%)';
}
$('#sampleButton').onclick=()=>{
  sample.hidden=!sample.hidden;
  setPressed($('#sampleButton'),!sample.hidden);
  syncLook('editor',active.state);positionSample();
};
sample.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  e.preventDefault();
  sample.setPointerCapture(e.pointerId);
  dragSample={id:e.pointerId,x:e.clientX,y:e.clientY,fx:sampleX,fy:sampleY};
};
sample.onpointermove=e=>{
  if(dragSample?.id!==e.pointerId)return;
  positionSample(dragSample.fx+(e.clientX-dragSample.x)/Math.max(1,art.clientWidth-sample.offsetWidth),
    dragSample.fy+(e.clientY-dragSample.y)/Math.max(1,art.clientHeight-sample.offsetHeight));
};
sample.onlostpointercapture=()=>{dragSample=null};
sample.onkeydown=e=>{
  const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!dir)return;
  e.preventDefault();const amount=e.shiftKey ? .2 : .05;
  positionSample(sampleX+dir[0]*amount,sampleY+dir[1]*amount);
};


function layout(){
  $('#cards').classList.toggle('compact',compact);
  all('[data-mode]').forEach(b=>setPressed(b,(b.dataset.mode==='small')===compact));
}
all('[data-mode]').forEach(b=>b.onclick=()=>{compact=b.dataset.mode==='small';store('compact',compact);layout()});
function fillGallery(){
  layout();
  nearView?.disconnect();
  $('#galleryLook').hidden=$('#shuffleArea').hidden=showingSaved;
  syncLook('gallery',galleryOptions);
  $('#categorySelect').value=filterValue();
  $('#unshuffle').hidden=!beforeShuffle;
  const cards=$('#cards');
  cards.replaceChildren();
  const list=showingSaved?saved.map(entry=>({route:'saved/'+entry.uid,state:entry.state})):
    designs.map(d=>({route:'design/'+d.id,state:drafts[d.id].state}));
  all('.filter').forEach(b=>setPressed(b,filterValue()===b.textContent));
  const visible=list.filter(x=>fits(x.state));
  $('#empty').hidden=visible.length>0;
  if(!visible.length){
    const hasSaved=saved.length>0;
    $('#emptyTitle').textContent=hasSaved?'No saved designs in this category':'No saved designs yet';
    $('#emptyHint').textContent=hasSaved?'Try another category or view all your saved designs.':'Select the bookmark on a design to save it here.';
    $('#browse').textContent=hasSaved?'Show all saved designs':'Browse the gallery';
    $('#browse').onclick=()=>{if(hasSaved){savedFilter='All designs';fillGallery()}else location.hash='gallery'};
  }
  for(const {route,state} of visible){
    const name=byId[state.id].name;
    const card=document.createElement('article');card.className='card';
    const tile=document.createElement('a');tile.className='tile';tile.href='#'+route;
    tile.setAttribute('aria-label','Customize '+name);
    tile.innerHTML='<span class="picture"></span><span class="caption"><strong>'+name+'</strong>'+dots(state.colors)+'</span>';
    tile.onclick=()=>{lastTile=route};
    const b=document.createElement('button');b.className='icon-button mark-save';b.innerHTML=icon('bookmark');
    const sync=()=>{const on=savedIndex(state)!==-1;setPressed(b,on);label(b,on?'Remove '+name+' from saved designs':'Save '+name)};
    sync();
    b.onclick=()=>{
      bookmark(state,showingSaved?undefined:drafts[state.id].crop);
      if(!showingSaved){sync();return}
      // The cards are rebuilt: put focus on the card that took this one's place, the last, or the empty state's button.
      const at=[...cards.children].indexOf(card);
      fillGallery();
      const marks=all('#cards .mark-save');
      (marks[Math.min(at,marks.length-1)]??$('#browse')).focus();
    };
    card.append(tile,b);cards.append(card);scheduleTile(tile.firstChild,state);
  }
}
$('#shuffle').onclick=()=>{
  beforeShuffle={};
  for(const d of designs){
    const sess=drafts[d.id];
    if(!fits(sess.state))continue;
    beforeShuffle[d.id]=clone(sess.state);
    if(d.id==='solid')sess.state.values.tone=1+(sess.state.values.tone+Math.floor(Math.random()*4))%5;
    else sess.state.seed=newSeed(sess.state.seed);
  }
  fillGallery();
};
$('#unshuffle').onclick=()=>{
  if(beforeShuffle)for(const [id,s] of Object.entries(beforeShuffle))drafts[id].state=s;
  beforeShuffle=null;fillGallery();
};
