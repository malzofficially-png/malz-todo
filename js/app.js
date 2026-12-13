'use strict';
let tasks=read('tasks',[]), filter='All';
function render(){
  const items=tasks.filter(t=>filter==='All'||filter===t.cat);
  const count=items.filter(t=>t.done).length;
  const ratio=items.length?Math.round(count/items.length*100):0;
  $('ring').style.setProperty('--progress',ratio+'%');$('percent').textContent=ratio+'%';
  $('stats').textContent=count+' of '+items.length+' complete';
  $('filters').innerHTML=['All','Study','Work','Personal'].map(c=>'<button aria-pressed="'+(filter===c)+'" data-cat="'+c+'">'+c+'<span>'+tasks.filter(t=>c==='All'||t.cat===c).length+'</span></button>').join('');
  $('items').innerHTML=items.map(t=>'<div class="row line" data-id="'+Number(t.id)+'"><label class="row grow"><input type="checkbox" '+(t.done?'checked':'')+'><span class="grow">'+escapeText(t.text)+'</span></label><small>'+escapeText(t.cat)+'</small><button aria-label="Delete task" class="icon danger"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18 M9 6V3h6v3 M5 6l1 15h12l1-15 M10 10v7 M14 10v7"/></svg></button></div>').join('')||'<div class="empty">No tasks here yet.</div>';
  $('clear').disabled=!count;
}
function persist(){save('tasks',tasks);render();}
$('form').onsubmit=e=>{
  e.preventDefault();const text=$('task').value.trim();if(!text)return notify('Enter a task');
  tasks.unshift({id:Date.now(),text,cat:$('cat').value,done:false});
  if(filter!=='All')filter=$('cat').value;
  $('task').value='';persist();
};
$('filters').onclick=e=>{
  const b=e.target.closest('button');if(b){filter=b.dataset.cat;if(filter!=='All')$('cat').value=filter;render();}
};
$('items').onclick=e=>{
  const line=e.target.closest('.line');if(!line)return;
  const id=Number(line.dataset.id);
  if(e.target.closest('button'))tasks=tasks.filter(t=>t.id!==id);
  else if(e.target.matches('input'))tasks.find(t=>t.id===id).done=e.target.checked;
  else return;
  persist();
};
$('clear').onclick=()=>{tasks=tasks.filter(t=>!t.done||(filter!=='All'&&filter!==t.cat));persist();};
render();
