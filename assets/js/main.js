{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang='en';
const L=(en,zh)=>lang==='zh'?zh:en;

/* cover: cherry burst, jelly cubes, parallax (looping bubbles are pure CSS) */
const cover=$('#cover');
const bubble=(x,y)=>{if(reduce)return;const b=document.createElement('span');const r=.5+Math.random()*1.6;b.className='bub';b.style.cssText=`width:${r}cqw;height:${r}cqw;left:${x??Math.random()*100}%;top:${y??(85+Math.random()*15)}%;--dx:${(Math.random()-.5)*6}cqw;animation-duration:${6+Math.random()*6}s`;cover.appendChild(b);b.addEventListener('animationend',()=>b.remove())};
const jig=()=>$$('.cube').forEach((k,i)=>setTimeout(()=>{k.classList.remove('jig');void k.offsetWidth;k.classList.add('jig')},i*90));
$$('.cube').forEach(k=>k.addEventListener('animationend',()=>k.classList.remove('jig')));
$('#cherry').addEventListener('click',e=>{const c=e.currentTarget;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');for(let i=0;i<14;i++)bubble(84+Math.random()*12,22+Math.random()*10);jig()});
if(!reduce&&matchMedia('(pointer:fine)').matches){
const cubes=$$('.cube'),tags=$$('.tag2');
const setP=(el,x,y)=>{el.style.setProperty('--px',x+'cqw');el.style.setProperty('--py',y+'cqw')};
cover.addEventListener('pointermove',e=>{const r=cover.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;cubes.forEach((k,i)=>{const d=(i%2?1.6:1)*1.2;setP(k,-dx*d,-dy*d)});tags.forEach(t=>{const i=+t.dataset.c,d=(i%2?1.6:1)*1.2;setP(t,-dx*d,-dy*d)})});
cover.addEventListener('pointerleave',()=>{cubes.forEach(k=>setP(k,0,0));tags.forEach(t=>setP(t,0,0))})}

/* copy email */
const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2200)};
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('xiyueliang6480@gmail.com');toast(L('Email copied','邮箱已复制'))}catch(e){toast('xiyueliang6480@gmail.com')}}));

/* AI pipeline: [title, sub, body, tools] in en and zh */
const steps={
en:[
['Brief & research','Input and synthesis','Briefs, interview notes and existing specs go into Claude Code and Markdown, and come out as a problem statement, constraints and open questions.','Claude Code · Markdown'],
['AI-assisted explore','Options at speed','Several layout directions are generated in minutes, so review time goes to choosing between ideas rather than drawing each one.','Figma Make · Stitch · Google AI Studio'],
['Human review gate','Judgement call','Every option is checked against business rules, compliance and the design system before it moves on. Models are collaborators, not autopilots.','Design review · stakeholder check'],
['Refine & spec','Markdown','The chosen direction is rebuilt with library components; behaviour, states and edge cases are written as a Markdown spec.','Figma · Markdown spec authoring'],
['Handoff & build','To engineering','Spec and a runnable scaffold go to engineering together (see the Frontend Handoff Pack).','Claude Code · Codex · Git']],
zh:[
['Brief 与研究','输入与整合','Brief、访谈记录和现有 spec 放进 Claude Code 和 Markdown，整理出问题定义、限制条件和待解问题。','Claude Code · Markdown'],
['AI 辅助探索','快速出方案','几分钟内生成多个布局方向，评审时间花在挑选，而不是逐个画稿。','Figma Make · Stitch · Google AI Studio'],
['人工评审关卡','判断','每个方案都要对照业务规则、合规要求和 design system 检查后才能往下走。模型是协作者，不是自动驾驶。','设计评审 · 利益相关方确认'],
['细化与 spec','Markdown','选定方向用 library 里的 component 重建；交互、state 和边界情况写成 Markdown spec。','Figma · Markdown spec 撰写'],
['Handoff 与开发','交给工程','Spec 和可运行的代码脚手架一起交给工程团队（见 Frontend Handoff Pack）。','Claude Code · Codex · Git']]};
const sw=$('#steps'),sb=$('#stepbox');let curStep=0;
const renderSteps=()=>{const S=steps[lang];sw.innerHTML=S.map((s,i)=>`<button role="tab" id="st${i}" aria-selected="${i===curStep}"><b>${s[0]}</b><span>${s[1]}</span></button>`).join('');showStep(curStep)};
const showStep=i=>{curStep=i;sw.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',i===j));const s=steps[lang][i];sb.innerHTML=`<b>${s[0]}</b> · ${s[1]}<p style="margin:6px 0 8px">${s[2]}</p><span class="pill">${s[3]}</span>`};
sw.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showStep(+b.id.slice(2))});
sw.addEventListener('keydown',e=>{const cur=+document.activeElement.id?.slice(2);if(isNaN(cur))return;let n=e.key==='ArrowRight'?cur+1:e.key==='ArrowLeft'?cur-1:null;if(n===null)return;n=(n+5)%5;$('#st'+n).focus();showStep(n)});

/* variant bars (property names stay in English: they are Figma property names) */
const bars=[['State',111],['Type',101],['Size',78],['Brand',33,1],['Status',23,1]];
$('#bars').innerHTML=bars.map(b=>`<div class="bar"><span>${b[0]}</span><i><s class="${b[2]?'alt':''}" style="--w:${b[1]/111*100}%"></s></i><em>${b[1]}</em></div>`).join('');

/* state matrix: name, zh name, en text, zh text */
const states=[
['Empty','空状态','First visit or nothing yet: say why it is empty and offer the one action that fills it.','首次访问或还没有内容：说明为什么是空的，并给出唯一能填满它的操作。'],
['Loading','加载中',"Skeletons that keep the layout still, so numbers don't jump when they arrive.",'用骨架屏稳住布局，数据到达时数字不会跳动。'],
['Error','出错','Plain cause plus a way out: retry, contact, or keep working with cached data.','说清原因并给出出路：重试、联系客服，或先用缓存数据继续操作。'],
['Partial','部分加载',"Some sources answered, some didn't. Show what we have and mark what is missing.",'有的数据源返回了，有的没有。先展示已有内容，并标出缺失部分。'],
['Bulk-edit','批量编辑','Selecting many rows changes the toolbar; every bulk action shows its count and can be undone.','选中多行后工具栏随之改变；每个批量操作都显示数量，并且可以撤销。'],
['Permission','权限','Read-only, hidden or request-access, decided by role and never by guesswork.','只读、隐藏还是申请访问，由角色决定，绝不靠猜。'],
['Zero-result','无结果','Filters matched nothing: show which filter to relax and a one-tap reset.','筛选后没有匹配项：提示该放宽哪个筛选条件，并提供一键重置。'],
['Overflow','溢出','Long names, 99+ counts and huge numbers: truncation and wrapping rules for each field.','超长名称、99+ 计数、超大数字：为每个字段定好截断与换行规则。']];
const stw=$('#states');let curState=0;
stw.innerHTML=states.map((s,i)=>`<button class="pill" data-i="${i}" aria-pressed="${i===0}">${s[0]}</button>`).join('');
const showState=i=>{curState=i;stw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));const s=states[i];$('#stateinfo').innerHTML=lang==='zh'?`<b>${s[0]} · ${s[1]}</b> ${s[3]}`:`<b>${s[0]}.</b> ${s[2]}`};
stw.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showState(+b.dataset.i)});

/* handoff tree: path, depth, en, zh */
const files=[
['project-handoff/',0,'The whole pack: one folder engineering can clone and run.','完整的交付包：工程团队克隆即可运行的一个文件夹。'],
['HANDOFF.md',1,'Start here. What is in the pack, how to run it and which backend work is still open.','从这里开始。包里有什么、怎么运行、还有哪些后端工作待完成。'],
['docs/',1,'Eight Markdown docs, one concern each.','八份 Markdown 文档，各管一件事。'],
['information-architecture.md',2,'Screens, routes and the navigation model.','页面、路由与导航模型。'],
['logic-rules.md',2,'Business rules and validation for each screen, written as testable statements.','每个页面的业务规则与校验，写成可测试的语句。'],
['component-inventory.md',2,'Every component with its props, variants and where it is used.','每个 component 的 props、variant 及使用位置。'],
['state-matrix.md',2,'Every screen against every state: empty, loading, error, partial and more.','每个页面对应每种 state：空、加载、出错、部分加载等。'],
['api-annotations.md',2,'Where each value comes from. API → mocks and a fetch stub; CONFIG → constants; STATIC → i18n; CMS → mocks with a note.','每个值的来源。API → mock 与 fetch 存根；CONFIG → 常量；STATIC → i18n；CMS → mock 加备注。'],
['i18n-coverage.md',2,'zh-HK and en key coverage; missing keys are listed, not hidden.','繁中（zh-HK）与英文的 key 覆盖情况；缺失的 key 会列出来，不会被隐藏。'],
['token-decisions.md',2,'Why each primitive became the semantic alias it did.','每个原始值为什么映射成现在的语义别名。'],
['design-tokens/tokens.json',1,'Style Dictionary-ready tokens, kept in sync with tokens.css.','可直接用于 Style Dictionary 的 token，与 tokens.css 保持同步。'],
['src/{atoms,molecules,organisms}',1,'Components by atomic level. Every state maps to a CSF3 Storybook story.','按原子层级组织的 component。每个 state 都对应一个 CSF3 Storybook story。'],
['public/assets/manifest.json',1,'Every asset the screens reference; verify checks that each one resolves.','页面引用的所有素材；校验时逐一确认能正确加载。'],
['scripts/verify-pack.mjs',1,'Runs the nine mechanical checks listed below, before anything is handed over.','交付前运行下方九项机械校验。'],
['start.command / .bat / .sh',1,'One double-click to run it on macOS, Windows or Linux.','在 macOS、Windows 或 Linux 上双击即可运行。']];
const tr=$('#tree');let curFile=1;
tr.innerHTML=files.map((f,i)=>`<button aria-pressed="${i===1}" data-i="${i}">${'   '.repeat(f[1])}${f[1]?'└ ':''}${f[0]}</button>`).join('');
const showFile=i=>{curFile=i;tr.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));const f=files[i];$('#fileinfo').innerHTML=`<div class="lab">${L('Selected file','当前文件')}</div><code>${f[0]}</code><p style="margin:8px 0 0">${L(f[2],f[3])}</p>`};
tr.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showFile(+b.dataset.i)});

/* index: project, domain, role (en), then zh project, domain, role, year, visibility, target, is-sub */
const rows=[
['Henderson Site 3 · CYSP','Real estate · membership, parking','Product designer','Henderson Site 3 · CYSP','地产 · 会员与停车','产品设计师','2025–26','masked','#complex'],
['HSBC One Wealth Platform','Wealth · RM tooling','UI/UX · components','HSBC One Wealth Platform','财富管理 · RM 工具','UI/UX · component','2024–25','masked','#ai'],
['Component library & chart system','DLS · Data viz · AI','System design','Component library 与图表系统','DLS · 数据可视化 · AI','系统设计','2024–25','full','#dls',1],
['AI assist & summary integration','AI · Product thinking','Integration design','AI 辅助与总结功能接入','AI · 产品思维','接入设计','2025','full','#ai',1],
['Frontend Handoff Pack (co-built)','Design-to-code · Tooling','Co-author','Frontend Handoff Pack（共建）','设计到代码 · 工具','共同作者','2025','full','#handoff'],
['YF Life Insurance (tablet)','Data viz · Complex UI','Product designer','YF Life 保险（平板）','数据可视化 · 复杂界面','产品设计师','2025','masked','#complex'],
['Insurance Bundle Sales','Complex UI · AI','Product designer','Insurance Bundle Sales','复杂界面 · AI','产品设计师','2024','masked','#read'],
['HSBC Life · GenAI demo video','Motion · AI','Concept · animation','HSBC Life · GenAI 演示视频','动效 · AI','概念 · 动画','2024','full','#ai'],
['Medsymphony (health SaaS)','Visual · DLS','Web designer','Medsymphony（医疗 SaaS）','视觉 · DLS','网页设计师','2024–25','index','#about'],
['Internal workflow tools','Process · Complex UI','Designer','内部工作流工具','流程 · 复杂界面','设计师','2023','full','#practice'],
['GT Annual Dinner · KV & card game','Visual & motion','Visual · graphic','GT 年会 · KV 与卡牌游戏','视觉与动效','视觉 · 平面','2026','full','#visual'],
['Freelance · Squidwich Studio & others','Brand · E-commerce','Designer','自由职业 · Squidwich Studio 等','品牌 · 电商','设计师','2022–','full','#visual']];
const labels={en:{all:'All',full:'Full',masked:'Masked',index:'Index'},zh:{all:'全部',full:'完整',masked:'打码',index:'仅列名称'}};
const heads={en:['Project','Domain','Role','Year','Visibility'],zh:['项目','领域','角色','年份','展示方式']};
const count=t=>rows.filter(r=>r[7]===t).length;
let curFilter='all';
const renderIndex=()=>{const lb=labels[lang],h=heads[lang],z=lang==='zh';
$('#idx tbody').innerHTML=rows.map(r=>`<tr data-v="${r[7]}" data-go="${r[8]}" tabindex="0" class="${r[9]?'sub':''}"><td data-l="${h[0]}"><b>${r[9]?'↳ ':''}${z?r[3]:r[0]}</b></td><td data-l="${h[1]}">${z?r[4]:r[1]}</td><td data-l="${h[2]}">${z?r[5]:r[2]}</td><td data-l="${h[3]}" style="white-space:nowrap">${r[6]}</td><td data-l="${h[4]}"><span class="tag ${r[7]}">${lb[r[7]]}</span></td></tr>`).join('');
fl.innerHTML=Object.keys(lb).map(k=>`<button class="pill" data-f="${k}" aria-pressed="${k===curFilter}">${lb[k]} · ${k==='all'?rows.length:count(k)}</button>`).join('');
$$('[data-count]').forEach(s=>s.textContent=L(`${count(s.dataset.count)} in index →`,`索引中 ${count(s.dataset.count)} 项 →`));
filter(curFilter)};
const fl=$('#filters');
const filter=f=>{curFilter=f;fl.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));$$('#idx tbody tr').forEach(r=>r.hidden=f!=='all'&&r.dataset.v!==f);try{localStorage.setItem('xl-filter',f)}catch(e){}};
fl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)filter(b.dataset.f)});
const goRow=r=>{const t=$(r.dataset.go);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth'})};
$('#idx tbody').addEventListener('click',e=>{const r=e.target.closest('tr');if(r&&!e.target.closest('a'))goRow(r)});
$('#idx tbody').addEventListener('keydown',e=>{if(e.key==='Enter'){const r=e.target.closest('tr');if(r)goRow(r)}});
try{const s=localStorage.getItem('xl-filter');if(s&&labels.en[s])curFilter=s}catch(e){}
$$('[data-jump]').forEach(b=>b.addEventListener('click',()=>{filter(b.dataset.jump);$('#index').scrollIntoView({behavior:reduce?'auto':'smooth'})}));

/* lightbox */
const lb=$('#lb'),shots=$$('[data-gal] .shot');let cur=0;
const open=i=>{cur=(i+shots.length)%shots.length;const s=shots[cur],im=s.querySelector('img');$('#lbimg').src=s.dataset.src;$('#lbimg').alt=im.alt;$('#lbcap').textContent=s.querySelector('.cap')?.textContent||im.alt;if(!lb.open)lb.showModal()};
shots.forEach((s,i)=>s.addEventListener('click',e=>{if(e.target.closest('a'))return;open(i)}));
$('#lbprev').onclick=()=>open(cur-1);$('#lbnext').onclick=()=>open(cur+1);$('#lbclose').onclick=()=>lb.close();
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')open(cur+1);if(e.key==='ArrowLeft')open(cur-1)});

/* nav: dropdown under 1080px */
const mb=$('#menubtn'),ml=$('#links');
const setMenu=o=>{mb.setAttribute('aria-expanded',o);ml.classList.toggle('open',o)};
mb.addEventListener('click',()=>setMenu(mb.getAttribute('aria-expanded')!=='true'));
ml.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('.navin'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){setMenu(false);mb.focus()}});

/* language: static text is swapped node by node from window.I18N_ZH (keyed by the English);
   the English original is kept, so switching back is exact. Dynamic blocks re-render from their own data. */
const ZH=window.I18N_ZH||{};
const SKIP='script,style,svg,code,h1,.tag2,.meta,.lang,[data-noi18n],#steps,#stepbox,#states,#stateinfo,#tree,#fileinfo,#filters,#idx tbody,#bars,[data-count]';
const orig=new Map();
const textNodes=()=>{const out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest(SKIP))return NodeFilter.FILTER_REJECT;return /\S/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});let n;while(n=w.nextNode())out.push(n);return out};
const nodes=textNodes();
nodes.forEach(n=>orig.set(n,n.nodeValue));
const titles={en:document.title,zh:'梁曦月 作品集'};
const setLang=l=>{
lang=l;
document.documentElement.lang=l==='zh'?'zh-Hans':'en';
nodes.forEach(n=>{const o=orig.get(n);if(l==='en'){n.nodeValue=o;return}const k=o.replace(/\s+/g,' ').trim(),t=ZH[k];if(t){const lead=o.match(/^\s*/)[0],tail=o.match(/\s*$/)[0];n.nodeValue=lead+t+tail}});
document.title=titles[l];
const lg=$('#lang');lg.querySelectorAll('span').forEach((s,i)=>s.classList.toggle('on',(i===1)===(l==='zh')));
lg.setAttribute('aria-label',l==='zh'?'切换语言：当前为中文':'Switch language: English is on');
renderSteps();showState(curState);showFile(curFile);renderIndex();
try{localStorage.setItem('xl-lang',l)}catch(e){}
};
$('#lang').addEventListener('click',()=>setLang(lang==='zh'?'en':'zh'));
let startLang='en';try{startLang=localStorage.getItem('xl-lang')||'en'}catch(e){}
setLang(startLang==='zh'?'zh':'en');

/* scroll spy */
const navA=$$('#links a');
const spy=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){navA.forEach(a=>{const on=a.getAttribute('href')==='#'+en.target.id;a.classList.toggle('on',on);if(on){const P=a.parentElement;P.scrollLeft=a.offsetLeft-P.clientWidth/2+a.offsetWidth/2}})}})},{rootMargin:'-45% 0px -50% 0px'});
navA.forEach(a=>{const s=$(a.getAttribute('href'));if(s)spy.observe(s)});
}

/* image fallback: if a viewer's policy refuses a plain file path, load the same file through fetch as a blob URL */
{
const done=new WeakSet();
const rescue=async img=>{
  if(done.has(img))return;done.add(img);
  const src=img.getAttribute('src');if(!src||src.startsWith('blob:')||src.startsWith('data:'))return;
  try{const r=await fetch(src);if(!r.ok)return;img.src=URL.createObjectURL(await r.blob())}catch(e){}
};
const watch=img=>{
  img.addEventListener('error',()=>rescue(img));
  if(img.complete&&img.naturalWidth===0&&img.getAttribute('src'))rescue(img);
};
document.querySelectorAll('img').forEach(watch);
const lbi=document.getElementById('lbimg');
if(lbi)lbi.addEventListener('error',()=>{done.delete(lbi);rescue(lbi)});
}
