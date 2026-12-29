
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const bg=$('.burger'),nv=$('#nav');
if(bg)bg.addEventListener('click',()=>{const o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
const up=$('#up');if(up){addEventListener('scroll',()=>up.style.display=scrollY>400?'block':'none');up.onclick=()=>scrollTo({top:0,behavior:'smooth'})}
$$('.ac button').forEach(b=>b.onclick=()=>{const p=b.parentElement,o=p.classList.contains('open');$$('.ac').forEach(a=>a.classList.remove('open'));if(!o)p.classList.add('open')});
/* generic filter: chips (data-f) + search box over [data-item] */
function wire(scope){
  const items=$$('[data-item]',scope),chips=$$('.chip',scope),sr=$('.sr',scope),em=$('.empty',scope);let f='all';
  const run=()=>{const q=(sr?sr.value:'').toLowerCase().trim();let n=0;
    items.forEach(i=>{const ok=(f==='all'||i.dataset.cat===f)&&(!q||i.textContent.toLowerCase().includes(q));i.style.display=ok?'':'none';if(ok)n++});
    if(em)em.style.display=n?'none':'block'};
  chips.forEach(c=>c.onclick=()=>{chips.forEach(x=>x.classList.remove('on'));c.classList.add('on');f=c.dataset.f;run()});
  if(sr)sr.addEventListener('input',run);run();
}
$$('[data-filter]').forEach(wire);
/* contact form */
const form=$('#cf');
if(form)form.addEventListener('submit',async e=>{
  e.preventDefault();const m=$('#cm'),b=$('button[type=submit]',form);
  m.className='msg';m.style.display='none';b.disabled=true;b.textContent='Sending...';
  try{
    const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
    const d=await r.json();if(!r.ok)throw new Error(d.error||'Something went wrong.');
    m.textContent=d.message;m.className='msg ok';form.reset();
  }catch(err){m.textContent=err.message;m.className='msg er'}
  m.style.display='block';b.disabled=false;b.textContent='Send Inquiry';
});
