const CONFIG={
  email:"deepakmurugan626@gmail.com",            // e.g. "you@example.com"
  github:"https://github.com/Deepak-5851",           // e.g. "https://github.com/your-username"
  linkedin:"https://www.linkedin.com/in/deepak-m-8969b4320",         // e.g. "https://www.linkedin.com/in/your-id"
  resumeUrl:"Deepak_M_Resume.pdf",        // link to your resume PDF
  formEndpoint:"",     // e.g. a Formspree URL "https://formspree.io/f/xxxx"
  college:"SASTRA Deemed to be University, Kumbakonam",
  gradYear:"July 2023 – May 2026",
  repos:{1:"https://github.com/Deepak-5851/CSV-Analytics-Assistant-AI-Powered-Data-Analysis-Tool",2:"https://github.com/Deepak-5851/trainyourmind",3:"https://github.com/Deepak-5851/LOAN-PREDICTION-ML",4:"https://github.com/Deepak-5851/SPAM-MAIL"},
  demos:{1:"https://csv-analytics-assistant-ai-powered.vercel.app/",2:"https://trainyourmind.vercel.app/"}             // e.g. {1:"https://github.com/you/csv-rag"}  keys are project numbers 1-5
};

export function initPortfolio() {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ico=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
/* content */
const hl=[["AI &amp; Machine Learning","Building predictive models and intelligent applications."],["Data Analytics","Transforming raw data into meaningful insights."],["Python &amp; Java","Developing efficient and practical solutions."],["Full-Stack Development","Building interactive applications and REST APIs."],["Problem Solving","Applying logical thinking to real-world challenges."],["Continuous Learning","Exploring emerging technologies and AI innovations."]];
$('#hl').innerHTML=hl.map(h=>`<div class="card">${h[0]}<small>${h[1]}</small></div>`).join('');
const skills=[
["Programming languages",'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',["Python","Java","JavaScript","SQL"]],
["Data science and analytics",'<path d="M3 3v18h18M7 14l4-4 3 3 5-6"/>',["Pandas","NumPy","Matplotlib","Seaborn"]],
["Machine learning",'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',["Scikit-learn","TensorFlow","Regression","Classification","Feature Engineering","Model Evaluation","Data Preprocessing","Exploratory Data Analysis"]],
["AI and generative AI",'<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',["Retrieval-Augmented Generation (RAG)","FAISS","LLM Integration","Ollama"]],
["Web development",'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',["React.js","Flask","FastAPI","REST APIs","Streamlit"]],
["Developer tools",'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',["Git","GitHub","VS Code","Jupyter Notebook","Google Colab"]]];
$('#skillgrid').innerHTML=skills.map(s=>`<div class="card"><h3>${ico(s[1])}${s[0]}</h3><div class="tags">${s[2].map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>`).join('');
const projects=[
{n:1,t:"Intelligent CSV Analytics Assistant using LLM and RAG",d:"Upload a CSV and ask questions in natural language. RAG with Sentence Transformers and FAISS retrieves relevant data, and Ollama (Llama 3.2) generates context-aware answers and insights.",s:["Python","React.js","FastAPI","RAG","FAISS","Ollama"],c:["ai","py","web"],g:["#10b981","#2dd4bf"]},
{n:2,t:"TrainYourMind",d:"A railway exam preparation platform (RRB NTPC, Group D, ALP and more): a full-stack web app with user registration, authentication and an interactive learning interface.",s:["Full-stack development","User authentication","Frontend/backend integration","Vercel deployment"],c:["web"],g:["#14b8a6","#10b981"]},
{n:3,t:"Loan Approval Prediction",d:"Predicts loan approval from applicant information with Logistic Regression, reaching 90% classification accuracy, validated with precision, recall and F1-score.",s:["Python","Pandas","NumPy","Scikit-learn","Logistic Regression"],c:["ai","py"],g:["#2dd4bf","#059669"]},
{n:4,t:"Spam Email Classifier",d:"Separates spam from legitimate emails with Multinomial Naive Bayes, reaching 98% accuracy. The trained model and vectorizer are served through a Flask web app for real-time detection.",s:["Python","Pandas","NumPy","Scikit-learn","NLP","Flask"],c:["ai","py"],g:["#34d399","#0d9488"]},
{n:5,t:"House Price Prediction",d:"A regression application that estimates property prices from housing features and historical property data.",s:["Python","Pandas","NumPy","Scikit-learn","Linear Regression"],c:["ai","py"],g:["#059669","#5eead4"]}];
const gh=ico('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>');
$('#pgrid').innerHTML=projects.map(p=>{const r=CONFIG.repos[p.n];return `<article class="card proj" data-c="${p.c.join(' ')}">
<div class="pv" style="background:linear-gradient(135deg,${p.g[0]}55,${p.g[1]}33)"><span>0${p.n}</span></div>
<div class="pb"><h3>${p.t}</h3><p>${p.d}</p><div class="tags">${p.s.map(t=>`<span class="tag${p.ph?' ph':''}">${t}</span>`).join('')}</div>
<div class="row">${r?`<a class="btn" href="${r}" target="_blank" rel="noopener">${gh}GitHub</a>`:`<span class="btn off" aria-disabled="true">${gh}Repo link to add</span>`}${CONFIG.demos[p.n]?`<a class="btn pri" href="${CONFIG.demos[p.n]}" target="_blank" rel="noopener">Live demo</a>`:''}</div></div></article>`}).join('');
const fl=[["all","All"],["ai","AI/ML"],["py","Python"],["java","Java"],["web","Web development"]];
$('#filters').innerHTML=fl.map((f,i)=>`<button class="btn" data-f="${f[0]}" aria-pressed="${i==0}">${f[1]}</button>`).join('');
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x==b));
 $$('.proj').forEach(c=>c.hidden=!(b.dataset.f=='all'||c.dataset.c.split(' ').includes(b.dataset.f)))});
/* links and config */
const C=CONFIG;
$$('[data-link]').forEach(a=>{const k=a.dataset.link,v=k=='email'?(C.email&&'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(C.email)):C[k];
 if(v){a.href=v;a.target='_blank';a.rel='noopener'}else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.title='Add your '+k+' in CONFIG';a.classList.add('off')}});
const rm=$('#rm');
async function dlResume(){try{const d=await claude.use('downloads');if(!d)throw 0;const b=await (await fetch(C.resumeUrl)).blob();await d.save({filename:'Deepak_M_Resume.pdf',data:b})}catch(e){if(e&&e.code=='declined')return;viewResume()}}
function viewResume(){$('#rf').src=C.resumeUrl;rm.style.display='block'}
$$('[data-res]').forEach(a=>{if(C.resumeUrl){a.href=C.resumeUrl;a.removeAttribute('target');if(a.dataset.res=='view'){a.addEventListener('click',e=>{e.preventDefault();viewResume()})}else{a.setAttribute('download','Deepak_M_Resume.pdf')}}else{a.removeAttribute('href');a.classList.add('off');a.setAttribute('aria-disabled','true')}});
const closeRm=()=>{rm.style.display='none';$('#rf').src='about:blank'};$('#rcl').onclick=closeRm;$('#rdl').onclick=()=>{const l=document.createElement('a');l.href=C.resumeUrl;l.download='Deepak_M_Resume.pdf';l.click()};addEventListener('keydown',e=>{if(e.key=='Escape')closeRm()});
if(!C.resumeUrl)$('#resnote').textContent='Resume PDF not linked yet. Set resumeUrl in CONFIG.';
$('#college').textContent=C.college;$('#grad').textContent=C.gradYear;
[['cemail',C.email,'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(C.email),'[Add email address]'],['cgh',C.github,C.github,'[Add GitHub link]'],['cli',C.linkedin,C.linkedin,'[Add LinkedIn link]']].forEach(([id,v,h,ph])=>{const a=$('#'+id);a.textContent=v?v.replace(/^https?:\/\/(www\.)?/,''):ph;if(v){a.href=h;a.target='_blank';a.rel='noopener';a.classList.remove('ph')}else a.removeAttribute('href')});
$('#yr').textContent=new Date().getFullYear();
$('#cpy').onclick=async()=>{try{await navigator.clipboard.writeText(C.email);$('#cpy').textContent='Copied'}catch(e){$('#cpy').textContent=C.email}};
/* nav, theme, reveal */
const links=$('#links'),mb=$('#menu');
mb.onclick=()=>{const o=links.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
links.onclick=e=>{if(e.target.tagName=='A'){links.classList.remove('open');mb.setAttribute('aria-expanded',false)}};
const secs=$$('main section[id]').filter(s=>$(`.links a[href="#${s.id}"]`));
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'}).observe&&secs.forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+s.id))}),{rootMargin:'-45% 0px -50% 0px'}).observe(s));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
const toTop=$('#top');addEventListener('scroll',()=>toTop.classList.toggle('show',scrollY>600),{passive:true});
const root=document.documentElement;
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
$('#theme').onclick=()=>{const cur=root.dataset.theme||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'),n=cur=='dark'?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
/* typing roles */
const roles=["Aspiring AI/ML Engineer","Machine Learning Developer","Python Developer","Java Developer","AI Application Developer"],re=$('#roles');
if(reduce){re.textContent=roles[0]}else{let i=0,j=0,del=false;(function tick(){const w=roles[i];re.textContent=w.slice(0,j);
 if(!del&&j==w.length){del=true;return setTimeout(tick,1500)}
 if(del&&j==0){del=false;i=(i+1)%roles.length}
 j+=del?-1:1;setTimeout(tick,del?35:70)})()}
/* neural network canvas */
(function(){const cv=$('#net'),x=cv.getContext('2d');let W,H,pts=[],m={x:-999,y:-999},raf;
const col=()=>getComputedStyle(root).getPropertyValue('--ac').trim()||'#4d7cff';
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
 pts=Array.from({length:innerWidth<600?32:52},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
function draw(){x.clearRect(0,0,W,H);const c=col();
 pts.forEach(p=>{if(!reduce){p.x+=p.vx;p.y+=p.vy}if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1});
 for(let a=0;a<pts.length;a++){for(let b=a+1;b<pts.length;b++){const d=Math.hypot(pts[a].x-pts[b].x,pts[a].y-pts[b].y);if(d<95){x.strokeStyle=c;x.globalAlpha=(1-d/95)*.5;x.beginPath();x.moveTo(pts[a].x,pts[a].y);x.lineTo(pts[b].x,pts[b].y);x.stroke()}}
  const dm=Math.hypot(pts[a].x-m.x,pts[a].y-m.y);if(dm<130){x.strokeStyle='#5eead4';x.globalAlpha=(1-dm/130)*.8;x.beginPath();x.moveTo(pts[a].x,pts[a].y);x.lineTo(m.x,m.y);x.stroke()}}
 x.globalAlpha=1;pts.forEach((p,i)=>{x.fillStyle=i%5?c:'#2dd4bf';x.beginPath();x.arc(p.x,p.y,i%5?2:3.5,0,7);x.fill()});
 if(!reduce)raf=requestAnimationFrame(draw)}
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}});
cv.parentElement.addEventListener('pointerleave',()=>m={x:-999,y:-999});
new IntersectionObserver(es=>es.forEach(e=>{cancelAnimationFrame(raf);if(e.isIntersecting)draw()})).observe(cv);
addEventListener('resize',()=>{size();if(reduce)draw()});size();draw()})();
/* contact form */
$('#form').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,st=$('#status');let ok=true;
 $$('input:not(.hp),textarea',f).forEach(i=>{const er=i.nextElementSibling;let m='';
  if(!i.value.trim())m='This field is required.';else if(i.type=='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value))m='Enter a valid email address.';else if(i.name=='message'&&i.value.trim().length<10)m='Write at least 10 characters.';
  er.textContent=m;i.setAttribute('aria-invalid',!!m);if(m)ok=false});
 if(!ok){st.style.color='#f87171';st.textContent='Fix the highlighted fields and try again.';return}
 if(f._gotcha.value)return;
 if(!C.formEndpoint){window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(C.email)+'&su='+encodeURIComponent(f.subject.value)+'&body='+encodeURIComponent(f.message.value+'\n\n'+f.name.value+' ('+f.email.value+')'),'_blank');st.style.color='var(--mu)';st.textContent='Opening Gmail with your message. You can also email deepakmurugan626@gmail.com directly.';return}
 st.style.color='var(--mu)';st.textContent='Sending…';
 try{const r=await fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:f.name.value,email:f.email.value,subject:f.subject.value,message:f.message.value})});
  if(!r.ok)throw 0;st.style.color='#34d399';st.textContent='Message sent. Thank you, I’ll reply soon.';f.reset()}
 catch(_){st.style.color='#f87171';st.textContent='Message not sent. Check your connection and try again.'}});

}
