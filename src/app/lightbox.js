const box=$('#lightbox');
function expand(){
  paletteOpen(false);$('#fullImage').append(pageOn()?$('#pagePreview'):art);box.showModal();
}
function homeFrame(){$('#previewFrame').prepend(art);art.after($('#pagePreview'))}
function collapse(){if(box.open)box.close();homeFrame()}
box.onclose=homeFrame;
box.onclick=e=>{if(!e.target.closest('#sample,#cropMark'))collapse()};$('#expand').onclick=expand;
window.addEventListener('keydown',e=>{
  if(!active)return;
  if(box.open){if(e.key.toLowerCase()==='f')collapse();return}
  if(!$('#paletteMenu').hidden){if(e.key==='Escape'){e.preventDefault();paletteOpen(false,true)}return}
  if(e.target.matches('input,select,textarea')||e.altKey)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
    e.preventDefault();$(e.shiftKey?'#redo':'#undo').click();return;
  }
  if(e.metaKey||e.ctrlKey||e.repeat)return;
  if(e.key==='Escape')$('#back').click();
  else if(e.key.toLowerCase()==='f')expand();
  else if(e.key.toLowerCase()==='r')$('#randomize').click();
  else if(e.code==='Space'&&!e.target.closest('a,button')&&!$('#seedBlock').hidden){
    e.preventDefault();$('#newSeed').click();
  }
});
