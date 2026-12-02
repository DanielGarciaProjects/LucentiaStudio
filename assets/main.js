(()=>{const q=(s,c=document)=>[...c.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mt=q('.mt')[0],nav=q('#nav')[0];
mt?.addEventListener('click',()=>{const o=nav.classList.toggle('open');mt.setAttribute('aria-expanded',o)});
q('#nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
if(!rm){ // transição suave entre páginas
 q('a[href^="/"]').forEach(a=>a.addEventListener('click',e=>{const u=new URL(a.href);if(e.metaKey||e.ctrlKey||a.target||u.pathname===location.pathname)return;e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=a.href,300)}));
 addEventListener('pageshow',()=>document.body.classList.remove('out'));
 // luz que acompanha o cursor no hero
 const h=q('.hero')[0],g=q('.glow')[0];h&&g&&h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px')});
 // entrada sutil de títulos
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.2});
 q('.big,.steps li,.pc').forEach(el=>{if(el.closest('.hero'))return;el.setAttribute('data-r','');io.observe(el)});
}
// filtro de projetos
const fb=q('.flt button');fb.forEach(b=>b.addEventListener('click',()=>{fb.forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;q('.pc').forEach(c=>{const s=b.dataset.f==='todos'||c.dataset.kind===b.dataset.f;c.hidden=!s;n+=s});q('.empty')[0].hidden=n>0}));
// formulário: guarda o contato (Netlify Forms) e abre o WhatsApp com a mensagem pronta
const f=q('.fm')[0];if(f){const p=new URLSearchParams(location.search).get('servico');if(p&&f.servico.querySelector(`[value="${p}"]`))f.servico.value=p;
 const st=q('.st',f)[0],btn=q('button[type=submit]',f)[0];
 addEventListener('pageshow',()=>{btn.disabled=false;st.textContent=''});
 f.addEventListener('submit',async e=>{e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}
  btn.disabled=true;st.className='st sm';const wa=f.dataset.wa;st.textContent=wa?'Abrindo o WhatsApp…':'Enviando…';
  const nome=f.nome.value.trim(),emp=f.empresa.value.trim(),sv=f.servico.options[f.servico.selectedIndex].text,msg=f.mensagem.value.trim();
  const texto='Olá, Lucentia Studio! Sou '+nome+(emp?', da '+emp:'')+'.\n'+(f.servico.value==='outro'?'Gostaria de conversar sobre o meu negócio.':'Tenho interesse em: '+sv+'.')+'\n\n'+msg;
  try{await Promise.race([fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()}),new Promise((_,r)=>setTimeout(r,3500))])}catch(_){}
  location.href=wa?'https://wa.me/'+wa+'?text='+encodeURIComponent(texto):'/obrigado/'})}
})();

// Seção "Ser encontrado...": destaca cada linha do título conforme o passo correspondente passa pelo centro da tela
(()=>{const lns=[...document.querySelectorAll('#seq .ln')],lis=[...document.querySelectorAll('#how li')],sec=document.getElementById('apresentacao');
if(!lns.length||!lis.length||!sec)return;const wide=matchMedia('(min-width:901px)');let cur=-2;
function set(i){if(i===cur)return;cur=i;lns.forEach((l,k)=>l.classList.toggle('on',k<=i));lis.forEach((l,k)=>l.classList.toggle('on',k<=i))}
function update(){if(!wide.matches){set(99);return}
 if(sec.getBoundingClientRect().top>innerHeight*.8){set(-1);return}
 const mid=innerHeight*.5;let best=0,bd=1e9;lis.forEach((l,k)=>{const r=l.getBoundingClientRect(),d=Math.abs((r.top+r.bottom)/2-mid);if(d<bd){bd=d;best=k}});set(best)}
let tk=false;addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;update()})}},{passive:true});addEventListener('resize',update);update();})();
