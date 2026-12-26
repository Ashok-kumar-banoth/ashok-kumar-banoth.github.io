const root='https://github.com/Ashok-kumar-banoth/';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=Object.fromEntries(projects.map(p=>[p[0],p]));
const titleFor=p=>p[1];
const projectHref=id=>'project.html?id='+encodeURIComponent(id);
const tagList=s=>s.split(' · ').map(t=>'<span>'+esc(t)+'</span>').join('');
const q=s=>document.querySelector(s);
const qa=s=>[...document.querySelectorAll(s)];
const menu=q('.menu');
if(menu)menu.addEventListener('click',()=>{const nav=q('#navigation');const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(on))});
qa('#navigation a').forEach(a=>a.addEventListener('click',()=>{q('#navigation').classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
if(q('#explorer-diagram')){
const modes={
ai:{title:'Retrieval & reasoning',id:'rag',nodes:[['Question','Input','The adaptive router decides which retrieval strategy best fits the question.'],['BM25','Sparse retrieval','Exact terms and identifiers can be matched using lexical search.'],['FAISS','Dense retrieval','Semantic embeddings retrieve passages that may use different wording.'],['Rank & verify','Grounded answer','Fuse results, rerank the candidates and verify every cited excerpt against the source passage.']]},
sde:{title:'Scheduling & recovery',id:'scheduler',nodes:[['Request API','Job submission','Persist immediate, scheduled or recurring jobs and retain request identity.'],['Worker A','Atomic claim','A short PostgreSQL transaction claims one eligible job using SKIP LOCKED.'],['Worker B','Competing claim','Another worker claims an independent job rather than waiting on the same locked row.'],['Durable result','Leases & fencing','Heartbeats renew leases; retries recover expired attempts and fencing rejects stale results.']]}
};
let current='ai';
function mode(name){current=name;const m=modes[name];q('#explorer-title').textContent=m.title;q('#explorer-link').href=projectHref(m.id);qa('[data-mode]').forEach(b=>{const on=b.dataset.mode===name;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});const btn=(n,i)=>'<button class="explorer-node" data-node="'+i+'" aria-pressed="false">'+esc(n[0])+'<small>'+esc(n[1])+'</small></button>';
q('#explorer-diagram').innerHTML=btn(m.nodes[0],0)+'<div class="branch-line"></div><div class="split-line"></div><div class="explorer-branch">'+btn(m.nodes[1],1)+btn(m.nodes[2],2)+'</div><div class="split-line reversed"></div><div class="branch-line"></div>'+btn(m.nodes[3],3);qa('[data-node]').forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.node))));select(0)}
function select(i){let n=modes[current].nodes[i];qa('[data-node]').forEach(b=>{const on=Number(b.dataset.node)===i;b.classList.toggle('chosen',on);b.setAttribute('aria-pressed',String(on))});q('#explorer-info').innerHTML='<div><b>'+esc(n[0])+'</b><p>'+esc(n[2])+'</p></div>';}
qa('[data-mode]').forEach(b=>b.addEventListener('click',()=>mode(b.dataset.mode)));mode('ai');
q('#seat-grid').innerHTML=Array.from({length:40},()=>'<span class="seat"></span>').join('');
let filter='all';
const ai=projects.filter(p=>p[2]!=='SDE');
const sde=['scheduler','booking','judge','threads','knowledge','graph'].map(id=>P[id]);
function row(p,track){const [id,title,cat,label,repo,desc,approach,metric,context]=p;return '<a class="project-row '+track+'" href="'+projectHref(id)+'"><div><span class="category">'+esc(label)+'</span><h4>'+esc(title)+'</h4><p>'+esc(desc)+'</p></div><div class="p-metric"><b>'+esc(metric)+'</b><p>'+esc(context)+'</p></div><span class="row-link" aria-hidden="true">↗</span></a>'}
function render(){const term=q('#search').value.trim().toLowerCase();const match=p=>p.flat().join(' ').toLowerCase().includes(term);const a=ai.filter(match),s=sde.filter(match);q('#ai-grid').innerHTML=a.map(p=>row(p,'ai')).join('');q('#sde-grid').innerHTML=s.map(p=>row(p,'sde')).join('');q('#ai-count').textContent=a.length+' project'+(a.length===1?'':'s');q('#sde-count').textContent=s.length+' project'+(s.length===1?'':'s');q('#ai').hidden=filter==='sde'||a.length===0;q('#sde').hidden=filter==='ai'||s.length===0;q('#empty').hidden=!(q('#ai').hidden&&q('#sde').hidden)}
qa('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;qa('[data-filter]').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});render()}));q('#search').addEventListener('input',render);render();
}
if(q('#case-root')){
const id=new URLSearchParams(location.search).get('id');const p=P[id];if(!p){q('#case-root').innerHTML='<h1>Project not found</h1><p>Return to the project collection to explore the full portfolio.</p><a class="button primary" href="index.html#work">All projects</a>';}else{
const [id,title,cat,label,repo,desc,approach,metric,context,test,tech,steps]=p;const d=caseData[id];const branch=id==='judge'?'phase-1-architecture':'main';
document.title=title+' — Ashok Kumar Banoth';
const related=projects.filter(x=>x[0]!==id&&(cat==='Both'||x[2]===cat||x[2]==='Both')).slice(0,2);
q('#case-root').innerHTML='<a class="back-link" href="index.html#'+(cat==='SDE'?'sde':'ai')+'">← Back to projects</a><div class="case-hero"><div><p class="eyebrow">'+esc(label)+'</p><h1>'+esc(title)+'</h1><p class="case-intro">'+esc(desc)+'</p><div class="tags">'+tagList(tech)+'</div><div class="actions"><a class="button primary" href="'+root+repo+'" target="_blank" rel="noopener">View repository ↗</a><a class="button secondary" href="'+root+repo+'/blob/'+branch+'/'+d.evidence+'" target="_blank" rel="noopener">Technical evidence</a></div></div><div class="score-panel"><p class="eyebrow">DOCUMENTED RESULT</p><strong>'+esc(metric)+'</strong><p>'+esc(context)+'</p><p class="test">'+esc(test)+'</p></div></div><section class="case-section"><p class="eyebrow">PROBLEM</p><h2>What this project addresses</h2><p>'+esc(d.problem)+'</p></section><section class="case-section"><p class="eyebrow">ARCHITECTURE</p><h2>How the system works</h2><p>'+esc(approach)+'</p><div class="flow-diagram">'+steps.map((step,i)=>'<div class="flow-step"><em>Stage '+(i+1)+'</em><b>'+esc(step)+'</b></div>').join('')+'</div><div class="design-grid">'+d.choices.map(([a,b])=>'<article><h3>'+esc(a)+'</h3><p>'+esc(b)+'</p></article>').join('')+'</div></section><section class="case-section"><p class="eyebrow">EVALUATION</p><h2>Results and evidence</h2><div class="case-bench">'+d.results.map(([value,label])=>'<div><b>'+esc(value)+'</b><span>'+esc(label)+'</span></div>').join('')+'</div><div class="case-warning"><strong>Scope &amp; limitations</strong><p>'+esc(d.limit)+'</p></div><div class="source-links"><a class="button secondary" href="'+root+repo+'" target="_blank" rel="noopener">Repository &amp; reproduction instructions</a><a class="button secondary" href="'+root+repo+'/blob/'+branch+'/'+d.evidence+'" target="_blank" rel="noopener">Read technical evidence</a></div></section><section class="case-section"><h2>Explore more work</h2><div class="related">'+related.map(x=>'<a href="'+projectHref(x[0])+'">'+esc(titleFor(x))+'<span>↗</span></a>').join('')+'</div></section>';
}}
