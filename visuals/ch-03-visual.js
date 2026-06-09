
(function(){
  window.PROPOSAL_VISUALS = window.PROPOSAL_VISUALS || {};
  const labels = {
    zh:{demo:'Demo Dataset · Prototype Simulation · Requires human review', source:'示範資料，需人工覆核', adjust:'調整情境', review:'人工覆核', risk:'風險提示', evidence:'證據層級'},
    en:{demo:'Demo Dataset · Prototype Simulation · Requires human review', source:'Demo data, human review required', adjust:'Adjust scenario', review:'Human review', risk:'Risk alert', evidence:'Evidence tier'},
    ja:{demo:'Demo Dataset · Prototype Simulation · Requires human review', source:'デモデータ、人による確認が必要', adjust:'シナリオ調整', review:'人による審査', risk:'リスク提示', evidence:'エビデンス階層'}
  };
  function L(lang,k){return (labels[lang]||labels.zh)[k]||k;}
  function svgWrap(title, subtitle, body){
    return `<div class="visual-card" tabindex="0" aria-label="${title}"><div class="visual-head"><strong>${title}</strong><span>${subtitle}</span></div>${body}<p class="visual-disclaimer">${subtitle}</p></div>`;
  }
  function renderSixLayer(container,lang){
    const items = lang==='en'?['Operations','TCO & Finance','After-sales','Fleet Data','Energy','AI Governance']:lang==='ja'?['運営','TCO・金融','整備','データ','エネルギー','AI治理']:['通路營運','TCO金融','售後服務','車隊資料','能源轉型','AI治理'];
    let circles = items.map((it,i)=>{let a=Math.PI*2*i/items.length-Math.PI/2;let x=250+160*Math.cos(a), y=180+120*Math.sin(a);return `<g class="node" data-i="${i}"><line x1="250" y1="180" x2="${x}" y2="${y}"/><circle cx="${x}" cy="${y}" r="48"/><text x="${x}" y="${y+5}">${it}</text></g>`}).join('');
    container.innerHTML = svgWrap('Six-layer Integrated Model', L(lang,'demo'), `<svg viewBox="0 0 500 360" role="img"><defs><radialGradient id="g"><stop offset="0" stop-color="currentColor" stop-opacity=".2"/><stop offset="1" stop-color="currentColor" stop-opacity=".02"/></radialGradient></defs><circle cx="250" cy="180" r="80" class="core"/><text x="250" y="174" class="core-text">${lang==='en'?'Dealer':'zh'===lang?'經銷商':'ディーラー'}</text><text x="250" y="202" class="core-small">${L(lang,'review')}</text>${circles}</svg>`);
  }
  function renderEvidence(container,lang){
    const tiers = lang==='en'?['Primary filings','Government / IO','Standards','Academic literature','Industry reports','News signals']:lang==='ja'?['一次資料','政府・国際機関','標準','学術文献','産業資料','ニュース']:['一級資料','政府與國際組織','標準與治理框架','學術期刊與專書','產業研究','新聞補充'];
    container.innerHTML = svgWrap('Evidence Tier Matrix', L(lang,'demo'), `<div class="pyramid">${tiers.map((t,i)=>`<button class="tier" style="--w:${100-i*10}%"><span>${i+1}</span>${t}</button>`).join('')}</div>`);
  }
  function renderQuestionMap(container,lang){
    const qs = lang==='en'?['Channel capability','TCO decisions','Downtime risk','Fleet data service','AI governance']:lang==='ja'?['チャネル能力','TCO判断','停止リスク','データサービス','AI治理']:['通路能力','TCO決策','停駛風險','資料服務','AI治理'];
    container.innerHTML = svgWrap('Research Questions Map', L(lang,'demo'), `<div class="question-map"><div class="center-pill">${lang==='en'?'Investment to capability':lang==='ja'?'投資から能力へ':'投資轉化為能力'}</div>${qs.map((q,i)=>`<button class="qnode" style="--i:${i}">${q}</button>`).join('')}</div>`);
  }
  function renderEnergyMatrix(container,lang){
    const cols = lang==='en'?['Urban fixed route','Cold region','Long haul','High payload']:lang==='ja'?['都市固定ルート','寒冷地域','長距離','高積載']:['市區固定路線','寒冷地區','長途幹線','高載重'];
    const rows=['Diesel/HEV','BEV','FCV','Alt Fuel'];
    container.innerHTML = svgWrap('Energy Pathway Matrix', L(lang,'demo'), `<div class="matrix"><div></div>${cols.map(c=>`<b>${c}</b>`).join('')}${rows.map((r,ri)=>`<b>${r}</b>${cols.map((c,ci)=>`<button class="cell" aria-label="${r} ${c}">${['watch','fit','test','review'][(ri+ci)%4]}</button>`).join('')}`).join('')}</div>`);
  }
  function renderAgentFlow(container,lang){
    const steps = lang==='en'?['Market Agent','TCO Agent','Service Agent','Energy Agent','Risk Review']:lang==='ja'?['市場Agent','TCO Agent','整備Agent','Energy Agent','Risk Review']:['市場Agent','TCO Agent','售後Agent','能源Agent','風險審核'];
    container.innerHTML = svgWrap('AI Agent Review Workflow', L(lang,'demo'), `<div class="flow">${steps.map((s,i)=>`<div class="flow-step"><span>${i+1}</span><strong>${s}</strong><small>${i<4?'source + draft':'human sign-off'}</small></div>`).join('<div class="arrow">→</div>')}</div>`);
  }
  function renderTco(container,lang){
    const title = lang==='en'?'TCO Scenario Sandbox':lang==='ja'?'TCOシナリオ試算':'TCO情境沙盒';
    container.innerHTML = svgWrap(title, L(lang,'demo'), `<div class="tco"><label>${lang==='en'?'Annual mileage':lang==='ja'?'年間走行距離':'年里程'} <input type="range" min="20" max="140" value="70" data-tco-range></label><output data-tco-output>70k km · review assumptions</output><div class="bars"><i style="--h:62%"></i><i style="--h:48%"></i><i style="--h:70%"></i><i style="--h:54%"></i></div></div>`);
    const range=container.querySelector('[data-tco-range]'), out=container.querySelector('[data-tco-output]');
    range.addEventListener('input',()=>{out.value=`${range.value}k km · ${L(lang,'review')}`; container.querySelectorAll('.bars i').forEach((b,i)=>b.style.setProperty('--h', (38 + ((Number(range.value)+i*17)%48))+'%'))});
  }
  function renderRoadmap(container,lang){
    const steps = lang==='en'?['Interviews','TCO dataset','Work-order analysis','Cross-country cases','AI prototype']:lang==='ja'?['聞き取り','TCOデータ','作業票分析','国際比較','AI原型']:['訪談研究','TCO資料集','工單分析','跨國比較','AI原型'];
    container.innerHTML = svgWrap('Future Research Roadmap', L(lang,'demo'), `<ol class="roadmap">${steps.map((s,i)=>`<li><span>0${i+1}</span><strong>${s}</strong><em>${L(lang,'review')}</em></li>`).join('')}</ol>`);
  }
  function render(container, lang){
    container.querySelectorAll('[data-module-type]').forEach(el=>{
      const type=el.getAttribute('data-module-type');
      if(type==='six-layer') renderSixLayer(el,lang);
      else if(type==='evidence-pyramid') renderEvidence(el,lang);
      else if(type==='question-map') renderQuestionMap(el,lang);
      else if(type==='energy-matrix') renderEnergyMatrix(el,lang);
      else if(type==='agent-flow') renderAgentFlow(el,lang);
      else if(type==='tco-slider') renderTco(el,lang);
      else if(type==='roadmap') renderRoadmap(el,lang);
    });
  }
  window.PROPOSAL_VISUALS["ch-03"] = { render, destroy:function(){} };
})();
