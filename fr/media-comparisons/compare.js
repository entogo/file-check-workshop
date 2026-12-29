'use strict';
{
 const area=document.querySelector('.work');
 const rows=[...area.querySelectorAll('.pair tr')];
 const buttons=[...area.querySelectorAll('[data-field]')];
 function show(col){
  for(const row of rows)for(let i=1;i<3;i++)row.children[i].hidden=Boolean(col&&col!==i);
  for(const b of buttons)b.setAttribute('aria-pressed',String(Number(b.dataset.field)===col));
 }
 buttons.forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.field))));
 show(0);
 area.querySelector('.buttons').hidden=false;
}
