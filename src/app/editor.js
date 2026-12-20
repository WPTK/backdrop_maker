// Options and history. A continuous slider or color edit occupies one undo step.
let merging=null,settings=[],paletteName='';
const getValue=(st,c)=>c.global?st[c.id]:st.values[c.id];
const setValue=(st,c,value)=>{if(c.global)st[c.id]=value;else st.values[c.id]=value};
function updateUndo(){
  $('#undo').disabled=!active.past.length;$('#redo').disabled=!active.future.length;
  const on=savedIndex(active.state)!==-1;
  setPressed($('#save'),on);$('#save span').textContent=on?'Saved':'Save';
  label($('#save'),on?'Remove this design from saved designs':'Save this variation');
}
function commit(change,merge=null){
  if(!active)return;
  const previous=active.state,next=clone(previous);
  change(next);if(key(next)===key(previous))return;
  if(!merge||merging!==merge){active.past.push(previous);if(active.past.length>75)active.past.shift()}
  active.state=next;merging=merge;active.future.length=0;
  if(!showingSaved)beforeShuffle=null;
  syncEditor();requestPreview(!!merge);rememberSoon();
}
function historyMove(from,to){
  if(!active||!active[from].length)return;
  merging=null;active[to].push(active.state);active.state=active[from].pop();
  if(!showingSaved)beforeShuffle=null;
  syncEditor();requestPreview();rememberSoon();
}
$('#undo').onclick=()=>historyMove('past','future');
$('#redo').onclick=()=>historyMove('future','past');
$('#save').onclick=()=>{bookmark(active.state,active.crop);updateUndo()};
$('#reset').onclick=()=>{active.crop={x:.5,y:.5};placeMark();commit(s=>Object.assign(s,defaultState(byId[s.id]),lookOf(s)));rememberSoon()};
$('#newSeed').onclick=()=>commit(s=>s.seed=newSeed(s.seed));
$('#seed').onchange=e=>{
  const raw=e.target.value.trim();
  if(/^\d{1,10}$/.test(raw)&&Number(raw)<=4294967295)commit(s=>s.seed=Number(raw));
  e.target.value=active.state.seed;
};
$('#seed').onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();e.target.blur()}
  if(e.key==='Escape'){e.target.value=active.state.seed;e.target.blur()}
};
$('#randomize').onclick=()=>commit(s=>{
  const options=Object.values(palettes).filter(c=>key(c)!==key(s.colors));
  s.seed=newSeed(s.seed);s.colors=[...options[Math.floor(Math.random()*options.length)]];
  for(const c of byId[s.id].controls){
    if(c.type==='toggle')s.values[c.id]=Math.random()<(c.init ? .74 : .34);
    else if(c.type==='choice')s.values[c.id]=Math.floor(Math.random()*c.options.length);
    else{
      const ratio=.06+Math.random()*.88;
      s.values[c.id]=+(c.min+Math.round(ratio*(c.max-c.min)/c.step)*c.step).toFixed(2);
    }
  }
  if(s.id==='solid'&&s.values.other===s.values.tone)s.values.other=s.values.tone%5+1;
});
function paletteOpen(open,focus=false){
  const b=$('#paletteButton'),menu=$('#paletteMenu');
  menu.hidden=!open;b.setAttribute('aria-expanded',String(open));
  if(open){
    const target=menu.querySelector('[aria-pressed=true]')||menu.firstElementChild;
    menu.scrollTop=target.offsetTop-menu.clientHeight/2+21;
    if(focus)target.focus({preventScroll:true});
  }else if(focus)b.focus({preventScroll:true});
}
for(const [name,colors] of Object.entries(palettes)){
  const b=document.createElement('button');b.innerHTML=name+dots(colors);b.dataset.palette=name;
  b.onclick=()=>{commit(s=>s.colors=[...colors]);paletteOpen(false,true)};
  $('#paletteMenu').append(b);
}
$('#paletteButton').onclick=()=>paletteOpen($('#paletteMenu').hidden,true);
document.addEventListener('pointerdown',e=>{if(!$('#paletteMenu').hidden&&!e.target.closest('#paletteButton,#paletteMenu'))paletteOpen(false)});
document.addEventListener('focusin',e=>{if(!$('#paletteMenu').hidden&&!e.target.closest('#paletteButton,#paletteMenu'))paletteOpen(false)});
$('#paletteMenu').onkeydown=e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();const dir=e.key==='ArrowDown'?1:-1,b=all('#paletteMenu button');
    b[(b.indexOf(e.target)+dir+b.length)%b.length].focus();
  }
};
for(let i=0;i<5;i++){
  const lab=document.createElement('label');lab.className='swatch';
  const input=document.createElement('input');input.type='color';input.setAttribute('aria-label','Edit color '+(i+1));
  input.oninput=()=>commit(s=>s.colors[i]=input.value,input);
  input.onchange=()=>{commit(s=>s.colors[i]=input.value,input);merging=null};
  lab.append(input);$('#swatches').append(lab);
}
function addControl(container,c){
  const lab=document.createElement('label');lab.className='control';
  if(c.type==='toggle'){
    lab.innerHTML='<span class="switch"><span>'+c.label+'</span><input type="checkbox" role="switch"><i aria-hidden="true"></i></span>';
  }else if(c.type==='choice'){
    lab.classList.add('pick');
    lab.innerHTML='<span>'+c.label+'</span><span class="choice"><select>'+c.options.map((o,i)=>'<option value="'+i+'">'+o+'</option>').join('')+'</select><i>'+icon('chevron')+'</i></span>';
  }else{
    lab.innerHTML='<span class="slider-heading"><span>'+c.label+'</span><output></output></span><input type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'">';
  }
  const input=lab.querySelector('input,select'),output=lab.querySelector('output');
  input.id='opt-'+c.id;input.setAttribute('aria-label',c.label);
  if(c.type==='toggle')input.onchange=()=>commit(s=>setValue(s,c,input.checked));
  else if(c.type==='choice')input.onchange=()=>commit(s=>setValue(s,c,+input.value));
  else {
    output.htmlFor=input.id;
    input.oninput=()=>commit(s=>setValue(s,c,+input.value),input);
    input.onchange=()=>{merging=null};
  }
  container.append(lab);settings.push({c,lab,input,output});
}
function createControls(d){
  settings=[];$('#controls').replaceChildren();$('#finish').replaceChildren();
  for(const c of d.controls)addControl($('#controls'),c);
  const finish=[range('brightness','Brightness',100,5,140,'%'),range('grain','Grain',0,0,100,'%')];
  if(d.id!=='solid')finish.unshift(range('intensity','Pattern intensity',100,0,100,'%'));
  for(const c of finish)addControl($('#finish'),{...c,global:true});
  $('#seedBlock').hidden=d.id==='solid';
}
function syncEditor(){
  const st=active.state;
  syncLook('editor',st);syncPage();
  $('#seed').value=st.seed;$('#seed').classList.toggle('long',String(st.seed).length>6);
  paletteName=Object.keys(palettes).find(n=>key(palettes[n])===key(st.colors))||'Custom';
  $('#paletteButton span').textContent=paletteName;
  all('#paletteMenu button').forEach(b=>setPressed(b,paletteName===b.dataset.palette));
  all('.swatch').forEach((lab,i)=>{
    lab.style.backgroundColor=st.colors[i];
    if(lab.firstChild.value!==st.colors[i])lab.firstChild.value=st.colors[i];
    lab.title='Edit color '+(i+1)+'  ·  '+st.colors[i].toUpperCase();
  });
  for(const {c,lab,input,output} of settings){
    lab.hidden=(st.id==='chart'&&!st.values.stars&&['count','size','glints'].includes(c.id))||
      (st.id==='facets'&&c.id==='stroke'&&!st.values.lines)||
      (st.id==='solid'&&['angle','other'].includes(c.id)&&!st.values.blend)||
      (st.id==='mosaic'&&c.id==='light'&&st.values.gap===0)||
      (pageOn()&&c.id==='intensity');
    const val=getValue(st,c);
    if(c.type==='toggle')input.checked=val;
    else if(c.type==='choice')input.value=String(val);
    else{
      input.value=val;output.textContent=val+c.unit;
      input.style.setProperty('--fill',(100*(val-c.min)/(c.max-c.min))+'%');
      input.setAttribute('aria-valuetext',val+c.unit);
    }
  }
  updateUndo();
}
