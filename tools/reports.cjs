const fs=require('fs'),{execFileSync:run}=require('child_process')
// تقارير PDF: node tools/reports.cjs          كل التقارير المبنية بالقالب
//             node tools/reports.cjs <id> ...   تقارير محددة (مثل ws-gate-course أو v-award أو bins)
// يحتاج: npm ci ثم npx playwright install chromium ثم pip install pillow
const {chromium}=require('playwright'),path=require('path'),os=require('os')
const ROOT=path.join(__dirname,'..'),PUB=path.join(ROOT,'public'),OUT=path.join(PUB,'reports'),TMP=fs.mkdtempSync(path.join(os.tmpdir(),'reports-'))
fs.mkdirSync(TMP,{recursive:true});fs.mkdirSync(OUT,{recursive:true})
const c=require(PUB+'/data/content.json')
const b64=f=>fs.readFileSync(f).toString('base64')
const FD=path.join(ROOT,'node_modules/@fontsource/tajawal/files')+'/'
const fonts=[400,500,700,800].flatMap(w=>['arabic','latin'].map(s=>`@font-face{font-family:T;font-weight:${w};src:url(data:font/woff2;base64,${b64(FD+`tajawal-${s}-${w}-normal.woff2`)});unicode-range:${s==='arabic'?'U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F':'U+0000-00FF,U+2000-206F'}}`)).join('')
const logo='data:image/svg+xml;base64,'+b64(path.join(__dirname,'tbc-logo.svg'))
const img=p=>{const o=TMP+'/'+p.replace(/\W/g,'_')+'.jpg';if(!fs.existsSync(o))run('python3',['-I','-c','import sys;from PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB");im.thumbnail((1500,1500));im.save(sys.argv[2],quality=82)',PUB+'/'+p,o]);return 'data:image/jpeg;base64,'+b64(o)}
const d=s=>String(s).replace(/(?<![A-Za-z])\d+/g,n=>n.replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x])).replace(/([٠-٩])%/g,'$1٪')
const esc=s=>d(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
const RIGHTS='الحقوق محفوظة لمكتب المدينة المنورة'
const CSS=`${fonts}*{box-sizing:border-box;margin:0;padding:0}@page{size:A4;margin:0}body{font-family:T;color:#1f2a2e;direction:rtl;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page}
.hd{position:absolute;top:7mm;left:18mm;right:18mm;display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.7mm solid #069ca8;padding-bottom:2.5mm;font-size:7.5pt;color:#7d878a}.hd img{height:9mm}
.ft{position:absolute;bottom:6mm;left:18mm;right:18mm;border-top:.2mm solid #d5dddf;padding-top:2.5mm;display:flex;justify-content:space-between;font-size:7.5pt;color:#8b9598}
.body{position:absolute;top:28mm;left:18mm;right:18mm;bottom:19mm;display:flow-root}
h2{font-weight:800;font-size:16pt;color:#069ca8;margin:0 0 5mm;display:flex;align-items:center;gap:3mm}h2:before{content:'';width:2.6mm;height:2.6mm;background:#f8cd2c;transform:rotate(45deg)}
.sec{display:flow-root;padding-bottom:9mm}.lead{font-size:11pt;line-height:2;color:#3d4a4e}
.kpi{background:#fef7da;border:.25mm solid #f6dd83;border-radius:2mm;padding:6mm;display:flex;align-items:center;gap:5mm;justify-content:flex-start}.kpi b{font-weight:800;font-size:28pt;color:#056f78}.kpi span{font-weight:700;font-size:10pt}
.two{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.box{background:#f3f9fa;border:.25mm solid #dcecee;border-radius:2mm;padding:5mm;font-size:10pt;line-height:2}.box h3{color:#069ca8;font-size:11pt;font-weight:800;margin-bottom:2mm}
.tl{list-style:none}.tl li{display:flex;gap:5mm;position:relative;padding-bottom:5mm;font-size:10.5pt;line-height:1.7;font-weight:700;align-items:center;min-height:13mm}.tl i{flex:none;width:8mm;height:8mm;border-radius:50%;background:#069ca8;color:#fff;display:grid;place-items:center;font-style:normal;font-size:9pt;z-index:1}.tl li:not(:last-child):before{content:'';position:absolute;right:3.7mm;top:50%;height:100%;width:.6mm;background:#069ca8}
.done{background:#069ca8;color:#fff;border-radius:2mm;padding:6mm}.done h3{color:#f8cd2c;font-weight:800;font-size:12pt;margin-bottom:2mm}.done p{font-size:11pt;line-height:2}
ul.b{list-style:none}ul.b li{font-size:10.5pt;line-height:2.1;display:flex;gap:3mm;align-items:baseline}ul.b li:before{content:'';flex:none;width:1.8mm;height:1.8mm;background:#f8cd2c;transform:rotate(45deg)}
.two>figure:only-child{grid-column:1/-1;height:110mm}
figure{position:relative;border-radius:2mm;overflow:hidden;height:62mm;background:#eef4f5}figure img{width:100%;height:100%;object-fit:cover}figure.fit img{object-fit:contain}
figcaption{position:absolute;bottom:0;left:0;right:0;padding:8mm 3mm 2mm;background:linear-gradient(transparent,rgba(0,0,0,.72));color:#fff;font-size:8pt}
.tag{position:absolute;top:2mm;right:2mm;background:#069ca8;color:#fff;border-radius:5mm;padding:.5mm 4mm;font-size:8pt;font-weight:700}
.rights{position:absolute;left:0;right:0;bottom:1.6mm;text-align:center;font-size:8pt;font-weight:700;color:#069ca8}
.cv-h{position:absolute;top:0;left:18mm;right:18mm;height:24mm;display:flex;justify-content:space-between;align-items:center;color:#069ca8;font-weight:700;font-size:9.5pt}.cv-h img{height:12mm}
.cv-p{position:absolute;top:24mm;left:0;width:210mm;height:126mm;background:#eef4f5;overflow:hidden}.cv-p img{width:100%;height:100%;object-fit:cover}.cv-p.tall{display:flex;justify-content:center;background:#0b3b40}.cv-p.tall img{width:auto;height:100%;object-fit:contain}
.cv-b{position:absolute;top:159mm;left:18mm;right:18mm}.pills{display:flex;gap:3mm;font-size:9.5pt;font-weight:800}.pills span{padding:2mm 4mm;border-radius:1.5mm}.pills span:first-child{background:#f8cd2c}.pills span+span{background:#e3f4f5;color:#056f78}
h1{font-weight:800;font-size:25pt;line-height:1.4;margin:5mm 0 1mm}.sub{font-size:11pt;color:#6d797d;line-height:1.8}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin-top:7mm}.meta div{background:#f3f9fa;border-top:.6mm solid #069ca8;padding:2.5mm 4mm}.meta small{display:block;color:#7d878a;font-size:8pt}.meta b{font-size:9.5pt;line-height:1.7}
.band{position:absolute;bottom:0;left:0;right:0;height:15mm;background:#069ca8;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 18mm;font-weight:700;font-size:9.5pt}`
const doc=b=>`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>${CSS}</style><body>${b}</body></html>`
const h2=t=>`<h2>${t}</h2>`
const fig=(src,cap,o={})=>`<figure class="${o.fit?'fit':''}"><img src="${img(src)}">${o.tag?`<span class="tag">${o.tag}</span>`:''}${cap?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`
const sec=h=>`<div class="sec">${h}</div>`
const coverPage=(ph,pills,title,sub,meta)=>`<div class="page"><div class="cv-h"><img src="${logo}"><span>منصة المبادرات والإنجازات الذكية</span></div>
<div class="cv-p ${ph&&ph.h>ph.w?'tall':''}" ${ph?'':'style="background:#069ca8"'}>${ph?`<img src="${img(ph.src)}">`:''}</div>
<div class="cv-b"><div class="pills">${pills.filter(Boolean).map(p=>`<span>${esc(p)}</span>`).join('')}</div><h1>${esc(title)}</h1>${sub?`<p class="sub">${esc(sub)}</p>`:''}
<div class="meta">${meta.map(([k,v])=>`<div><small>${k}</small><b>${esc(v)}</b></div>`).join('')}</div></div><div class="band"><span>شركة تطوير للمباني</span></div><p class="rights" style="bottom:5mm;color:#fff">${RIGHTS}</p></div>`
const month=x=>new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{year:'numeric',month:'long'}).format(new Date(x.slice(0,7)+'-01'))
const grid=(gal,head)=>{const out=[];for(let k=0;k<gal.length;k+=2)out.push(sec((k?'':h2(head))+`<div class="two">${gal.slice(k,k+2).map(g=>fig(g.src,g.alt,{fit:g.h>g.w})).join('')}</div>`));return out}
function event(w,isWs){
  const linked=w.initiative&&c.initiatives.find(x=>x.id===w.initiative)
  const head=isWs?'تقرير ورشة':'تقرير إنجاز'
  const meta=[['الجهة المشرفة','شركة تطوير للمباني (TBC)'],w.date&&['التاريخ',month(w.date)],linked&&['المبادرة المرتبطة',linked.title.ar]].filter(Boolean)
  const cover=coverPage(w.gallery[0],[head,isWs?'ورش العمل والاجتماعات':'التكريم والزيارات'],w.title.ar,w.summary?.ar,meta)
  const S=[];if(w.summary)S.push(sec(h2('الملخص التنفيذي')+`<p class="lead">${esc(w.summary.ar)}</p>`))
  S.push(...grid(w.gallery,'التوثيق المصوّر'))
  return {cover,S,title:w.title.ar,head}
}
function build(i,num){
  const axis=c.axes.find(a=>a.id===i.axis).ar,know=i.kind==='knowledge'
  const t=x=>esc(x.ar),list=a=>`<ul class="b">${a.map(x=>`<li><span>${t(x)}</span></li>`).join('')}</ul>`
  const tl=a=>`<ul class="tl">${a.map((x,k)=>`<li><i>${d(k+1)}</i><span>${t(x)}</span></li>`).join('')}</ul>`
  const meta=[['الجهة المشرفة','شركة تطوير للمباني (TBC)'],i.place&&['النطاق',i.place.ar],i.status&&['الحالة',i.status.ar],i.date&&['التاريخ',i.date]].filter(Boolean)
  const kind=know?'تقرير معرفي':'تقرير إنجاز: المبادرة'
  const cover=coverPage(i.cover,[`${kind} ${d(num)}`,axis],i.title.ar,i.summary.ar,meta)
  const S=[]
  S.push(sec(h2(know?'نبذة':'الملخص التنفيذي')+`<p class="lead">${[i.summary,...(i.story||[])].map(t).join(' ')}</p>`))
  if(i.highlight)S.push(sec(`<div class="two"><div class="kpi"><b>${esc((i.highlight.prefix||'')+i.highlight.value)}</b><span>${t(i.highlight.label)}</span></div></div>`))
  if(i.challenge||i.goals?.length)S.push(sec(`<div class="two">${i.challenge?`<div class="box"><h3>التحدي</h3>${t(i.challenge)}</div>`:''}${i.goals?.length?`<div class="box"><h3>الهدف</h3>${list(i.goals)}</div>`:''}</div>`))
  if(i.solutions?.length)S.push(sec(h2(know?'المواد المستخدمة':'الحلول والإجراءات')+tl(i.solutions)))
  if(i.steps?.length)S.push(sec(h2('مراحل التنفيذ')+tl(i.steps)))
  if(i.results?.length)S.push(sec(h2('النتائج والأثر')+list(i.results)))
  i.pairs.forEach((p,k)=>S.push(sec((k?'':h2('قبل وبعد'))+`<div class="two">${fig(p.before.src,'',{tag:'قبل'})}${fig(p.after.src,'',{tag:'بعد'})}</div><p class="sub" style="text-align:center;font-size:8.5pt">${esc(p.title)}</p>`)))
  const used=i.pairs.flatMap(p=>[p.before.src,p.after.src])
  const pics=[i.cover,...i.gallery].filter((g,k,a)=>a.findIndex(x=>x.src===g.src)===k&&!used.includes(g.src)).slice(know?1:0,know?9:7)
  for(let k=0;k<pics.length;k+=2)S.push(sec((k?'':h2('التوثيق المصوّر'))+`<div class="two">${pics.slice(k,k+2).map(g=>fig(g.src,g.alt,{fit:know||g.h>g.w})).join('')}</div>`))
  return {cover,S,title:i.title.ar,head:`${know?'تقرير معرفي':'تقرير إنجاز المبادرة'} ${d(num)}`}
}
const shell=(n,total,head,title,body,last)=>`<div class="page"><div class="hd"><img src="${logo}"><span>منصة المبادرات والإنجازات الذكية | ${head}</span></div><div class="body">${body}</div><p class="rights">${RIGHTS}</p><div class="ft"><span>شركة تطوير للمباني | ${esc(title)}</span><span dir="ltr">${d(n)} / ${d(total)}</span></div></div>`
;(async()=>{
  const br=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),pg=await br.newPage()
  const pdf=async(html,out)=>{await pg.setContent(doc(html),{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.pdf({path:out,format:'A4',printBackground:true})}
  // التقارير السبعة الأولى أصلية وجاهزة في public/reports، ولا يعاد بناؤها إلا بطلبها بالاسم
  const ORIGINAL={'safety-awareness':1,partnership:2,gatekeeper:3,furniture:4,'ac-reuse':5,landscape:6,fragrance:7}
  const FIRST=['desk-cleaning','bins','accessible-alarm','subsidence','expansion-joints']
  const only=process.argv.slice(2),want=id=>!only.length||only.includes(id)
  const flow=async(o,out)=>{
    await pg.setContent(doc(shell(1,1,o.head,o.title,o.S.join(''),false)));await pg.evaluate(()=>document.fonts.ready)
    await pg.evaluate(()=>Promise.all([...document.images].map(x=>x.decode().catch(()=>{}))))
    const {h,max}=await pg.evaluate(()=>({h:[...document.querySelectorAll('.sec')].map(e=>e.getBoundingClientRect().height),max:document.querySelector('.body').getBoundingClientRect().height}))
    const pages=[[]];let used=0
    o.S.forEach((s,k)=>{const need=h[k]-30;if(used+need>max&&pages.at(-1).length){pages.push([]);used=0}pages.at(-1).push(s);used+=h[k]})
    await pdf(o.cover+pages.map((p,k)=>shell(k+1,pages.length,o.head,o.title,p.join(''),k===pages.length-1)).join(''),`${OUT}/${out}.pdf`)
    console.log(out,pages.length+1,'pages')
  }
  let num=7
  const added=c.initiatives.map(x=>x.id).filter(id=>!ORIGINAL[id]&&!FIRST.includes(id))
  for(const id of [...FIRST,...added]){const i=c.initiatives.find(x=>x.id===id);if(!i)continue;num++;if(want(id))await flow(build(i,num),id)}
  for(const [id,n] of Object.entries(ORIGINAL)){const i=c.initiatives.find(x=>x.id===id);if(i&&only.includes(id))await flow(build(i,n),id)}
  for(const w of c.workshops.filter(w=>w.visible))if(want('ws-'+w.id))await flow(event(w,true),'ws-'+w.id)
  for(const v of c.visits.filter(v=>v.gallery.length))if(want('v-'+v.id))await flow(event(v,false),'v-'+v.id)
  await br.close()
})()
