'use strict';
const el=id=>document.getElementById(id),box=el('calc'),kind=box.dataset.kind,a=el('first'),b=el('second'),out=el('out'),detail=el('detail');
function calculate(){
 const x=a.valueAsNumber,y=b.valueAsNumber;
 const invalid=!a.validity.valid||!b.validity.valid||(kind==='ratio'?x>y:['delta','count','time'].includes(kind)&&x<y);
 out.classList.toggle('error',invalid);
 if(invalid){out.textContent=box.dataset.error;detail.textContent='';return}
 const cents=n=>Math.round(n*100);
 const money=n=>(n/100).toFixed(2);
 let val,explain;
 if(kind==='ratio'){val=(100*x/y).toFixed(2)+'%';explain=x+' ÷ '+y+' × 100'}
 if(kind==='time'||kind==='count'){val=String(x-y)+(kind==='time'?':00 UTC':'');explain=x+' − '+y}
 if(kind==='delta'){val=money(cents(x)-cents(y));explain=money(cents(x))+' − '+money(cents(y))}
 if(kind==='product'){val=money(x*cents(y));explain=x+' × '+money(cents(y))}
 if(kind==='round'){const raw=Math.round(y*1000),line=Math.floor((raw+5)/10)*x,sum=Math.floor((raw*x+5)/10);val=money(line-sum);explain=money(line)+' − '+money(sum)}
 out.textContent=val;detail.textContent=explain
}
for(const f of [a,b])f.addEventListener('input',calculate);
el('try').onclick=()=>{a.value=a.defaultValue;b.value=b.defaultValue;(box.dataset.change==='a'?a:b).value=box.dataset.alt;calculate()};
el('reset').onclick=()=>{a.value=a.defaultValue;b.value=b.defaultValue;calculate()};
el('print').onclick=()=>window.print();calculate();el('actions').hidden=false;el('print').hidden=false;

