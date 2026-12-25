{
const q=document.getElementById('q');
if(q){
  const y=document.getElementById('y'),l=document.getElementById('l'),d=document.getElementById('d'),n=document.getElementById('n');
  const items=[...document.querySelectorAll('li.pub')],groups=[...document.querySelectorAll('section.year')];
  const run=()=>{
    const s=q.value.trim().toLocaleLowerCase();let c=0;
    for(const i of items){
      const ok=(!s||i.textContent.toLocaleLowerCase().includes(s))&&(!y.value||i.dataset.y===y.value)&&(!l.value||i.dataset.l===l.value)&&(!d.checked||i.dataset.d==='1');
      i.hidden=!ok;if(ok)c++;
    }
    for(const g of groups)g.hidden=!g.querySelector('li.pub:not([hidden])');
    n.textContent=c;document.getElementById('none').hidden=c>0;
  };
  for(const e of[q,y,l,d])e.addEventListener('input',run);
  run();
}
}
