'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const author = 'Jia-Xian Jian';
const git = 'https://github.com/JianJiaXian/';
const miccai = 'https://papers.miccai.org/miccai-2026-sat/';
const workshops = 'Medical Image Computing and Computer Assisted Intervention -- MICCAI 2026 Workshops and Challenges';
const cvpr = 'Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops';
const papers = [
 {
  id:'rowavemed',year:2027,venue:'AAAI 2027',status:['Accepted','已接受'],
  title:'RoWaveMed: Rotation-Aware Wavelet Fusion for Efficient Multimodal Medical Segmentation',
  authors:[author,'Jenq-Neng Hwang','Pau-Choo Chung'],
  description:['On Kvasir-SEG, RoWaveMed scored 0.832 Dice at all four cardinal rotations. It used 3.85 GFLOPs per image, compared with 14.28 for U-Net.','在 Kvasir-SEG 上，RoWaveMed 在四個直角旋轉方向的 Dice 皆為 0.832。每張影像的運算量為 3.85 GFLOPs，U-Net 則為 14.28 GFLOPs。'],
  figure:'RoWaveMed architecture',url:'https://openreview.net/forum?id=XvHvO7KQUZ',code:git+'AAAI_RowaveMed_Codes',
  book:'Proceedings of the AAAI Conference on Artificial Intelligence',note:'Accepted'
 },
 {
  id:'lpt',year:2027,venue:'WACV 2027',status:['Accepted','已接受'],
  title:'Beyond Region Memory: Local Point Tracking for Vocal Cord Localization in Video Laryngoscopy',
  authors:['Huayu Wang','Gyungmin Ko','Jung Heon Kim',author,'Dae Kon Kim','Dong Keon Lee','Hsiang-Wei Huang','Pau-Choo Chung','Linda Shapiro','Richard B. Utarnachitt','Jenq-Neng Hwang','Nathan J. White'],
  url:'https://arxiv.org/abs/2610.38830',book:'Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision',note:'Accepted',label:'arXiv'
 },
 {
  id:'medirely',year:2026,venue:'MICCAI 2026 · ML-CDS Workshop',status:['Oral','口頭報告'],
  title:'MediRely: Reliability-Aware Retrieval for Robust Multimodal Clinical Decision Support',
  authors:[author,'Jenq-Neng Hwang','Pau-Choo Chung'],
  description:['When a report is missing, MediRely draws on similar X-rays and checks how closely the retrieved cases agree. It raised macro AUC from 0.722 to 0.777 on IU X-Ray without retraining.','缺少報告時，MediRely 會檢索相似的 X 光病例，再依病例間的一致性判斷資訊是否可靠。無須重新訓練，即可將 IU X-Ray 的 macro AUC 從 0.722 提升至 0.777。'],
  figure:'MediRely training and inference',url:miccai+'ML-CDS2026_005.html',code:git+'MediRely_GTC',codeTitle:['Demo code','展示版程式碼'],book:workshops,volume:'17262'
 },
 {
  id:'jpathgene',year:2026,venue:'MICCAI 2026 · MultiTab Workshop',status:['Poster','海報'],
  title:'JPathGene: Cross-Modal Latent Diffusion Predictive Learning between Histopathology Images and Genetic Profiles',
  authors:[author,'Wei-Chieh Sun','Shih-Chih Lin','Fang-Yi Lin','YunTung Chu','Jenq-Neng Hwang','Pau-Choo Chung'],
  description:['JPathGene uses uncertainty to decide how much a tissue image should influence a prediction based on gene expression. On TCGA-BRCA, it matched the gene-only AUC of 0.954 and reduced calibration error from 0.229 to 0.094.','JPathGene 用潛在擴散模型估計不確定性，判斷病理影像應如何補充基因表現資訊。在 TCGA-BRCA 上，AUC 與基因模型同為 0.954，校準誤差由 0.229 降至 0.094。'],
  figure:'JPathGene architecture',url:miccai+'MultiTab_018.html',code:git+'JPathGene',book:workshops,volume:'17263'
 },
 {
  id:'agreement',year:2026,venue:'MICCAI 2026 · FAIMI–BRIDGE–EPIMI Workshop',status:['Oral','口頭報告'],
  title:'Equal Accuracy, Unequal Agreement: Auditing Clinician–AI Agreement Fairness in Lung Nodule CT',
  authors:[author,'Ying-Yuan Chen','Pau-Choo Chung'],
  description:['Across 2,650 lung nodules from 875 patients, the model performed similarly across age groups against consensus labels. Its agreement with individual radiologists still differed by age.','我們分析 875 位病人的 2,650 顆肺結節。以共識標註評估時，模型在各年齡層的表現相近，但模型與個別放射科醫師的判斷一致性仍有年齡差異。'],
  figure:'Clinician–AI agreement across age groups',url:miccai+'FAIMI-BRIDGE-EPIMI_026.html',code:git+'Equal-Accuracy-Unequal-Agreement',book:workshops,volume:'17279'
 },
 {
  id:'prism',year:2026,venue:'CVPR 2026 · MSLR Workshop',
  title:'PRISM at SignEval 2026: Privacy-Preserving Radar-Based Italian Sign Language Recognition via ConvNeXt and Ensemble Learning',
  authors:['H. Wang','Z. Tan',author,'S. Zou','S. Huang','Pau-Choo Chung','Jenq-Neng Hwang'],
  url:'https://multimodal-sign-language-recognition.github.io/CVPR-2026/',label:'Program',book:cvpr,pages:'10622--10630'
 },
 {
  id:'anomaly',year:2026,venue:'CVPR 2026 · SVC Workshop',
  title:'Bridging Semantic and Structural Manifolds: Zero-Shot Single-Temporal Anomaly Detection in Remote Sensing',
  authors:['Shih-Chih Lin',author,'YunTung Chu','Wei-Chieh Sun','Fang-Yi Lin'],
  url:'https://openaccess.thecvf.com/content/CVPR2026W/SVC/papers/Lin_Bridging_Semantic_and_Structural_Manifolds_Zero-Shot_Single-Temporal_Anomaly_Detection_in_CVPRW_2026_paper.pdf',book:cvpr,pages:'1272--1280'
 },
 {
  id:'pediatric',year:2026,venue:'IEEE ISBI 2026 Workshop',
  title:'Robust Pediatric Brain Tumor Segmentation: Evaluating Modality Importance and Resilience in Missing-Modality Scenarios',
  authors:[author,'Shih-Chih Lin','Wei-Chieh Sun'],url:'https://doi.org/10.1109/ISBI61048.2026.11515316',
  book:'IEEE International Symposium on Biomedical Imaging Workshops',doi:'10.1109/ISBI61048.2026.11515316'
 },
 {
  id:'engraving',year:2025,venue:'Applied Sciences 2025',
  title:'Advanced Parameter Optimization for Laser Engraving Machines via Genetic Algorithms',
  authors:['C.-Y. Lee','C.-M. Wang',author],url:'https://www.mdpi.com/2076-3417/15/22/11925',journal:'Applied Sciences',volume:'15',number:'22',pages:'11925'
 }
];
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon = id => '<svg class="ico" aria-hidden="true"><use href="#icon-'+id+'"/></svg>';
const tr = (en,zh) => '<span class="en">'+esc(en)+'</span><span class="zh">'+esc(zh)+'</span>';
const projects={
 rowavemed:{
  question:['Can a model trace the same lesion after a 90° rotation?','影像旋轉 90°，模型還能描出相同的病灶輪廓嗎？'],
  method:['RoWaveMed selects a consistent orientation, segments the image, then rotates the mask back. This keeps the prediction aligned across 90° turns.','RoWaveMed 先把影像轉到模型選定的標準方向，完成分割後再把遮罩轉回原位，讓病灶邊界在每次旋轉 90° 後仍保持一致。'],
  comparison:['The worst-orientation Dice score on Kvasir-SEG was 0.832, compared with 0.817 for U-Net. RoWaveMed also used 73% fewer FLOPs.','在 Kvasir-SEG 上，四個方向中最低的 Dice 為 0.832，高於 U-Net 的 0.817，浮點運算量也減少了 73%。']
 },
 medirely:{
  question:['What can a chest X-ray tell us when the report is missing?','沒有放射科報告時，胸部 X 光能提供多少資訊？'],
  method:['MediRely retrieves X-rays from similar cases and checks how closely their reports agree before using that information to make a prediction.','MediRely 檢索影像相似的病例，先檢查這些病例的報告內容是否一致，再決定要採用多少資訊來預測。']
 },
 jpathgene:{
  question:['When does a tissue image add information beyond gene expression?','有了基因表現資料，病理影像還能提供哪些資訊？'],
  method:['A single tissue pattern can correspond to several genetic profiles. JPathGene models this uncertainty with latent diffusion and uses it to weight the image evidence.','同一種組織型態可能對應多種基因表現。JPathGene 透過潛在擴散模型估計這種不確定性，據此調整影像資訊在預測中的權重。'],
  comparison:['On TCGA-BRCA, the model matched the gene-only AUC of 0.954 and reduced expected calibration error from 0.229 to 0.094.','在 TCGA-BRCA 上，模型維持了僅用基因資訊時的 0.954 AUC，並將預期校準誤差由 0.229 降至 0.094。']
 },
 agreement:{
  question:['Can similar accuracy hide differences in clinician–AI agreement?','準確率相近，模型與醫師的判斷就一樣接近嗎？'],
  method:['We compared model predictions with individual radiologists’ ratings, accounting for how often radiologists agreed with one another within each age group.','我們先計算各年齡層中醫師彼此的判讀一致性，再比對模型預測和每位放射科醫師的評分。']
 }
};
function resources(p){
 const code=p.code?'<a href="'+p.code+'">'+icon('github')+tr(...(p.codeTitle||['Code','程式碼']))+'</a>':'';
 const label=p.label==='Program'?tr('Program','議程'):p.label||tr('Paper','論文');
 return '<div class="paper-links"><a href="'+p.url+'">'+icon('file')+label+'</a>'+code+'<button data-cite="'+p.id+'">'+icon('copy')+'BibTeX</button></div>';
}
function details(p){
 return '<div class="venue">'+esc(p.venue)+(p.status?'<span class="status">'+tr(...p.status)+'</span>':'')+'</div>';
}
function showProject(id){
 const p=papers.find(x=>x.id===id),data=projects[id];
 $$('[data-project]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.project===id)));
 const results=data.comparison||p.description;
 const resultText=tr(...results);
 const output=id==='medirely'?tr('On IU X-Ray, macro AUC rose from 0.722 to 0.777 without retraining. Expected calibration error fell from 0.144 to 0.056.','無須重新訓練，IU X-Ray 的 macro AUC 從 0.722 提升至 0.777，預期校準誤差從 0.144 降至 0.056。'):resultText;
 $('#spotlight').innerHTML='<div class="study">'+details(p)+'<h3>'+tr(...data.question)+'</h3><p>'+tr(...data.method)+'</p><p>'+output+'</p>'+resources(p)+'</div><button data-figure="'+p.id+'" class="plate" aria-label="Enlarge '+esc(p.figure)+'"><img src="assets/'+p.id+'.webp" alt="'+esc(p.figure)+'"><span>'+tr('Enlarge figure','放大圖片')+'</span></button>';
}
$$('[data-project]').forEach(b=>b.addEventListener('click',()=>showProject(b.dataset.project)));
showProject('rowavemed');
function paperMarkup(p){
 const names=p.authors.map(n=>n===author?'<strong>'+n+'</strong>':esc(n)).join(', ');
 return '<article id="'+p.id+'" class="paper"><div class="byline">'+details(p)+'</div><div><h3><a href="'+p.url+'">'+esc(p.title)+'</a></h3><p class="authors">'+names+'</p></div>'+resources(p)+'</article>';
}
$('#papers').innerHTML=papers.map(paperMarkup).join('');
function selectPapers(all){
 papers.forEach(p=>{$('#'+p.id).hidden=!all&&!p.figure&&p.id!=='lpt'});
 $('#all').setAttribute('aria-pressed',String(all));
 $('#featured').setAttribute('aria-pressed',String(!all));
}
$('#featured').onclick=()=>selectPapers(false);
$('#all').onclick=()=>selectPapers(true);
const revealLinkedPaper=()=>{if(papers.some(p=>!p.figure&&p.id!=='lpt'&&location.hash==='#'+p.id))selectPapers(true)};
selectPapers(false);revealLinkedPaper();window.addEventListener('hashchange',revealLinkedPaper);

const isChinese=()=>document.documentElement.lang==='zh-Hant';
function setLanguage(zh){
 document.documentElement.lang=zh?'zh-Hant':'en';
 const btn=$('#language');btn.lang=zh?'en':'zh-Hant';btn.textContent=zh?'EN':'中文';
 btn.setAttribute('aria-label',zh?'Switch to English':'切換為繁體中文');
 $('#mobile-menu').setAttribute('aria-label',zh?'導覽選單':'Navigation');
 $('#close').setAttribute('aria-label',zh?'關閉':'Close');
 document.title=zh?'簡嘉賢 Jia-Xian Jian — 電腦視覺與醫療人工智慧':'Jia-Xian Jian 簡嘉賢 — Computer Vision & Medical AI';
 try{localStorage.setItem('jj-lang',document.documentElement.lang)}catch{}
}
$('#language').onclick=()=>setLanguage(!isChinese());
try{if(localStorage.getItem('jj-lang')==='zh-Hant') setLanguage(true)}catch{}
const nav=$('#nav'),mobile=$('#mobile-menu');
function toggleNav(open){
 nav.classList.toggle('expanded',open);mobile.setAttribute('aria-expanded',String(open));
 mobile.innerHTML=icon(open?'close':'menu');
}
mobile.onclick=()=>toggleNav(!nav.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(mobile)&&nav.classList.contains('expanded'))toggleNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('expanded')){toggleNav(false);mobile.focus()}});
const sectionLinks=$$('#nav a');
function syncNav(){
 const last=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3;
 let active=null;
 for(const a of sectionLinks){if(last||$(a.hash).getBoundingClientRect().top<136)active=a}
 sectionLinks.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',syncNav,{passive:true});window.addEventListener('resize',syncNav);syncNav();
const viewer=$('#viewer'),content=$('#viewer-content');
function show(title,node){
 $('#viewer-title').textContent=title;content.replaceChildren(node);
 viewer.showModal();viewer.scrollTop=0;
}
function showImage(file,title){
 const pic=document.createElement('img');pic.src='assets/'+file+'.webp';pic.alt=title;
 show(title,pic);
}
const photoTitles={miccai:'MICCAI 2026, Strasbourg, France',cvpr:'CVPR 2026, Denver, Colorado'};
$$('[data-photo]').forEach(b=>b.onclick=()=>showImage(b.dataset.photo,photoTitles[b.dataset.photo]));
document.addEventListener('click', e=>{
 const b=e.target.closest('[data-figure]');
 if(!b)return;
 const p=papers.find(x=>x.id===b.dataset.figure);
 showImage(p.id,p.figure);
});
function bib(p){
 const key=p.authors[0].split(' ').at(-1).toLowerCase()+p.year+p.id;
 const fields={author:p.authors.join(' and '),title:'{'+p.title.replace('–','--')+'}',journal:p.journal,booktitle:p.book,year:p.year,volume:p.volume,number:p.number,pages:p.pages,doi:p.doi,note:p.note,url:p.url};
 return '@'+(p.journal?'article':'inproceedings')+'{'+key+',\n'+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-cite]');
 if(!b)return;
 const p=papers.find(x=>x.id===b.dataset.cite),pre=document.createElement('pre');
 pre.tabIndex=0;pre.textContent=bib(p);show('BibTeX',pre);
 const copy=document.createElement('button');copy.className='resume';copy.setAttribute('aria-live','polite');
 copy.innerHTML=icon('copy')+tr('Copy citation','複製引用資料');
 copy.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(pre.textContent);
   copy.textContent=isChinese()?'已複製':'Copied';
  }catch{
   const range=document.createRange();range.selectNodeContents(pre);
   const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
   copy.textContent=isChinese()?'已選取文字，請按複製':'Text selected. Press Ctrl+C or ⌘C.';
  }
 };
 content.append(copy);
});
$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>content.replaceChildren());

