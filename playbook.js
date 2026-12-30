function integrate(sections,entries,passages){
 const themes=[];
 for(const g of window.guides){
  if(!themes.some(t=>t.id===g.section))themes.push({id:g.section,title:g.theme.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(' Of ',' of '),description:window.guides.filter(x=>x.section===g.section).length+' guides'});
  for(const [ref,summary] of g.parts[2])if(!passages.some(p=>p.ref===ref))passages.push({ref,summary,title:g.title,tags:g.theme});
 }
 sections.push(...themes);entries.push(...window.guides);return themes
}
const safety='<div class="notice">In immediate danger call <a href="tel:911">911</a>. For suicide crisis support in Canada call <a href="tel:988">988</a> or <a href="sms:988">text 988</a>.<p>Alberta · <a href="https://www.alberta.ca/report-child-abuse">Report child abuse</a> · <a href="https://www.alberta.ca/get-help-and-support">Family violence help</a></p><a href="https://www.canada.ca/en/health-canada/services/opioids/overdose.html">Opioid overdose response</a></div>';
function library(themes,entries,input){
 return '<h1>Pastoral care</h1>'+input()+'<div id="results"></div><div id="home-content"><a class="urgent" href="#section/theme-54"><div><h2>Crisis</h2><p>Immediate help and crisis guides</p></div>→</a><a class="card" href="#visits"><div><h2>Visit helps</h2><p>23 short helps including Communion, blessings and bedside prayers</p></div>›</a><div class="row"><h2>Counselling</h2><span>111 guides</span></div><div class="grid">'+themes.map((t,i)=>'<a class="card" href="#section/'+t.id+'"><span class="num">'+(i+1)+'</span><div><h3>'+t.title+'</h3><p>'+t.description+'</p></div><span class="arrow">›</span></a>').join('')+'</div><p><a class="btn" href="#about">About &amp; offline access</a></p></div>'
}
function guideView(e,esc,large){
 const labels=['Opening words','Questions to ask','Scripture and pastoral application','Words to offer','What to avoid','Prayer','Next steps','When to get help'];
 const support='<article class="read '+(large?'large':'')+'"><p>'+esc(e.intro)+'</p>'+(e.section==='theme-54'?safety:'')+'<div class="actions">'+[1,2,5,7].map((i,k)=>'<button class="btn" data-target="part'+i+'">'+['Questions','Scripture','Prayer','Referral'][k]+'</button>').join('')+'</div>'+e.parts.map((v,i)=>'<h2 tabindex="-1" style="scroll-margin-top:6rem" id="part'+i+'">'+labels[i]+'</h2>'+(i===2?v.map(([r,s])=>'<div class="refs"><a target="_blank" rel="noopener" href="https://www.biblegateway.com/passage/?version=CSB&amp;search='+encodeURIComponent(r.replaceAll('–','-'))+'">'+esc(r)+' · CSB online ↗</a></div><p>'+esc(s)+'</p>').join(''):[1,3,4,6].includes(i)?'<ul>'+v.split(/\n+/).map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul>':v.split(/\n+/).map(l=>'<p>'+esc(l)+'</p>').join(''))).join('')+'</article>'
 if(!e.reflection)return support;
 return '<article class="read '+(large?'large':'')+'">'+e.reflection.map(([label,paragraph])=>'<h2>'+esc(label)+'</h2><p>'+esc(paragraph)+'</p>').join('')+'</article><details class="read"><summary>Additional pastoral helps and Scripture references</summary>'+support+'</details>';

}
function bindJumps(){
 document.querySelectorAll('[data-target]').forEach(b=>b.onclick=()=>{const h=document.getElementById(b.dataset.target);h.focus();h.scrollIntoView()})
}
