(()=>{
const root=document.querySelector('#desk'), inputs=[...root.querySelectorAll('input')], out=root.querySelector('output'), math=root.querySelector('#working'), locale=document.documentElement.lang, spec=JSON.parse(root.dataset.spec), id=spec.id
const valid=[
(a,b,c,d)=>a>0&&d<=Math.min(b,c)&&b+c-d<=a,
(a,b,c)=>b>0&&b<=a&&c<=b,
(a,b,c,d)=>a+c>0&&b<=a&&d<=c,
(a,b,c,d)=>a>0&&d<=Math.min(b,c)&&b+c-d<=a,
(a,b,c,d)=>a>0&&d<=Math.min(b,c)&&b+c-d<=a,
(a,b,c,d)=>a>d&&b<=a&&c<=Math.min(b,d)&&b-c<=a-d,
(a,b,c)=>b+c<=a+1e-7,
(a,b,c,d)=>d>0,
(a,b,c,d)=>b+c<=a+1e-7,
(a,b)=>b>0,
(a,b,c,d)=>a>0&&c<=d&&d>0,
()=>true,
(a,b,c,d)=>Math.min(a,b,c,d)>0,
(a,b)=>a<=23&&b<=14&&b<=a,
(a,b,c)=>c<=a+b+1e-7,
(a,b,c,d)=>a>0&&d<=Math.min(b,c)&&b+c-d<=a,
(a,b,c)=>b+c<=a+1e-7,
()=>true]
const calc=[
(a,b,c,d)=>(c-d)/a*100,
(a,b,c)=>a*c/b,
(a,b,c,d)=>(b+d)/(a+c)*100,
(a,b,c,d)=>(b+c-2*d)/a*100,
(a,b,c,d)=>(b+c-d)/a*100,
(a,b,c,d)=>(b-c)/(a-d)*100,
(a,b,c)=>a-b-c,
(a,b,c,d)=>a+b+c-d,
(a,b,c,d)=>a-b-c-d,
(a,b,c,d)=>d-(a*b+c),
(a,b,c,d)=>a*b*c/d,
(a,b,c,d)=>a+b-c-d,
(a,b,c,d)=>d-b*c/a,
(a,b)=>a-b,
(a,b,c)=>a+b-c,
(a,b,c,d)=>(a-b-c+d)/a*100,
(a,b,c,d)=>a-b-c-d,
(a,b)=>a-b]
function refresh(){
 const v=inputs.map(i=>i.valueAsNumber)
 const ok=inputs.every(i=>i.checkValidity())&&valid[id-1](...v)
 out.classList.toggle('bad',!ok)
 if(!ok){out.textContent=spec.err;math.textContent='';return}
 const raw=calc[id-1](...v)
 const digits=spec.unit==='t'?0:2
 const rounded=Math.sign(raw)*Math.round((Math.abs(raw)+1e-10)*100)/100
 out.textContent=spec.unit==='t'?vtime(raw):new Intl.NumberFormat(locale,{numberingSystem:'latn',maximumFractionDigits:digits,minimumFractionDigits:digits,useGrouping:false}).format(rounded||0).replace(/[\u200e\u200f\u061c]/g,'')+(spec.unit==='%'?'%':'')
 math.textContent=spec.expr.replace(/[A-D]/g,x=>String(v[x.charCodeAt(0)-65]))
}
const vtime=x=>String(x)+':00 UTC'
function restore(alt){
 inputs.forEach(i=>i.value=i.defaultValue)
 if(alt)inputs.at(-1).value=spec.alt
 refresh()
}
document.querySelector('#try').onclick=()=>restore(true)
document.querySelector('#reset').onclick=()=>restore(false)
document.querySelector('#print').onclick=()=>window.print()
root.oninput=refresh
document.querySelectorAll('[data-js]').forEach(n=>n.hidden=false)
refresh()
})()
